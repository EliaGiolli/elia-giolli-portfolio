import { createHmac } from "node:crypto";

/**
 * A code that stands for an IP address in the database. Keyed with a secret: IPv4 addresses are few
 * enough that a plain hash could be reversed by trying them all.
 */
export function hashIp(ip: string, secret: string): string {
	return createHmac("sha256", secret).update(`contact-ip:${ip}`).digest("hex");
}
