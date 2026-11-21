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
			'Build notes from more than 20 blocks, like checklists, tables, databases and code. Type / to add one.',
		icon: 'blocks',
		color: 'purple',
		visual: 'editor'
	},
	{
		group: 'Draw',
		title: 'Canvas',
		description:
			'An endless board for ideas. Add cards, join them with labeled arrows and sketch with a pen.',
		icon: 'canvas',
		color: 'blue',
		visual: 'canvas'
	},
	{
		group: 'Plan',
		title: 'Daily notes and calendar',
		description:
			'A page for every day, next to a full calendar with reminders and repeating events.',
		icon: 'calendar',
		color: 'orange',
		visual: 'calendar'
	},
	{
		group: 'Private',
		title: 'Sync on your terms',
		description:
			'Sync your phone and computer over your own network or your own WebDAV server. Always encrypted.',
		icon: 'sync',
		color: 'green',
		visual: 'sync'
	},
	{
		group: 'Style',
		title: 'Make it yours',
		description:
			'13 color themes, 18 languages and a size that suits you. Widgets on Android, split view on desktop.',
		icon: 'themes',
		color: 'pink',
		visual: 'themes'
	}
];

export const moreFeatures: Feature[] = [
	{
		title: 'Spaces and people',
		description:
			'Keep work, home and school apart, and keep track of the people in your life.',
		icon: 'people',
		color: 'blue'
	},
	{
		title: 'AI only if you want it',
		description:
			'Off until you turn it on. Then chat with your notes using a local model or your own key.',
		icon: 'sparkle',
		color: 'yellow'
	},
	{
		title: 'Bring your notes with you',
		description:
			'Import Markdown, Obsidian, .ics and .vcf files. Export to Markdown, PDF or a full backup.',
		icon: 'import',
		color: 'lime'
	}
];

export const syncPathways: SyncPathway[] = [
	{ title: 'Phone and desktop', detail: 'Over your own network, encrypted and signed', icon: 'devices', color: 'blue' },
	{ title: 'Your WebDAV server', detail: 'Encrypted on your device before upload', icon: 'server', color: 'purple' },
	{ title: 'Emberr Cloud', detail: 'End-to-end encrypted, coming soon', icon: 'cloud', color: 'orange' }
];
