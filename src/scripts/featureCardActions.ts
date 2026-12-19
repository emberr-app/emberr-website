const playEventName = 'feature-card-play';
const resetEventName = 'feature-card-reset';

export interface FeatureCardAction {
	play: (isStillPlaying: () => boolean) => void;
	reset: () => void;
}

export function playFeatureCard(card: HTMLElement) {
	card.dispatchEvent(new CustomEvent(playEventName));
}

export function resetFeatureCard(card: HTMLElement) {
	card.dispatchEvent(new CustomEvent(resetEventName));
}

export function onFeatureCardAction(preview: HTMLElement, action: FeatureCardAction) {
	const card = preview.closest<HTMLElement>('[data-feature-card]');
	if (!card) return;

	let runNumber = 0;

	card.addEventListener(playEventName, () => {
		runNumber += 1;
		const thisRun = runNumber;
		action.play(() => thisRun === runNumber);
	});

	card.addEventListener(resetEventName, () => {
		runNumber += 1;
		action.reset();
	});
}
