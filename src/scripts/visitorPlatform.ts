import type { PlatformName } from '../components/platformIcons';

export function detectVisitorPlatform(): PlatformName | null {
	const userAgent = navigator.userAgent;
	if (/Android/i.test(userAgent)) return 'android';
	if (/Windows/i.test(userAgent)) return 'windows';
	if (/Linux/i.test(userAgent)) return 'linux';
	return null;
}
