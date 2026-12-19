export interface PrivacyTopic {
	name: string;
	text: string;
}

export const privacySummary = 'No account, no ads, no tracking. Nothing from your notes is ever sent to us.';

export const privacyTopics: PrivacyTopic[] = [
	{
		name: 'On your device',
		text: 'Your notes stay on your device: encrypted on Android, plain files on Desktop. Emberr only goes online for updates and the features you turn on.'
	},
	{
		name: 'Encrypted sync',
		text: "Sync over your home network or your own WebDAV server. Notes are encrypted before they leave your device, and there's no Emberr server in between."
	},
	{
		name: 'Open source',
		text: 'All of Emberr is open source under the AGPL-3.0, so you can check every claim here against the code.'
	}
];
