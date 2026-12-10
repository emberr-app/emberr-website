const githubRepository = 'https://github.com/emberr-app/Emberr';
const downloadsServer = 'https://downloads.emberr.app';
const latestReleaseDownloadUrl = `${downloadsServer}/latest`;

export const siteLinks = {
	github: githubRepository,
	gitlabMirror: 'https://gitlab.com/emberr-app/Emberr',
	releases: `${githubRepository}/releases`,
	issues: `${githubRepository}/issues`,
	contributing: `${githubRepository}/blob/main/CONTRIBUTING.md`,
	license: `${githubRepository}/blob/main/LICENSE`,
	buildFromSource: `${githubRepository}#build-from-source`,
	downloadPage: 'https://emberr.app/download',
	reddit: 'https://www.reddit.com/r/Emberr/',
	x: 'https://x.com/emberr_app',
	developerProfile: 'https://github.com/benny10ben',
	githubSponsors: 'https://github.com/sponsors/benny10ben',
	kofi: 'https://ko-fi.com/emberrapp'
};

export const contactEmailAddress = 'hello@emberr.app';

export const latestReleaseManifestUrl = `${latestReleaseDownloadUrl}/latest.json`;

const obtainiumVersionPattern = String.raw`Version (\d+\.\d+\.\d+)`;

const obtainiumAppSettings = {
	id: 'com.emberr',
	url: siteLinks.downloadPage,
	author: 'Emberr',
	name: 'Emberr',
	additionalSettings: JSON.stringify({
		customLinkFilterRegex: String.raw`Emberr-android\.apk$`,
		versionExtractWholePage: true,
		versionExtractionRegEx: obtainiumVersionPattern,
		matchGroupToUse: '1',
		versionDetection: true
	})
};

const obtainiumAddAppLink = `obtainium://app/${encodeURIComponent(JSON.stringify(obtainiumAppSettings))}`;

export const downloadLinks = {
	obtainium: `https://apps.obtainium.imranr.dev/redirect?r=${encodeURIComponent(obtainiumAddAppLink)}`,
	googlePlay: 'https://play.google.com/store/apps/details?id=com.emberr',
	androidApk: `${latestReleaseDownloadUrl}/Emberr-android.apk`,
	linuxTarball: `${latestReleaseDownloadUrl}/emberr-x86_64.tar.gz`,
	linuxAppImage: `${latestReleaseDownloadUrl}/Emberr-x86_64.AppImage`,
	windowsInstaller: `${latestReleaseDownloadUrl}/Emberr-Setup-x86_64.exe`
};
