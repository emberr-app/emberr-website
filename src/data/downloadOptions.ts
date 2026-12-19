import type { PlatformName } from '../components/platformIcons';
import { downloadLinks } from '../siteLinks';

export interface DownloadOption {
	name: string;
	note: string;
	buttonLabel: string;
	href: string;
}

export interface MainDownload {
	label: string;
	href: string;
}

export const googlePlayOption: DownloadOption = {
	name: 'Google Play',
	note: 'Install Emberr from the Play Store and get updates there like any other app.',
	buttonLabel: 'Get it on Google Play',
	href: downloadLinks.googlePlay
};

export const obtainiumOption: DownloadOption = {
	name: 'Obtainium',
	note: 'Get updates automatically. The button opens Obtainium with Emberr already added.',
	buttonLabel: 'Add to Obtainium',
	href: downloadLinks.obtainium
};

export const androidApkOption: DownloadOption = {
	name: 'APK',
	note: 'Android may ask you to allow installing apps from your browser.',
	buttonLabel: 'Download APK',
	href: downloadLinks.androidApk
};

export const windowsInstallerOption: DownloadOption = {
	name: 'Installer',
	note: 'The installer isn\'t code-signed yet, so Windows may show "Windows protected your PC". Click More info, then Run anyway.',
	buttonLabel: 'Download installer',
	href: downloadLinks.windowsInstaller
};

export const linuxTarballOption: DownloadOption = {
	name: 'Tarball',
	note: 'Recommended for Linux. Adds Emberr to your app menu, for your user only, with no root needed.',
	buttonLabel: 'Download tarball',
	href: downloadLinks.linuxTarball
};

export const linuxAppImageOption: DownloadOption = {
	name: 'AppImage',
	note: 'One file, nothing to install.',
	buttonLabel: 'Download AppImage',
	href: downloadLinks.linuxAppImage
};

export const downloadOptionsByPlatform: Record<PlatformName, DownloadOption[]> = {
	android: [googlePlayOption, obtainiumOption, androidApkOption],
	windows: [windowsInstallerOption],
	linux: [linuxTarballOption, linuxAppImageOption]
};

export const mainDownloadByPlatform: Record<PlatformName, MainDownload> = {
	android: { label: googlePlayOption.buttonLabel, href: googlePlayOption.href },
	windows: { label: 'Download for Windows', href: windowsInstallerOption.href },
	linux: { label: 'Download for Linux', href: linuxTarballOption.href }
};
