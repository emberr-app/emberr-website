import { siteLinks } from '../siteLinks';

export interface SupportOption {
	name: string;
	description: string;
	linkLabel: string;
	href: string;
	isAvailable: boolean;
}

export const supportOptions: SupportOption[] = [
	{
		name: 'GitHub Sponsors',
		description: 'Sponsor monthly or just once, with your GitHub account.',
		linkLabel: 'Sponsor on GitHub',
		href: siteLinks.githubSponsors,
		isAvailable: false
	},
	{
		name: 'Ko-fi',
		description: 'Donate monthly or just once, with PayPal or a card.',
		linkLabel: 'Donate on Ko-fi',
		href: siteLinks.kofi,
		isAvailable: true
	}
];

export const availableDonationNames = new Intl.ListFormat('en', { type: 'disjunction' }).format(
	supportOptions.filter((option) => option.isAvailable).map((option) => option.name)
);
