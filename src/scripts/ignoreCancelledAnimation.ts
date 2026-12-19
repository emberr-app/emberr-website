// Lets a stopped animation end quietly while real errors still reach the browser console.

/** Ignores the AbortError a cancelled Web Animation throws, and throws every other error again. */
export function ignoreCancelledAnimation(error: unknown) {
	const isCancelledAnimation = error instanceof DOMException && error.name === 'AbortError';
	if (!isCancelledAnimation) throw error;
}
