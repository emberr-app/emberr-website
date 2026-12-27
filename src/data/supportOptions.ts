// The ways to donate, shown on the Donate page and named in the community links and llms.txt.
import { siteLinks } from '../siteLinks';

export interface SupportOption {
	name: string;
	description: string;
	linkLabel: string;
	href: string;
}

export const supportOptions: SupportOption[] = [
	{
		name: 'GitHub Sponsors',
		description: 'Sponsor monthly or just once, with your GitHub account.',
		linkLabel: 'Sponsor on GitHub',
		href: siteLinks.githubSponsors
	},
	{
		name: 'Ko-fi',
		description: 'Donate monthly or just once, with PayPal or a card.',
		linkLabel: 'Donate on Ko-fi',
		href: siteLinks.kofi
	}
];

export const availableDonationNames = new Intl.ListFormat('en', { type: 'disjunction' }).format(
	supportOptions.map((option) => option.name)
);
