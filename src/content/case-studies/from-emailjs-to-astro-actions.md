---
title: "From EmailJS to Astro Actions"
description: "How I moved the contact form of this portfolio from a third-party script to my own server code, following each request through the network."
pubDate: 2026-12-14
tags: ["Astro Actions", "TypeScript", "HTTP", "Network security", "Turso"]
challenge: "The contact form sent its messages from the browser, through EmailJS. The checks ran only on the visitor's device, so anyone could skip them, and the site kept no copy of the messages."
approach: "I moved the sending to a server function. It checks every request again, limits how many messages an IP address can send, saves the message and only then emails it."
result: "To send a message the browser talks only to my site, the keys stay on the server, and a message is not lost if the email fails. For the visitor the form looks the same."
githubUrl: "https://github.com/EliaGiolli/elia-giolli-portfolio/tree/main/src/features/contact/server"
liveUrl: "https://elia-giolli-portfolio.vercel.app/#contact"
---

### Why change a form that worked

With EmailJS the browser sends the message straight to a third-party service, with a key that is public by design. It is quick to set up, but every check runs on the visitor's device.

In a client-server system the client is the side you cannot trust. Anyone can open the developer tools, copy the request and send it again without the form. Checks in the browser help people fill in the form; only checks on the server protect it.

### The path of a message

1. **Browser → my site.** An HTTPS `POST` to the same domain as the page. The browser needs no DNS lookup for another host, and it can reuse the connection it already has instead of repeating the TCP and TLS handshakes.
2. **Vercel's network → my function.** The visitor's encrypted connection ends at Vercel's proxy, which passes the request on. The function never sees the visitor's connection, so it reads their IP address from the `X-Forwarded-For` header.
3. **Function → database.** Another HTTPS call, with a token that exists only on the server. The message is saved on Turso.
4. **Function → Resend → my inbox.** The email goes out last. If this step fails, the message is already in the database.

### What each check stops

Each case gets its own HTTP status code, which also makes problems easier to find later.

- **Wrong data: `400`.** The same Zod schema runs in the browser and on the server. The values reach the database as query parameters, never as part of the SQL text, so they cannot change the query (SQL injection).
- **A form on another site: `403`.** Another page could make its visitors' browsers send messages to my form (cross-site request forgery, CSRF). Astro compares where the request comes from with the address of the site, and refuses it.
- **Too many messages: `429`.** Each IP address can send five messages per hour.
- **Bots: `204`, the same answer as a success.** A hidden field catches bots that fill in everything. The message is dropped, and the bot does not learn why.

### Counting senders without keeping their IP address

The limit needs to recognise a sender, but an IP address is personal data and I did not want to store it.

A plain hash is not enough. IPv4 has about 4.3 billion addresses: a computer can hash them all and find the one that matches. So I use an HMAC, a hash that also needs a secret key:

```ts
createHmac("sha256", secret).update(`contact-ip:${ip}`).digest("hex");
```

Two details of how networks work shaped the limit:

- **A client can write any `X-Forwarded-For` it likes.** The header is reliable here only because Vercel overwrites it with the real address. On a server without a trusted proxy in front, anyone could get around the limit by changing one line.
- **Many people can share one address.** With NAT, a whole office reaches the internet from the same public IP. That is why the limit is five messages and not one.

### The first message online failed

Every test passed and the form worked on my machine, but on the live site it did not. I read the status codes in order, to see how far each request got:

1. **`404`: the action did not exist.** After a rollback, the domain was still serving an older deployment.
2. **`400` to a wrong email address: good news.** DNS, TLS, the proxy and my function all worked.
3. **`500` to a valid message.** The only step left was the database.

My first guess was a wrong token. I had already mixed up two of them on my machine, and on Vercel a new value only applies to deployments created after the change. The guess was wrong.

The cause was in how I had separated the environments. **Production** has its own database, while **Preview** and my machine share another one, so a test never touches real messages. I had created the table in the second database only. In production the function connected correctly, then looked for a table that was not there.

I ran the migration on the production database, with its credentials in a file that Git ignores. The next message was saved and emailed, with no change to the code.

The tests could not catch this: they build a new database from the migrations at every run, so their table always exists. Now the README says that each migration goes to both databases.

### An error that said too much

That `500` showed me a second problem. The answer contained the SQL query and its parameters, visible to anyone who opened the network tab. This is called information disclosure: it tells an attacker how the database is made.

Now the visitor gets a `500` without details. The cause goes to the server logs, without the name, email or message of the person writing.

### What is still missing

- **IPv6.** A home connection usually gets a whole block of addresses, so one person can change address easily. Counting by block would be stricter.
- **Migrations.** I still run them by hand. A step in the release would remove the mistake described above.
- **Failed emails.** They are marked in the database, but nothing warns me yet.
