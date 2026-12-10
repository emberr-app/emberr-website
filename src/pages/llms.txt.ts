import type { APIRoute } from 'astro';
import { appFacts } from '../appFacts';
import { blockTypes } from '../blockTypes';
import releaseNotes from '../documents/whats-new.md?raw';
import { faqQuestions } from '../faqQuestions';
import { featureRows, moreFeatures, syncPathways } from '../features';
import { privacyPromises } from '../privacyPromises';
import { contactEmailAddress, downloadLinks, siteLinks } from '../siteLinks';
import { supportOptions } from '../supportOptions';

const summary =
	'Emberr: Private Workspace is a free, open-source (GNU AGPL-3.0) notes app with tasks, a calendar and reminders, for Android, Linux and Windows. It works offline, needs no account and keeps your notes on your own devices. Emberr is in beta.';

const availableDonationNames = new Intl.ListFormat('en', { type: 'disjunction' }).format(
	supportOptions.filter((option) => option.isAvailable).map((option) => option.name)
);

function lowercaseFirstLetter(text: string): string {
	return text.charAt(0).toLowerCase() + text.slice(1);
}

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
	const syncOptions = syncPathways.map((pathway) => `${pathway.title} (${lowercaseFirstLetter(pathway.detail)})`).join('; ');

	const text = [
		'# Emberr',
		`> ${summary}`,
		section(
			'At a glance',
			appFacts.map((fact) => `- ${fact.value} ${fact.label}`)
		),
		section('Features', [
			...[...featureRows, ...moreFeatures].map((feature) => `- ${feature.title}: ${feature.description}`),
			`- Ways to sync: ${syncOptions}.`,
			'- On Linux and Windows, Emberr updates itself from inside the app.'
		]),
		section(
			'Blocks',
			blockTypes.map((blockType) => `- ${blockType.name}: ${blockType.summary}`)
		),
		section('Privacy', [
			...privacyPromises.map((promise) => `- ${`${promise.text}${promise.highlightedEnding ?? ''}`.trim()}`),
			`- [Full privacy policy](${pageUrl('/privacy')})`,
			`- [Security policy](${pageUrl('/security')}): what is encrypted today, known gaps, and how to report a vulnerability.`,
			`- [What's New](${pageUrl('/whats-new')}): release notes for every version, newest first.${release ? ` The latest release is ${release.version} (${release.date}).` : ''}`
		]),
		section('About', [
			`- [About Emberr](${pageUrl('/about')}): who makes Emberr, why it exists, where it is going, and how to get in touch (${contactEmailAddress}).`,
			`- [Donate](${pageUrl('/donate')}): support Emberr with a monthly or one-time donation through ${availableDonationNames}.`
		]),
		section(
			'FAQ',
			faqQuestions.map((item) => `- ${item.question} ${item.answer}`)
		),
		section('Download', [
			`- [Obtainium](${downloadLinks.obtainium}): automatic updates on Android from the Emberr download page. The link opens Obtainium with Emberr already added.`,
			`- [Google Play](${downloadLinks.googlePlay}): install Emberr: Private Workspace from the Play Store, with updates through Google Play.`,
			`- [Android APK](${downloadLinks.androidApk})`,
			`- [Linux tarball](${downloadLinks.linuxTarball}): recommended for Linux. Adds Emberr to your app menu, for your user only, with no root needed.`,
			`- [Linux AppImage](${downloadLinks.linuxAppImage}): one file, nothing to install.`,
			`- [Windows installer](${downloadLinks.windowsInstaller}): not code-signed yet, so Windows may show "Windows protected your PC". Click More info, then Run anyway.`,
			`- [Download page](${siteLinks.downloadPage}): the current version with file sizes and SHA-256 checksums.`
		]),
		section('Links', [
			`- [Source code on GitHub](${siteLinks.github})`,
			`- [Source code mirror on GitLab](${siteLinks.gitlabMirror})`,
			`- [Emberr on X](${siteLinks.x})`,
			`- [r/Emberr on Reddit](${siteLinks.reddit})`
		])
	].join('\n\n');

	return new Response(`${text}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
