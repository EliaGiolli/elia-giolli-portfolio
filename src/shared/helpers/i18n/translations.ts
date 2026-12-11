import { defaultLang, ui, type Lang, type UiKey } from "../../../core/config/i18n/ui";

export type TranslationValues = Record<string, string | number>;
export type Translate = (key: UiKey, values?: TranslationValues) => string;

/** The dictionary language for a locale: Astro.currentLocale is undefined until i18n is configured. */
export function resolveLang(locale: string | undefined): Lang {
	return locale !== undefined && Object.hasOwn(ui, locale) ? (locale as Lang) : defaultLang;
}

/** Fills the {name} placeholders of a string; a placeholder without a value stays as it is. */
export function fillPlaceholders(text: string, values: TranslationValues = {}): string {
	return text.replace(/\{(\w+)\}/g, (placeholder, name: string) => (Object.hasOwn(values, name) ? String(values[name]) : placeholder));
}

/**
 * Returns t(key, values) for the page language. A key missing in that language falls back to
 * the default one, so a partial translation never leaves a hole in the page.
 */
export function useTranslations(locale: string | undefined): Translate {
	const dictionary: Partial<Record<UiKey, string>> = ui[resolveLang(locale)];
	return (key, values) => fillPlaceholders(dictionary[key] ?? ui[defaultLang][key], values);
}
