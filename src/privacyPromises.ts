import type { HighlightColorName, IconName } from './components/icons';

export interface PrivacyPromise {
	text: string;
	highlightedEnding?: string;
	icon: IconName;
	color: HighlightColorName;
}

export const privacyPromises: PrivacyPromise[] = [
	{ text: 'No accounts (yet), no analytics, no ads and no tracking.', icon: 'shield', color: 'green' },
	{
		text: 'Your notes, tasks and files are stored only on your device.',
		icon: 'phone',
		color: 'blue'
	},
	{
		text: 'Nothing is sent to us, except movie searches through a small proxy. ',
		highlightedEnding: 'We have no way to see your notes.',
		icon: 'eyeOff',
		color: 'purple'
	},
	{
		text: 'Emberr only goes online for features you turn on or use.',
		icon: 'wifi',
		color: 'orange'
	},
	{
		text: 'AI is off by default. Nothing is downloaded or sent until you turn it on.',
		icon: 'sparkle',
		color: 'yellow'
	}
];
