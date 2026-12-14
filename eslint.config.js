// @ts-check
import js from "@eslint/js";
import astro from "eslint-plugin-astro";
import { defineConfig } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
	{
		// Build output, generated types and third-party agent skills are not ours to lint.
		ignores: ["dist/", ".vercel/", ".astro/", ".claude/", "test-results/", "playwright-report/", ".playwright-mcp/"],
	},
	js.configs.recommended,
	// `strict` = recommended + rules that catch likely bugs (non-null assertions, extraneous classes, ...).
	tseslint.configs.strict,
	astro.configs.recommended,
	// Accessibility rules adapted to Astro templates (alt text, labels, valid ARIA, ...).
	// They run on eslint-plugin-jsx-a11y-x, the fork that supports ESLint 10.
	astro.configs["jsx-a11y-recommended"],
	{
		languageOptions: {
			globals: { ...globals.browser, ...globals.node },
		},
	},
	{
		// Plain TypeScript files also get the type-aware rules (floating promises, unsafe `any`, ...),
		// which need the compiler's view of the project.
		files: ["**/*.ts"],
		extends: [tseslint.configs.strictTypeChecked],
		languageOptions: {
			parserOptions: {
				projectService: true,
				tsconfigRootDir: import.meta.dirname,
			},
		},
		rules: {
			// Numbers read naturally in messages ("h2 → h4", "3 projects"); objects and nullish values stay banned.
			"@typescript-eslint/restrict-template-expressions": ["error", { allowNumber: true }],
		},
	},
);
