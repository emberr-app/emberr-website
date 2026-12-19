// The app's headline numbers, written once here for the pages, the comparisons, llms.txt and the JSON-LD.

export interface AppFact {
	value: string;
	label: string;
}

export const blockTypeCountMoreThan = 20;
export const colorThemeCount = 13;
export const languageCount = 18;
export const homeScreenWidgetCount = 11;

export const appFacts: AppFact[] = [
	{ value: `${blockTypeCountMoreThan}+`, label: 'block types' },
	{ value: String(colorThemeCount), label: 'color themes' },
	{ value: String(languageCount), label: 'languages' },
	{ value: String(homeScreenWidgetCount), label: 'home screen widgets' },
	{ value: '0', label: 'trackers or ads' }
];
