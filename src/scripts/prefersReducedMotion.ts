// Reads the visitor's reduced motion setting for the scripts that animate the page.

const reducedMotionSetting = window.matchMedia('(prefers-reduced-motion: reduce)');

/** Returns true while the visitor's system asks for less motion, following changes made after the page loaded. */
export function prefersReducedMotion(): boolean {
	return reducedMotionSetting.matches;
}
