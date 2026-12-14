import Alpine from "alpinejs";
import intersect from "@alpinejs/intersect";

import { loadGoogleAnalytics, readConsent, saveConsent, type ConsentChoice } from "../helpers/analytics/analyticsConsent";
import type { ContactErrors, ContactField } from "../helpers/contact/contactForm";
import { isScrolledToBottom } from "../helpers/navigation/indexNav";
import { fillPlaceholders } from "../helpers/i18n/translations";
import { matchesTech, parseTechParam, techNames, techPath, techUrl, toggleTech } from "../helpers/projects/techFilter";
import type { CoreTech } from "../../core/config/projects";
import { CONSENT_STORAGE_KEY, CONTACT_EMAIL } from "../../core/config/seo/site";

// Every component imports this module; the bundler evaluates it once, so Alpine starts once.
// x-intersect drives the active entry of the homepage index.
Alpine.plugin(intersect);

// Quiet time after the last scroll event before the index follows the sections again.
const SCROLL_SETTLE_MS = 150;

// Active entry of the homepage index. Sections set it with x-intersect; reaching the end of the
// page activates the last one, which can be too short to cross the activation band.
Alpine.data("sectionIndex", (sectionIds: string[]) => ({
	active: sectionIds[0] ?? "",
	// After a click on the index the page scrolls through other sections: they must not
	// steal the entry the visitor chose. The lock lifts once scrolling settles.
	locked: false,
	settleTimer: 0,

	init() {
		const fromHash = window.location.hash.slice(1);
		if (sectionIds.includes(fromHash)) this.active = fromHash;

		const onScroll = () => {
			if (this.locked) this.scheduleUnlock();
			else if (this.atBottom()) this.active = sectionIds.at(-1) ?? "";
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		onScroll();
	},

	atBottom() {
		return isScrolledToBottom(window.scrollY, window.innerHeight, document.documentElement.scrollHeight);
	},

	scheduleUnlock() {
		window.clearTimeout(this.settleTimer);
		this.settleTimer = window.setTimeout(() => (this.locked = false), SCROLL_SETTLE_MS);
	},

	// Called by the index links.
	select(id: string) {
		this.active = id;
		this.locked = true;
		// If the section is already in place nothing scrolls: unlock anyway.
		this.scheduleUnlock();
	},

	// Called by x-intersect. Observer callbacks can land after the last scroll event,
	// so at the end of the page they must not take the last entry away.
	enter(id: string) {
		if (!this.locked && !this.atBottom()) this.active = id;
	},

	isActive(id: string) {
		return this.active === id;
	},
}));

// A button that opens a panel (the homepage top bar). It also closes when keyboard focus moves on
// to the page behind the panel. A null relatedTarget is a click on something that takes no focus:
// @click.outside handles that one.
Alpine.data("disclosure", () => ({
	open: false,

	toggle() {
		this.open = !this.open;
	},

	close() {
		this.open = false;
	},

	closeOnLeave(event: FocusEvent) {
		if (event.relatedTarget instanceof Node && !this.$root.contains(event.relatedTarget)) this.close();
	},
}));

Alpine.data("cookieConsent", (measurementId: string) => ({
	visible: false,

	init() {
		const stored = readConsent(CONSENT_STORAGE_KEY);
		if (stored === "granted") loadGoogleAnalytics(measurementId);
		this.visible = stored === null;
		// The footer "Cookie preferences" link reopens the banner.
		window.addEventListener("open-cookie-preferences", () => (this.visible = true));
	},

	choose(choice: ConsentChoice) {
		saveConsent(CONSENT_STORAGE_KEY, choice);
		if (choice === "granted") {
			loadGoogleAnalytics(measurementId);
		} else {
			// Revoking after an earlier "Accept": GA stops storing data from now on.
			window.gtag?.("consent", "update", { analytics_storage: "denied" });
		}
		this.visible = false;
	},
}));

// The project filter (homepage and /projects/). The selection lives in ?tech=: it is read on load,
// so a link like /?tech=angular#projects opens the list already filtered, and written back on
// every change without adding history entries. `projectTechs` are the core technologies of the
// cards in the list, to know when none is left.
Alpine.data("projectFilter", (projectTechs: CoreTech[]) => ({
	selected: [] as CoreTech[],

	init() {
		this.selected = parseTechParam(window.location.search);
	},

	isOn(tech: CoreTech) {
		return this.selected.includes(tech);
	},

	toggle(tech: CoreTech) {
		this.selected = toggleTech(this.selected, tech);
		this.syncUrl();
	},

	clear() {
		this.selected = [];
		this.syncUrl();
	},

	syncUrl() {
		window.history.replaceState(window.history.state, "", techUrl(window.location.href, this.selected));
	},

	// Called by each card with its core technology.
	shows(coreTech: CoreTech) {
		return matchesTech(this.selected, coreTech);
	},

	get empty() {
		return !projectTechs.some((tech) => matchesTech(this.selected, tech));
	},

	// The "no project" text comes from a data- attribute, with {techs} filled in here.
	emptyMessage(template: string) {
		return fillPlaceholders(template, { techs: techNames(this.selected, document.documentElement.lang) });
	},

	// The link to the full list keeps the selection.
	listHref(path: string) {
		return techPath(path, this.selected);
	},
}));

// Zod and EmailJS are loaded only for who uses the form: the homepage does not pay for them.
const loadContactForm = () => import("../helpers/contact/contactForm");

// From the dictionary, through the data-texts attribute of the form (features/contact/form/ContactForm.astro).
export interface ContactTexts {
	subject: string;
	submit: string;
	submitting: string;
	status: Record<"sending" | "mailto" | "failed", string>;
	// By error key of contactSchema.
	errors: Record<string, string>;
}

interface ContactFormState {
	status: "idle" | "sending" | "mailto" | "failed" | "sent";
	errors: ContactErrors;
	// From the click to the answer, so a second click never sends the message twice.
	busy: boolean;
	texts: ContactTexts | null;
}

const idleContactForm = (): ContactFormState => ({ status: "idle", errors: {}, busy: false, texts: null });

// The contact form: checks the fields with contactSchema, then sends the message through EmailJS,
// or opens a draft in the mail client when EmailJS has no keys.
Alpine.data("contactForm", () => ({
	...idleContactForm(),

	init() {
		this.texts = JSON.parse(this.$root.dataset["texts"] ?? "null") as ContactTexts | null;
	},

	get submitText(): string {
		return (this.status === "sending" ? this.texts?.submitting : this.texts?.submit) ?? "";
	},

	get statusText(): string {
		return this.status === "idle" || this.status === "sent" ? "" : (this.texts?.status[this.status] ?? "");
	},

	errorText(field: ContactField): string {
		return this.texts?.errors[this.errors[field] ?? ""] ?? "";
	},

	clearError(field: ContactField) {
		this.errors[field] = undefined;
	},

	// On the first focus, so the check is ready by the time the visitor sends. If it fails,
	// submit() tries again and reports the problem.
	preload() {
		loadContactForm().catch(() => undefined);
	},

	async submit(form: HTMLFormElement): Promise<void> {
		if (this.busy) return;
		this.busy = true;
		this.status = "idle";
		try {
			const subject = this.texts?.subject ?? "";
			const { contactMailto, readContactForm, toEmailJsParams } = await loadContactForm();
			const result = readContactForm(new FormData(form));
			this.errors = result.valid ? {} : result.errors;
			if (!result.valid) {
				await this.$nextTick();
				form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
				return;
			}

			const { serviceId, templateId, publicKey } = form.dataset;
			if (!serviceId || !templateId || !publicKey) {
				this.status = "mailto";
				window.location.href = contactMailto(result.message, CONTACT_EMAIL, subject);
				return;
			}

			this.status = "sending";
			const { default: emailjs } = await import("@emailjs/browser");
			await emailjs.send(serviceId, templateId, toEmailJsParams(result.message, subject), { publicKey });
			form.reset();
			this.status = "sent";
			// The form is gone, and the focus with it: take it to the confirmation.
			await this.$nextTick();
			this.$refs["success"]?.focus();
		} catch {
			this.status = "failed";
		} finally {
			this.busy = false;
		}
	},
}));

Alpine.start();
