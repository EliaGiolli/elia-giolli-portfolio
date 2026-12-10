import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";

import { publishedEntries } from "../helpers";
import { BLOG_NAME, SITE_DESCRIPTION } from "../shared/utils/constants";

export async function GET(context: APIContext) {
	const posts = publishedEntries(await getCollection("blog"));

	return rss({
		title: `${BLOG_NAME} · Blog`,
		description: SITE_DESCRIPTION,
		// `site` from astro.config.mjs (the request origin as a fallback): @astrojs/rss needs it for absolute links.
		site: context.site ?? context.url.origin,
		customData: "<language>it-IT</language>",
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			author: post.data.author,
			categories: post.data.tags,
			link: `/blog/${post.id}/`,
		})),
	});
}
