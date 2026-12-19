// The feature cards for home and /features, plus the feature lines that only llms.txt lists.
import { blockTypeCountMoreThan, colorThemeCount, homeScreenWidgetCount, languageCount } from './appFacts';

export type FeatureCardPreview ='blockEditor' | 'canvas' | 'themes' | 'calendar' | 'widgets' | 'spaces' | 'importExport';

export interface FeatureSummary {
	title: string;
	description: string;
}

export interface FeatureCard extends FeatureSummary {
	preview: FeatureCardPreview;
	isWide?: boolean;
}

export interface SyncPathway {
	title: string;
	detail: string;
}

export const canvasFeature: FeatureCard = {
	title: 'Canvas',
	description: 'Write, draw and map out ideas on an endless board. Imports and exports Obsidian canvases.',
	preview: 'canvas'
};

export const featureCards: FeatureCard[] = [
	{
		title: 'Block editor',
		description: `Build notes from more than ${blockTypeCountMoreThan} blocks, like to-dos, tables and databases. Type / to add one.`,
		preview: 'blockEditor',
		isWide: true
	},
	canvasFeature,
	{
		title: 'Themes and languages',
		description: `${colorThemeCount} color themes, each with a light and a dark side, and the app in ${languageCount} languages.`,
		preview: 'themes'
	},
	{
		title: 'Daily notes and calendar',
		description: 'A page for every day, next to a full calendar with reminders and repeating events.',
		preview: 'calendar',
		isWide: true
	},
	{
		title: 'Widgets',
		description: `${homeScreenWidgetCount} home screen widgets on Android. Tick off a task without opening the app.`,
		preview: 'widgets'
	},
	{
		title: 'Spaces and people',
		description: 'Keep work and home apart in their own spaces, and keep track of the people in your life.',
		preview: 'spaces'
	},
	{
		title: 'Import and export',
		description: 'Import Markdown, Obsidian, .ics and .vcf files. Export to Markdown, PDF or a full backup.',
		preview: 'importExport'
	}
];

const homeFeaturePreviews: FeatureCardPreview[] = ['blockEditor', 'spaces', 'widgets', 'calendar'];

export const homeFeatureCards: FeatureCard[] = homeFeaturePreviews.flatMap((preview) =>
	featureCards.filter((card) => card.preview === preview)
);

export const optionalAiFeature: FeatureSummary = {
	title: 'Optional AI',
	description:
		'It stays off until you turn it on. Then it answers from your notes, with a model that runs on your device or with your own API key.'
};

export const syncFeature: FeatureSummary = {
	title: 'Sync',
	description: 'End-to-end encrypted sync between your phone and computer, over your own Wi-Fi or a WebDAV server like Nextcloud. No account needed.'
};

export const featuresOutsideTheGrid: FeatureSummary[] = [syncFeature, optionalAiFeature];

export const syncPathways: SyncPathway[] = [
	{ title: 'Your own network', detail: 'Your phone syncs straight with your computer over your Wi-Fi, encrypted and signed' },
	{ title: 'Your own WebDAV server', detail: 'Nextcloud, a NAS or any WebDAV server keeps all your devices in step, encrypted on your device before upload' },
	{ title: 'Emberr Cloud', detail: 'End-to-end encrypted, coming soon' }
];
