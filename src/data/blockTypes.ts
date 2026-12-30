import type { IconName } from '../components/icons';

export type BlockPreviewKind =
	| 'text'
	| 'todo'
	| 'toggle'
	| 'table'
	| 'code'
	| 'canvas'
	| 'database'
	| 'media'
	| 'voice'
	| 'link'
	| 'login'
	| 'movie';

export interface BlockType {
	name: string;
	summary: string;
	icon: IconName;
	preview: BlockPreviewKind;
	previewWidthInDp: number;
	isAlwaysShown?: boolean;
}

export const blockTypes: BlockType[] = [
	{
		name: 'Text and headings',
		summary: 'paragraphs, headings, quotes, callouts and lists.',
		icon: 'text',
		preview: 'text',
		previewWidthInDp: 360
	},
	{
		name: 'To-do lists',
		isAlwaysShown: true,
		summary: 'checkboxes for tasks inside any note.',
		icon: 'checkbox',
		preview: 'todo',
		previewWidthInDp: 360
	},
	{
		name: 'Toggles',
		summary: 'fold a section away until you need it.',
		icon: 'toggle',
		preview: 'toggle',
		previewWidthInDp: 360
	},
	{
		name: 'Tables',
		isAlwaysShown: true,
		summary: 'rows and columns with cell colors, right in the note.',
		icon: 'table',
		preview: 'table',
		previewWidthInDp: 380
	},
	{
		name: 'Databases',
		isAlwaysShown: true,
		summary: 'table, board and gallery views, with filters and formulas.',
		icon: 'database',
		preview: 'database',
		previewWidthInDp: 640
	},
	{
		name: 'Code',
		isAlwaysShown: true,
		summary: 'code blocks for snippets and commands.',
		icon: 'code',
		preview: 'code',
		previewWidthInDp: 380
	},
	{
		name: 'Canvas',
		isAlwaysShown: true,
		summary: 'draw freehand and connect ideas with arrows.',
		icon: 'canvas',
		preview: 'canvas',
		previewWidthInDp: 380
	},
	{
		name: 'Images and documents',
		summary: 'attach photos and files to any note.',
		icon: 'image',
		preview: 'media',
		previewWidthInDp: 400
	},
	{
		name: 'Voice notes',
		isAlwaysShown: true,
		summary: 'record audio straight into a note.',
		icon: 'voice',
		preview: 'voice',
		previewWidthInDp: 360
	},
	{
		name: 'Links',
		summary: 'bookmark web pages and link notes together.',
		icon: 'link',
		preview: 'link',
		previewWidthInDp: 400
	},
	{
		name: 'Logins',
		summary: 'usernames and passwords, with a password generator.',
		icon: 'key',
		preview: 'login',
		previewWidthInDp: 420
	},
	{
		name: 'Movies, shows and books',
		summary: 'a watchlist for movies and shows, and a reading list for books.',
		icon: 'film',
		preview: 'movie',
		previewWidthInDp: 600
	}
];
