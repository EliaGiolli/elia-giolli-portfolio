// Shared look of the form fields: surface background, a border at 3:1 (text-muted, the only one that
// marks a control), accent ring on focus. A wrong field gets a 2px text border: the second pixel is
// an inset ring, so nothing moves. The scroll margin keeps label and field clear of the mobile top bar.
export const fieldClass =
	"w-full scroll-mt-28 rounded-tile border border-text-muted bg-surface px-4 text-base text-text transition-colors duration-200 placeholder:text-text-muted hover:border-text-body focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-invalid:border-text aria-invalid:inset-ring aria-invalid:inset-ring-text";
