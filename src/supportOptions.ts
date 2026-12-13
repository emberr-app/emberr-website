import type { HighlightColorName } from './components/icons';
import { siteLinks } from './siteLinks';

export interface SupportOption {
	name: string;
	description: string;
	linkLabel: string;
	href: string;
	color: HighlightColorName;
	isAvailable: boolean;
}

export const supportOptions: SupportOption[] = [
	{
		name: 'GitHub Sponsors',
		description: 'Sponsor monthly or just once, with your GitHub account.',
		linkLabel: 'Sponsor on GitHub',
		href: siteLinks.githubSponsors,
		color: 'pink',
		isAvailable: true
	},
	{
		name: 'Ko-fi',
		description: 'Donate monthly or just once, with PayPal or a card.',
		linkLabel: 'Donate on Ko-fi',
		href: siteLinks.kofi,
		color: 'blue',
		isAvailable: true
	}
];
