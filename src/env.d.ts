// Types for the environment variables the site reads through import.meta.env.
interface ImportMetaEnv {
	/** Overrides the GA4 measurement ID in src/shared/utils/constants.ts (optional). */
	readonly PUBLIC_GA_MEASUREMENT_ID?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
