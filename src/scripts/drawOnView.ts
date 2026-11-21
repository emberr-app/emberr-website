const drawnClassName = 'is-drawn';

function drawEverythingNow(elements: HTMLElement[]) {
	elements.forEach((element) => element.classList.add(drawnClassName));
}

function drawEachWhenVisible(elements: HTMLElement[]) {
	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				entry.target.classList.add(drawnClassName);
				observer.unobserve(entry.target);
			});
		},
		{ threshold: 0.6, rootMargin: '0px 0px -10% 0px' }
	);
	elements.forEach((element) => observer.observe(element));
}

const elementsToDraw = Array.from(document.querySelectorAll<HTMLElement>('[data-draw-on-view]'));
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
	drawEverythingNow(elementsToDraw);
} else {
	drawEachWhenVisible(elementsToDraw);
}
