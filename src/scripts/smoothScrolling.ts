import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

export function scrollSmoothly() {
	new Lenis({
		autoRaf: true,
		anchors: true,
		allowNestedScroll: true
	});
}
