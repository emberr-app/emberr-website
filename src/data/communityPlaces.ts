import type { CommunityIconName } from '../components/communityIcons';
import { siteLinks } from '../siteLinks';
import { availableDonationNames } from './supportOptions';

export interface CommunityLink {
	label: string;
	href: string;
}

export interface CommunityPlace {
	name: string;
	handle: string;
	icon: CommunityIconName;
	description: string;
	links: CommunityLink[];
}

export const communityPlaces: CommunityPlace[] = [
	{
		name: 'GitHub',
		handle: 'emberr-app/Emberr',
		icon: 'github',
		description: 'Emberr is open source under the AGPL. Read the code, report a bug, ask for a feature or send a fix.',
		links: [
			{ label: 'Source code', href: siteLinks.github },
			{ label: 'Issues', href: siteLinks.issues },
			{ label: 'Contribute', href: siteLinks.contributing }
		]
	},
	{
		name: 'Reddit',
		handle: 'r/Emberr',
		icon: 'reddit',
		description: 'Ideas, help and news, with other people who use Emberr.',
		links: [{ label: 'Visit the subreddit', href: siteLinks.reddit }]
	},
	{
		name: 'X',
		handle: '@emberr_app',
		icon: 'x',
		description: 'New releases and small updates, as we build them.',
		links: [{ label: 'Follow on X', href: siteLinks.x }]
	},
	{
		name: 'Donate',
		handle: availableDonationNames,
		icon: 'heart',
		description: 'Emberr is free and has no ads. If it has become part of your day, a small donation means a lot to us.',
		links: [{ label: 'Ways to donate', href: '/donate' }]
	}
];
