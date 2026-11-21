import type { HighlightColorName, IconName } from './components/icons';

export interface PrivacyPromise {
	text: string;
	highlightedEnding?: string;
	icon: IconName;
	color: HighlightColorName;
}

export const privacyPromises: PrivacyPromise[] = [
	{ text: 'Emberr has no accounts (yet), no analytics, no ads and no tracking.', icon: 'shield', color: 'green' },
	{
		text: 'Your notes, tasks, reminders, attachments and chats are stored only on your device.',
		icon: 'phone',
		color: 'blue'
	},
	{
		text: 'Nothing is sent to us (the developers) or to any server we run, except movie and show searches, which pass through a small proxy (see the privacy policy). ',
		highlightedEnding: 'We have no way to see your notes.',
		icon: 'eyeOff',
		color: 'purple'
	},
	{
		text: 'Emberr only connects to the internet for features you turn on or use, listed in the privacy policy.',
		icon: 'wifi',
		color: 'orange'
	},
	{
		text: 'AI features are disabled by default. Nothing related to AI is downloaded or sent until you turn them on.',
		icon: 'sparkle',
		color: 'yellow'
	}
];
