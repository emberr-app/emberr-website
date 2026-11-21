const githubRepository = 'https://github.com/emberr-app/Emberr';
const latestReleaseDownloadUrl = `${githubRepository}/releases/latest/download`;

export const siteLinks = {
	github: githubRepository,
	releases: `${githubRepository}/releases`,
	issues: `${githubRepository}/issues`,
	contributing: `${githubRepository}/blob/main/CONTRIBUTING.md`,
	license: `${githubRepository}/blob/main/LICENSE`,
	buildFromSource: `${githubRepository}#build-from-source`,
	reddit: 'https://www.reddit.com/r/Emberr/',
	x: 'https://x.com/emberr_app',
	developerProfile: 'https://github.com/benny10ben'
};

export const downloadLinks = {
	obtainium: `https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/${githubRepository}`,
	playTesting: 'https://groups.google.com/g/emberr-testers',
	androidApk: `${latestReleaseDownloadUrl}/Emberr-android.apk`,
	linuxTarball: `${latestReleaseDownloadUrl}/emberr-x86_64.tar.gz`,
	linuxAppImage: `${latestReleaseDownloadUrl}/Emberr-x86_64.AppImage`,
	windowsInstaller: `${latestReleaseDownloadUrl}/Emberr-Setup-x86_64.exe`
};
