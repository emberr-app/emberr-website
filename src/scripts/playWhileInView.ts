// Plays a preview's action while it is at least half on screen and resets it once it leaves.
import { ignoreCancelledAnimation } from './ignoreCancelledAnimation';

const halfInView = 0.5;

export interface InViewAction {
	play: (isStillPlaying: () => boolean) => Promise<void>;
	reset: () => void;
}

/** Starts the action when the element is half in view and resets it when the element leaves the screen. */
export function playWhileInView(element: HTMLElement, action: InViewAction) {
	let runNumber = 0;
	let isPlaying = false;

	/** Starts a new run, which knows it is stale once a later run or a reset begins. */
	function startPlaying() {
		isPlaying = true;
		runNumber += 1;
		const thisRun = runNumber;
		action.play(() => thisRun === runNumber).catch(ignoreCancelledAnimation);
	}

	function stopPlaying() {
		isPlaying = false;
		runNumber += 1;
		action.reset();
	}

	new IntersectionObserver(
		([entry]) => {
			if (entry.intersectionRatio >= halfInView) {
				if (!isPlaying) startPlaying();
			} else if (!entry.isIntersecting) {
				stopPlaying();
			}
		},
		{ threshold: [0, halfInView] }
	).observe(element);
}
