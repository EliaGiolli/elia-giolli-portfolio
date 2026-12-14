import { cn } from "../../lib/cn";

// "primary" is filled: one per view (Download CV, Connect on LinkedIn, Live demo).
// "secondary" is the outline one.
export type ButtonVariant = "primary" | "secondary";

const variants: Record<ButtonVariant, string> = {
	primary: "bg-accent text-bg hover:bg-text",
	secondary: "border border-text-muted text-text hover:border-text",
};

/** The look of the design-system Button, shared by links (ButtonLink) and real buttons. */
export function buttonClass(variant: ButtonVariant, extraClass?: string): string {
	return cn(
		"inline-flex min-h-11 items-center gap-2 rounded-pill px-[22px] text-[15px] font-semibold transition-colors duration-200",
		variants[variant],
		extraClass,
	);
}
