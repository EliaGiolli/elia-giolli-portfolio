import { contact } from "../../features/contact/server/action";

// Astro serves each action at /_actions/<name>: the only code of the site that runs on a server.
export const server = { contact };
