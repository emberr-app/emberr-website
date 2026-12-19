// Types text into the app previews one letter at a time, stopping when the preview stops playing.
import { waitMilliseconds } from './waitMilliseconds';

/** Hands each longer start of the text to showTypedText in turn, and returns false if playing stopped first. */
export async function typeLetterByLetter(
	text: string,
	millisecondsPerLetter: number,
	isStillPlaying: () => boolean,
	showTypedText: (typedSoFar: string) => void
): Promise<boolean> {
	for (let letterCount = 1; letterCount <= text.length; letterCount += 1) {
		if (!isStillPlaying()) return false;
		showTypedText(text.slice(0, letterCount));
		await waitMilliseconds(millisecondsPerLetter);
	}
	return true;
}
