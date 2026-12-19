const halfInView = 0.5;

export interface InViewAction {
	play: (isStillPlaying: () => boolean) => Promise<void>;
	reset: () => void;
}

export function playWhileInView(element: HTMLElement, action: InViewAction) {
	let runNumber = 0;
	let isPlaying = false;

	function startPlaying() {
		isPlaying = true;
		runNumber += 1;
		const thisRun = runNumber;
		action.play(() => thisRun === runNumber).catch(() => {});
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
