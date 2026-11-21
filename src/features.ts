import type { HighlightColorName, IconName } from './components/icons';

export type FeatureGroup = 'Write' | 'Draw' | 'Plan' | 'Private' | 'Style';

export type FeatureVisual = 'editor' | 'canvas' | 'calendar' | 'sync' | 'themes';

export interface Feature {
	title: string;
	description: string;
	icon: IconName;
	color: HighlightColorName;
}

export interface FeatureRow extends Feature {
	group: FeatureGroup;
	visual: FeatureVisual;
}

export interface SyncPathway {
	title: string;
	detail: string;
	icon: IconName;
	color: HighlightColorName;
}

export const featureRows: FeatureRow[] = [
	{
		group: 'Write',
		title: 'Block editor',
		description:
			'Build each note from blocks: checklists, tables, databases, canvases, code, logins and even a movie watchlist. There are more than 20, and you add one by typing /. Attach photos, files and voice notes, or start from a template.',
		icon: 'blocks',
		color: 'purple',
		visual: 'editor'
	},
	{
		group: 'Draw',
		title: 'Canvas',
		description:
			"An endless board for ideas and plans. Add cards and shapes, join them with arrows you can label, group them, and sketch with a pen or highlighter. Put a canvas inside any note, or open one as a sticky note on desktop. It exports to Obsidian's .canvas format too.",
		icon: 'canvas',
		color: 'blue',
		visual: 'canvas'
	},
	{
		group: 'Plan',
		title: 'Daily notes and calendar',
		description:
			'Every day gets its own page for tasks and passing thoughts. Next to it sits a full calendar with reminders, color categories, and all-day and repeating events you can drag to move or resize. Already on Google Calendar? Bring it over with an .ics file.',
		icon: 'calendar',
		color: 'orange',
		visual: 'calendar'
	},
	{
		group: 'Private',
		title: 'Sync on your terms',
		description:
			'Sync your phone and computer directly over your own network, encrypted and signed even on public Wi-Fi. Or use your own WebDAV server, with everything encrypted on your device before it leaves.',
		icon: 'sync',
		color: 'green',
		visual: 'sync'
	},
	{
		group: 'Style',
		title: 'Make it yours',
		description:
			"13 color themes, or your wallpaper's colors on Android. Paper texture, interface scale from 80% to 200% and 18 languages. Split view with up to 4 notes side by side on desktop, and 11 home screen widgets and App Lock on Android.",
		icon: 'themes',
		color: 'pink',
		visual: 'themes'
	}
];

export const moreFeatures: Feature[] = [
	{
		title: 'Spaces and people',
		description:
			'Keep work, home and school apart in separate spaces. Keep track of the people in your life, their details and the tasks you give them, imported from your phone or a .vcf file.',
		icon: 'people',
		color: 'blue'
	},
	{
		title: 'AI only if you want it',
		description:
			'AI stays off until you turn it on. Then you can chat with your notes using a local model on your device, or your own OpenAI, Anthropic or Gemini key.',
		icon: 'sparkle',
		color: 'yellow'
	},
	{
		title: 'Bring your notes with you',
		description:
			'Import Markdown and Obsidian notes, .ics calendars and .vcf contacts. Export a note to Markdown or PDF, or everything as a Markdown vault or an Emberr backup.',
		icon: 'import',
		color: 'lime'
	}
];

export const syncPathways: SyncPathway[] = [
	{ title: 'Phone and desktop', detail: 'Over your own network, encrypted and signed', icon: 'devices', color: 'blue' },
	{ title: 'Your WebDAV server', detail: 'Encrypted on your device before upload', icon: 'server', color: 'purple' },
	{ title: 'Emberr Cloud', detail: 'End-to-end encrypted, coming soon', icon: 'cloud', color: 'orange' }
];
