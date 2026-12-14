// Every interface string of the site, by language. Components read them through
// useTranslations() (src/shared/helpers/i18n/translations.ts), never as literals.
// Phase 10 adds "it", "es" and "ru" here: a missing key falls back to English.
// Placeholders in braces ({title}) are filled in by t(key, values).
// Role and technology names stay in English in every language.

export const languages = {
	en: "English",
} as const;

export const defaultLang = "en";

export const ui = {
	en: {
		// Meta
		"meta.description": "Front-end developer building accessible, fast and tested interfaces with Angular, React and Next.js. Projects, code and contact.",

		// Homepage header
		"home.intro":
			"I build accessible, well-tested interfaces with Angular, React and Next.js. Even when I only own the front end, I think about the API contract, the auth flow and the data behind each screen.",
		"home.downloadCv": "Download CV",
		"home.seeProjects": "See projects",

		// Code window
		"code.title": "The code behind this page",
		"code.github": "View on GitHub",

		// Homepage sections: the index entries and the section headings (Contact has its own: contact.title)
		"section.about": "About",
		"section.projects": "Projects",
		"section.experience": "Experience",
		"section.caseStudies": "Case studies",
		"section.certifications": "Certifications",
		"section.contact": "Contact",

		// Navigation
		"nav.about": "About",
		"nav.projects": "Projects",
		"nav.caseStudies": "Case studies",
		"nav.cv": "CV",
		"nav.contact": "Contact",
		"nav.main": "Main navigation",
		"nav.mobile": "Mobile navigation",
		"nav.openMenu": "Open the navigation menu",
		"nav.menu": "Menu",
		"nav.close": "Close",
		"nav.index": "Index",
		"nav.breadcrumb": "Breadcrumb",
		"nav.skipLink": "Skip to main content",
		"nav.brandHome": "Elia Giolli, homepage",
		"nav.home": "Home",

		// Links
		"link.newTab": "(opens in a new tab)",
		"social.label": "Profiles and contacts",
		"social.linkedin": "LinkedIn",
		"social.github": "GitHub",
		"social.email": "Email",

		// Footer
		"footer.credits": "Designed and built by Elia Giolli with Astro and Tailwind CSS.",
		"footer.code": "Code on GitHub",
		"footer.links": "Footer links",
		"footer.privacy": "Privacy",
		"footer.cookiePreferences": "Cookie preferences",

		// Cookie banner
		"cookie.title": "Anonymous statistics, only if you agree",
		"cookie.text": "I use Google Analytics 4 to see which content is useful. No cookie is set until you accept.",
		"cookie.privacyLink": "Privacy and cookies",
		"cookie.accept": "Accept",
		"cookie.decline": "Decline",

		// Shared UI
		"ui.tags": "Tags",

		// About cards (the Short texts replace the full ones on phones)
		"about.whoTitle": "Who I am",
		"about.whoProjects":
			"I'm a front-end developer working with <strong>Angular, React and Next.js</strong> in TypeScript. My most complete projects are <strong>NexCoin</strong>, a Next.js app with authentication, a PostgreSQL database and unit, integration and end-to-end tests in CI, and <strong>Shelfspot</strong>, an Angular app where RxJS operators and strict types shape the data from the OpenLibrary API.",
		"about.whoProjectsShort":
			"I'm a front-end developer working with <strong>Angular, React and Next.js</strong> in TypeScript. My most complete projects are NexCoin (Next.js) and Shelfspot (Angular).",
		"about.whoMethod":
			"Before front-end I worked in IT support for the Volkswagen/MAN logistics network, and before that at Pisa airport. Both taught me one method: understand the problem before touching anything, see it with the person who has it, write down what I found. I bring it to every bug. I also speak English, Russian, Spanish and German, so international teams feel natural to me.",
		"about.whoMethodShort":
			"Before front-end I worked in IT support and at Pisa airport: understand the problem first, see it with the person who has it, write down what I found.",
		"about.stackTitle": "Stack",
		"about.stackTech": "{tech}: see the projects",
		"about.stackProjects": "See the projects",
		"about.qualityTitle": "Quality built in",
		"about.qualityText": "Not a separate step: part of every component I write.",
		"about.qualityAccessibility": "Accessibility (WCAG)",
		"about.qualitySemanticHtml": "Semantic HTML",
		"about.qualityWebVitals": "Core Web Vitals",
		"about.qualitySeo": "Technical SEO",
		"about.qualityTesting": "Testing",
		"about.howTitle": "How I work",
		"about.howText":
			"I plan before I code, then break the work into small tasks. I work with an AI agent (Claude Code) like a colleague: <strong>I write the parts that teach me something new</strong>, it handles repetitive tasks and tests, and it stops after every commit so I can read the code before anything moves on.",
		"about.howTextShort":
			"I plan before I code. I work with Claude Code like a colleague: I write the parts that teach me something new, and it stops after every commit so I can read the code.",
		"about.principleAccessible": "<strong>Accessible from the first line:</strong> semantic HTML, keyboard, screen readers and contrast, checked with axe.",
		"about.principleFast": "<strong>Fast and findable:</strong> Core Web Vitals, server rendering where it helps, meta tags and structured data.",
		"about.principleData": "<strong>Data checked at the edges:</strong> API responses validated with Zod and typed end to end.",
		"about.principleTested": "<strong>Tested where it breaks:</strong> unit, integration and end-to-end tests on every pull request.",
		"about.principleReviewed": "<strong>Reviewed before it ships:</strong> small commits, readable pull requests, comments that explain why.",
		"about.talkTitle": "Let's talk",
		"about.talkText": "Available now, anywhere in Italy or the EU.",

		// Projects
		"projects.all": "View all {count} projects",
		"projects.pageTitle": "Projects",
		"projects.pageDescription": "Front-end projects by Elia Giolli in Angular, React, Next.js and Astro: what each one does, its stack, the code and the live demo.",
		"projects.pageKicker": "Front-end work",
		"projects.pageDek": "What each project does, the stack behind it, the code and, where there is one, the live demo.",
		"projects.listLabel": "Projects list",
		"projects.liveDemo": "Live demo",
		"projects.code": "Code on GitHub",
		"projects.technologies": "Technologies",
		"projects.screenshotAlt": "Screenshot of {title}",
		"projects.whatItDoes": "What it does",
		"projects.highlights": "Technical highlights",
		"projects.lessons": "What I would do differently",
		"projects.allProjects": "All projects",
		"projects.more": "More projects",
		"projects.next": "Next project",
		"projects.filterLabel": "Filter projects by technology",
		"projects.filterAll": "All",
		"projects.filterEmptyFeatured": "No featured project uses {techs} yet. The full list has more.",
		"projects.status.liveDemo": "Live demo",
		"projects.status.codeOnly": "Code only",
		"projects.status.inProgress": "In progress",

		// Case studies
		"caseStudies.empty": "The first case study is in progress: I'll publish it as soon as I have the data to tell it.",
		"caseStudies.all": "All case studies",
		"caseStudies.pageTitle": "Case studies",
		"caseStudies.pageDescription": "Case studies by Elia Giolli: technical problems from my front-end projects, told as challenge, approach and result.",
		"caseStudies.pageKicker": "Documented work",
		"caseStudies.pageDek": "Technical problems from my projects, told as challenge, approach and result.",
		"caseStudies.listLabel": "Case studies list",
		"caseStudies.kicker": "Case study",
		"caseStudies.draft": "{title} (draft)",
		"caseStudies.tagsLabel": "Case study skills",
		"caseStudies.metrics": "Metrics",
		"caseStudies.metricsOf": "Metrics for {title}",
		"caseStudies.measuredResults": "Measured results",
		"caseStudies.metricPlaceholder": "[coming soon]",
		"caseStudies.stepsLabel": "The case study in three steps",
		"caseStudies.challenge": "Challenge",
		"caseStudies.approach": "Approach",
		"caseStudies.result": "Result",
		"caseStudies.fullTitle": "The full case study",
		"caseStudies.liveSite": "Live site",
		"caseStudies.repository": "GitHub repository",

		// Certifications
		"certificates.proof": "Certificate",
		"certificates.builtWith": "Built with it: {project}",

		// Contact (copy from the marketing note)
		"contact.title": "Let's connect",
		"contact.intro":
			"I'm looking for <strong>front-end developer</strong> roles (Angular, React or Next.js), anywhere in Italy or the EU, and I'm <strong>available now</strong>. The fastest way to reach me is LinkedIn: send me a connection request with a short note. You can also write me an email or use the form below.",
		"contact.linkedin": "Connect on LinkedIn",
		"contact.name": "Name",
		"contact.namePlaceholder": "Your name",
		"contact.email": "Email",
		"contact.emailPlaceholder": "name@company.com",
		"contact.message": "Message",
		"contact.messagePlaceholder": "A few lines about the role or the project",
		"contact.privacy": "I have read the {link}.",
		"contact.privacyLink": "privacy notice",
		"contact.emailSubject": "New message from the portfolio",
		"contact.submit": "Send message",
		"contact.submitting": "Sending…",
		"contact.statusSending": "Sending your message…",
		"contact.statusMailto": "Your email client will open to finish sending.",
		"contact.sentTitle": "Thanks, I'll get back to you within 48 hours.",
		"contact.sentText": "In the meantime, let's connect on LinkedIn.",
		"contact.statusError": "Something went wrong. Please write me at {email} or on LinkedIn.",

		// Errors of contactSchema (core/schemas/contactSchema.ts), which uses these keys as messages
		"contact.error.name": "Error: enter your name.",
		"contact.error.nameLong": "Error: use 100 characters or fewer for your name.",
		"contact.error.email": "Error: enter a complete email address, like name@company.com.",
		"contact.error.message": "Error: write a message.",
		"contact.error.messageLong": "Error: use 5000 characters or fewer for your message.",
		"contact.error.privacy": "Error: confirm that you have read the privacy notice.",

		// 404
		"notFound.title": "Page not found",
		"notFound.description": "The page you are looking for doesn't exist or has moved.",
		"notFound.kicker": "Error 404",
		"notFound.heading": "404 · Page not found",
		"notFound.text": "The page you are looking for doesn't exist or has moved. You might like the case studies.",
		"notFound.home": "Back to the homepage",
		"notFound.caseStudies": "Go to the case studies",
	},
} as const;

export type Lang = keyof typeof ui;
export type UiKey = keyof (typeof ui)[typeof defaultLang];
