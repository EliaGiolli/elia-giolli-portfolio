import type { ImageMetadata } from "astro";

// Screenshots live in ./assets/, named after the project id: nexcoin.png, shelfspot.png, ...
const screenshots = import.meta.glob<{ default: ImageMetadata }>("./assets/*.png", { eager: true });

/** The screenshot of a project, or undefined when it has none. */
export function projectScreenshot(id: string): ImageMetadata | undefined {
	return screenshots[`./assets/${id}.png`]?.default;
}
