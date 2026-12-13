import type { UiKey } from "../i18n/ui";

// Identity, URLs and IDs of the site. Interface text lives in ../i18n/ui.ts: entries below point to
// it with a dictionary key. Role and technology names stay in English in every language.
export const AUTHOR_NAME = "Elia Giolli"
export const SITE_NAME = "Elia Giolli"
export const SITE_TAGLINE = "Front-end Developer (Angular, React, Next.js)"
export const JOB_TITLE = "Front-end Developer"
// Same order wherever the stack is listed.
export const STACK = ["Angular", "React", "Next.js", "TypeScript"] as const
export const SITE_LOCALE = "en_US"

export const OG_IMAGE_PATH = "/og-image.png"
export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630

export const CONTACT_EMAIL = "eliagiolli22@gmail.com"
export const LINKEDIN_URL = "https://www.linkedin.com/in/eliagiolli/"
export const GITHUB_URL = "https://github.com/EliaGiolli"
export const REPO_URL = "https://github.com/EliaGiolli/elia-giolli-portfolio"

// The CV, in public/. To publish a new version, replace the file or change this path.
export const CV_PATH = "/CV_EliaGiolli_frontend_developer.pdf"

// Navigation of the inner pages; the homepage uses its index instead.
export const NAV_LINKS = [
	{ key: "nav.about", href: "/#about" },
	{ key: "nav.projects", href: "/projects/" },
	{ key: "nav.caseStudies", href: "/case-studies/" },
	{ key: "nav.cv", href: CV_PATH },
] as const satisfies readonly { key: UiKey; href: string }[]

export const CONTACT_LINK = { key: "nav.contact", href: "/#contact" } as const satisfies { key: UiKey; href: string }

// Homepage sections, in reading order: they feed the index (01–06) and the section anchors.
export const HOME_SECTIONS = [
	{ id: "about", key: "section.about" },
	{ id: "projects", key: "section.projects" },
	{ id: "experience", key: "section.experience" },
	{ id: "case-studies", key: "section.caseStudies" },
	{ id: "certifications", key: "section.certifications" },
	{ id: "contact", key: "section.contact" },
] as const satisfies readonly { id: string; key: UiKey }[]

// Text links, not logos: the design system has no icon set.
export const SOCIAL_LINKS = [
	{ key: "social.linkedin", href: LINKEDIN_URL },
	{ key: "social.github", href: GITHUB_URL },
	{ key: "social.email", href: `mailto:${CONTACT_EMAIL}` },
] as const satisfies readonly { key: UiKey; href: string }[]

export const CONSENT_STORAGE_KEY = "analytics-consent"

// GA4 measurement IDs are public by design (they ship in every page): not a secret.
export const GA_MEASUREMENT_ID = "G-P6B0WQEQ3H"

// Search Console "HTML tag" verification token: public too, it is printed in every page head.
export const GOOGLE_SITE_VERIFICATION = "WrPrcSwf5ah2sfaoB0iRvxd8Qt-qN2BNTn0Rx32ibWM"

