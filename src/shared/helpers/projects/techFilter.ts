import { CORE_TECH_LABELS, CORE_TECHS, type CoreTech } from "../../../core/config/projects";

// The project filter keeps its state in the URL: ?tech=angular,react. No parameter, or only
// unknown ids, means every project shows. Several technologies show the projects of any of them.

const TECH_PARAM = "tech";

function isCoreTech(value: string): value is CoreTech {
	return (CORE_TECHS as readonly string[]).includes(value);
}

/** The technologies selected in a query string, in filter order, without duplicates or unknown ids. */
export function parseTechParam(search: string): CoreTech[] {
	const ids = (new URLSearchParams(search).get(TECH_PARAM) ?? "").split(",").map((id) => id.trim().toLowerCase());
	return CORE_TECHS.filter((tech) => ids.filter(isCoreTech).includes(tech));
}

/** Adds the technology to the selection, or takes it out if it is already there. */
export function toggleTech(selected: readonly CoreTech[], tech: CoreTech): CoreTech[] {
	const next = selected.includes(tech) ? selected.filter((item) => item !== tech) : [...selected, tech];
	return CORE_TECHS.filter((item) => next.includes(item));
}

/** Whether a project filed under `coreTech` shows: an empty selection shows everything. */
export function matchesTech(selected: readonly CoreTech[], coreTech: CoreTech): boolean {
	return selected.length === 0 || selected.includes(coreTech);
}

/** The same URL with the selection in ?tech= (removed when empty); other parameters and the hash stay. */
export function techUrl(href: string, selected: readonly CoreTech[]): string {
	const url = new URL(href);
	if (selected.length > 0) url.searchParams.set(TECH_PARAM, selected.join(","));
	else url.searchParams.delete(TECH_PARAM);
	// Keep the comma readable: "?tech=angular,react" rather than "angular%2Creact".
	return url.href.replace(/%2C/gi, ",");
}

/** A path with the selection as query, e.g. "/projects/?tech=astro"; the path alone when nothing is selected. */
export function techPath(path: string, selected: readonly CoreTech[]): string {
	return selected.length > 0 ? `${path}?${TECH_PARAM}=${selected.join(",")}` : path;
}

/** The homepage projects, filtered by the selection: "/?tech=angular#projects". An empty one clears the filter. */
export function homeProjectsPath(selected: readonly CoreTech[]): string {
	return `${techPath("/", selected)}#projects`;
}

/** The selected names as a list in the page language: "Angular or React". */
export function techNames(selected: readonly CoreTech[], locale: string = "en"): string {
	return new Intl.ListFormat(locale, { type: "disjunction" }).format(selected.map((tech) => CORE_TECH_LABELS[tech]));
}
