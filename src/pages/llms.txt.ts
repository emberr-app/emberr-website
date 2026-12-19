import type { APIRoute } from 'astro';
import { platforms } from '../components/platformIcons';
import { appFacts } from '../data/appFacts';
import { blockTypes } from '../data/blockTypes';
import { communityPlaces } from '../data/communityPlaces';
import { downloadOptionsByPlatform } from '../data/downloadOptions';
import { faqQuestions } from '../data/faqQuestions';
import { featureCards, featuresOutsideTheGrid, syncPathways } from '../data/features';
import { onePlaceSteps } from '../data/onePlaceSteps';
import { privacySummary, privacyTopics } from '../data/privacyTopics';
import { availableDonationNames } from '../data/supportOptions';
import releaseNotes from '../documents/whats-new.md?raw';
import { contactEmailAddress, siteLinks } from '../siteLinks';

const summary =
	'Emberr: Private Workspace is a free, open-source (GNU AGPL-3.0) notes app with tasks, a calendar and reminders, for Android, Linux and Windows. It works offline, needs no account and keeps your notes on your own devices. Emberr is in beta.';

function latestRelease(): { version: string; date: string } | null {
	const match = releaseNotes.match(/^## (.+)\n+\*(.+?)\*/m);
	return match ? { version: match[1].trim(), date: match[2].trim() } : null;
}

function section(title: string, lines: string[]): string {
	return [`## ${title}`, '', ...lines].join('\n');
}

export const GET: APIRoute = ({ site }) => {
	const pageUrl = (path: string) => new URL(path, site).href;
	const release = latestRelease();

	const text = [
		'# Emberr',
		`> ${summary}`,
		section(
			'At a glance',
			appFacts.map((fact) => `- ${fact.value} ${fact.label}`)
		),
		section(
			'Notes, tasks and a calendar in one place',
			onePlaceSteps.map((step) => `- ${step.title}: ${step.summary}`)
		),
		section('Features', [
			...[...featureCards, ...featuresOutsideTheGrid].map((feature) => `- ${feature.title}: ${feature.description}`),
			'- Ways to sync:',
			...syncPathways.map((pathway) => `  - ${pathway.title}: ${pathway.detail}.`),
			'- On Linux and Windows, Emberr updates itself from inside the app.',
			`- [All features](${pageUrl('/features')}): every feature card, all the blocks and optional AI on one page.`
		]),
		section(
			'Blocks',
			blockTypes.map((blockType) => `- ${blockType.name}: ${blockType.summary}`)
		),
		section('Privacy', [
			'- We have no way to see your notes.',
			`- ${privacySummary}`,
			...privacyTopics.map((topic) => `- ${topic.name}: ${topic.text}`),
			`- [Full privacy policy](${pageUrl('/privacy')})`,
			`- [Security policy](${pageUrl('/security')}): what is encrypted today, known gaps, and how to report a vulnerability.`,
			`- [What's New](${pageUrl('/whats-new')}): release notes for every version, newest first.${release ? ` The latest release is ${release.version} (${release.date}).` : ''}`
		]),
		section(
			'Community',
			communityPlaces.map((place) => {
				const links = place.links.map((link) => `[${link.label}](${pageUrl(link.href)})`).join(', ');
				return `- ${place.name} (${place.handle}): ${place.description} ${links}`;
			})
		),
		section('About', [
			`- [About Emberr](${pageUrl('/about')}): who makes Emberr, why it exists, where it is going, and how to get in touch (${contactEmailAddress}).`,
			`- [Donate](${pageUrl('/donate')}): support Emberr with a monthly or one-time donation through ${availableDonationNames}.`
		]),
		section(
			'FAQ',
			faqQuestions.map((item) => `- ${item.question} ${item.answer}`)
		),
		section('Download', [
			...platforms.flatMap((platform) =>
				downloadOptionsByPlatform[platform.name].map((option) => `- [${platform.label}: ${option.name}](${option.href}): ${option.note}`)
			),
			`- [Download page](${siteLinks.downloadPage}): the current version with file sizes and SHA-256 checksums.`
		])
	].join('\n\n');

	return new Response(`${text}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
