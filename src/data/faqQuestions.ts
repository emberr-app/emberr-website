export interface FaqQuestion {
	question: string;
	answer: string;
	isOnHomePage: boolean;
}

export const faqQuestions: FaqQuestion[] = [
	{
		question: 'Is Emberr free?',
		answer: 'Yes. Emberr is free and open source under the GNU AGPL-3.0 license, with no ads and no tracking.',
		isOnHomePage: true
	},
	{
		question: 'Does Emberr work offline?',
		answer:
			'Yes. Notes, tasks, the calendar and reminders all work without an internet connection. Apart from a check for updates when it opens, which you can turn off in Settings, Emberr only goes online for things you turn on or use, like sync, AI with your own key or searching for a movie or book.',
		isOnHomePage: true
	},
	{
		question: 'Do I need an account?',
		answer: 'No. There is nothing to sign up for. Install Emberr and start writing.',
		isOnHomePage: true
	},
	{
		question: 'Where is my data stored?',
		answer:
			"On your device. On Android it lives in the app's private storage, in an encrypted database. On Linux and Windows it lives in the .emberr folder in your home folder.",
		isOnHomePage: true
	},
	{
		question: 'How does sync work?',
		answer:
			'Your phone and computer can sync directly over your own network, encrypted and signed even on public Wi-Fi. Or you can sync through your own WebDAV server, and your data is encrypted on your device before it is uploaded. No Emberr server sits in between.',
		isOnHomePage: false
	},
	{
		question: 'Can I import my notes from Obsidian or Notion?',
		answer:
			"From Obsidian, yes: Emberr imports your vault's Markdown files and canvases. From Notion, not directly yet, but Notion can export your pages as Markdown, and Emberr imports those files.",
		isOnHomePage: true
	},
	{
		question: 'Can I bring my Google Calendar?',
		answer: 'Yes. Import an .ics file, or the .zip that Google Calendar exports, and your events show up in the Emberr calendar.',
		isOnHomePage: false
	},
	{
		question: 'Is there an iPhone or Mac version?',
		answer: 'Not yet. Emberr runs on Android, Linux and Windows for now.',
		isOnHomePage: false
	}
];

export const homeFaqQuestions: FaqQuestion[] = faqQuestions.filter((item) => item.isOnHomePage);
