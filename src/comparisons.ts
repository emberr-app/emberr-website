import type { HighlightColorName } from './components/icons';

export interface ComparisonRow {
	topic: string;
	emberr: string;
	otherApp: string;
	isEmberrAhead?: boolean;
}

export interface ReasonToSwitch {
	title: string;
	description: string;
	color: HighlightColorName;
}

export interface AppComparison {
	id: string;
	otherAppName: string;
	reasonsToSwitch: ReasonToSwitch[];
	rows: ComparisonRow[];
	whereOtherAppIsAhead: string;
	switchingStep: string;
}

export const comparisonsCheckedOn = '23 November 2026';

export const comparisons: AppComparison[] = [
	{
		id: 'notion',
		otherAppName: 'Notion',
		reasonsToSwitch: [
			{ title: 'No account, no cloud', description: 'Your notes stay on your devices.', color: 'green' },
			{ title: 'Fully offline', description: 'Nothing to download first.', color: 'blue' },
			{ title: 'Calendar built in', description: 'With daily pages and reminders.', color: 'yellow' }
		],
		rows: [
			{ topic: 'Account', emberr: 'None', otherApp: 'Required', isEmberrAhead: true },
			{ topic: 'Offline', emberr: 'Everything', otherApp: 'Downloaded pages only', isEmberrAhead: true },
			{ topic: 'Your notes live', emberr: 'On your devices', otherApp: "On Notion's servers", isEmberrAhead: true },
			{ topic: 'End-to-end encryption', emberr: 'Yes', otherApp: 'No', isEmberrAhead: true },
			{ topic: 'Tracking', emberr: 'None', otherApp: 'Usage data', isEmberrAhead: true },
			{ topic: 'Price', emberr: 'Free', otherApp: 'Free plan, then $10 a month', isEmberrAhead: true },
			{ topic: 'Calendar', emberr: 'Built in', otherApp: 'Separate app', isEmberrAhead: true },
			{ topic: 'Canvas', emberr: 'Built in', otherApp: 'No', isEmberrAhead: true },
			{ topic: 'AI', emberr: 'Can run on your device', otherApp: 'Business plan', isEmberrAhead: true },
			{ topic: 'Open source', emberr: 'Yes', otherApp: 'No', isEmberrAhead: true },
			{ topic: 'Platforms', emberr: 'Android, Linux, Windows', otherApp: 'Android, iPhone, Mac, Windows, web' }
		],
		whereOtherAppIsAhead: 'Notion still wins for teams, and on iPhone, Mac and the web.',
		switchingStep: 'Export from Notion as Markdown, then import it in Settings › Import.'
	},
	{
		id: 'obsidian',
		otherAppName: 'Obsidian',
		reasonsToSwitch: [
			{ title: 'Free, encrypted sync', description: 'No subscription, no setup.', color: 'green' },
			{ title: 'Calendar and reminders', description: 'Built in, no plugins.', color: 'blue' },
			{ title: 'Blocks, plus Markdown', description: 'Type # or - and it becomes a block.', color: 'yellow' }
		],
		rows: [
			{ topic: 'Sync', emberr: 'Free, built in', otherApp: '$4 a month, or set it up yourself', isEmberrAhead: true },
			{ topic: 'Calendar', emberr: 'Built in', otherApp: 'Plugin', isEmberrAhead: true },
			{ topic: 'Reminders', emberr: 'Built in', otherApp: 'Plugin', isEmberrAhead: true },
			{ topic: 'AI', emberr: 'Built in', otherApp: 'Plugin', isEmberrAhead: true },
			{ topic: 'Editing', emberr: 'Blocks, with Markdown shortcuts', otherApp: 'Markdown', isEmberrAhead: true },
			{ topic: 'Open source', emberr: 'Yes', otherApp: 'No', isEmberrAhead: true },
			{ topic: 'Offline, no account', emberr: 'Yes', otherApp: 'Yes' },
			{ topic: 'Platforms', emberr: 'Android, Linux, Windows', otherApp: 'Android, iPhone, Mac, Windows, Linux' }
		],
		whereOtherAppIsAhead: 'Obsidian still wins for plain Markdown files, plugins, and iPhone and Mac.',
		switchingStep: 'Zip your vault, then import it in Settings › Import.'
	},
	{
		id: 'anytype',
		otherAppName: 'Anytype',
		reasonsToSwitch: [
			{ title: 'Calendar and reminders', description: 'Built in, with notifications.', color: 'green' },
			{ title: 'No tracking', description: 'Nothing about you is sent anywhere.', color: 'blue' },
			{ title: 'Home screen widgets', description: '11 of them on Android.', color: 'yellow' }
		],
		rows: [
			{ topic: 'Account', emberr: 'None', otherApp: 'A 12-word key', isEmberrAhead: true },
			{ topic: 'Reminders', emberr: 'Built in', otherApp: 'No', isEmberrAhead: true },
			{ topic: 'Calendar', emberr: 'Built in', otherApp: 'No, just a database view', isEmberrAhead: true },
			{ topic: 'Tracking', emberr: 'None', otherApp: 'Usage analytics', isEmberrAhead: true },
			{ topic: 'Canvas', emberr: 'Built in', otherApp: 'No', isEmberrAhead: true },
			{ topic: 'Android widgets', emberr: '11', otherApp: 'None', isEmberrAhead: true },
			{ topic: 'AI', emberr: 'Built in, optional', otherApp: 'No', isEmberrAhead: true },
			{ topic: 'Open source', emberr: 'Yes', otherApp: 'Source available, with limits', isEmberrAhead: true },
			{ topic: 'Offline, encrypted sync', emberr: 'Yes', otherApp: 'Yes' },
			{ topic: 'Platforms', emberr: 'Android, Linux, Windows', otherApp: 'Android, iPhone, Mac, Windows, Linux' }
		],
		whereOtherAppIsAhead: 'Anytype still wins for shared spaces, more database views, and iPhone and Mac.',
		switchingStep: 'Export from Anytype on desktop as Markdown, then import it in Settings › Import.'
	},
	{
		id: 'joplin',
		otherAppName: 'Joplin',
		reasonsToSwitch: [
			{ title: 'Blocks, plus Markdown', description: 'Tables, databases, voice notes.', color: 'green' },
			{ title: 'Calendar built in', description: 'With a page for every day.', color: 'blue' },
			{ title: 'Always encrypted', description: 'No setting to remember.', color: 'yellow' }
		],
		rows: [
			{ topic: 'Editing', emberr: 'Blocks, with Markdown shortcuts', otherApp: 'Markdown or rich text', isEmberrAhead: true },
			{ topic: 'Calendar', emberr: 'Built in', otherApp: 'Plugin', isEmberrAhead: true },
			{ topic: 'Daily notes', emberr: 'Built in', otherApp: 'Plugin', isEmberrAhead: true },
			{ topic: 'Databases', emberr: 'Built in', otherApp: 'No', isEmberrAhead: true },
			{ topic: 'Sync encryption', emberr: 'Always on', otherApp: 'Off by default', isEmberrAhead: true },
			{ topic: 'Phone to computer', emberr: 'Direct, over your network', otherApp: 'Through a cloud or server', isEmberrAhead: true },
			{ topic: 'Canvas', emberr: 'Phone and desktop', otherApp: 'Desktop only', isEmberrAhead: true },
			{ topic: 'Reminders', emberr: 'Built in', otherApp: 'Built in' },
			{ topic: 'Open source, offline, no account', emberr: 'Yes', otherApp: 'Yes' },
			{ topic: 'Platforms', emberr: 'Android, Linux, Windows', otherApp: 'Android, iPhone, Mac, Windows, Linux' }
		],
		whereOtherAppIsAhead: 'Joplin still wins for plugins, full Markdown, and iPhone and Mac.',
		switchingStep: 'Export from Joplin as Markdown, then import it in Settings › Import.'
	},
	{
		id: 'google-keep',
		otherAppName: 'Google Keep',
		reasonsToSwitch: [
			{ title: 'Private by default', description: "Not in Google's cloud.", color: 'green' },
			{ title: 'A real desktop app', description: 'On Linux and Windows.', color: 'blue' },
			{ title: 'More than notes', description: 'Calendar, tables and databases.', color: 'yellow' }
		],
		rows: [
			{ topic: 'Account', emberr: 'None', otherApp: 'Google account', isEmberrAhead: true },
			{ topic: 'Your notes live', emberr: 'On your devices', otherApp: "In Google's cloud", isEmberrAhead: true },
			{ topic: 'End-to-end encryption', emberr: 'Yes', otherApp: 'No', isEmberrAhead: true },
			{ topic: 'Offline', emberr: 'Everywhere', otherApp: 'Phone only', isEmberrAhead: true },
			{ topic: 'Desktop', emberr: 'Linux and Windows apps', otherApp: 'Web only', isEmberrAhead: true },
			{ topic: 'Reminders', emberr: 'Built in', otherApp: 'Moved to Google Tasks', isEmberrAhead: true },
			{ topic: 'Calendar', emberr: 'Built in', otherApp: 'No', isEmberrAhead: true },
			{ topic: 'Tables and databases', emberr: 'Yes', otherApp: 'No', isEmberrAhead: true },
			{ topic: 'Android widgets', emberr: '11', otherApp: '3', isEmberrAhead: true },
			{ topic: 'Platforms', emberr: 'Android, Linux, Windows', otherApp: 'Android, iPhone, web' }
		],
		whereOtherAppIsAhead: 'Keep still wins for quick sharing with family, and on iPhone.',
		switchingStep: "There's no import yet. Send notes from Keep to Emberr with Android's share menu."
	}
];
