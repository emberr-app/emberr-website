import type { HighlightColorName, IconName } from './components/icons';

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
	hint: string;
	summary: string;
	icon: IconName;
	color: HighlightColorName;
	preview: BlockPreviewKind;
	previewWidthInDp: number;
	doneHint?: string;
	isOnShortList?: boolean;
}

export const blockTypes: BlockType[] = [
	{
		name: 'Text and headings',
		hint: 'Click to edit',
		summary: 'paragraphs, headings, quotes, callouts and lists.',
		icon: 'text',
		color: 'blue',
		preview: 'text',
		previewWidthInDp: 360
	},
	{
		name: 'To-do lists',
		isOnShortList: true,
		hint: 'Tick a task',
		summary: 'checkboxes for tasks inside any note.',
		icon: 'checkbox',
		color: 'green',
		preview: 'todo',
		previewWidthInDp: 360,
		doneHint: 'All done. Nice.'
	},
	{
		name: 'Toggles',
		hint: 'Fold it away',
		summary: 'fold a section away until you need it.',
		icon: 'toggle',
		color: 'purple',
		preview: 'toggle',
		previewWidthInDp: 360
	},
	{
		name: 'Tables',
		isOnShortList: true,
		hint: 'Edit cells, add a column',
		summary: 'rows and columns with cell colors, right in the note.',
		icon: 'table',
		color: 'orange',
		preview: 'table',
		previewWidthInDp: 380
	},
	{
		name: 'Databases',
		isOnShortList: true,
		hint: 'Switch views, search, sort, filter, add rows',
		summary: 'table, board and gallery views, with filters and formulas.',
		icon: 'database',
		color: 'yellow',
		preview: 'database',
		previewWidthInDp: 640
	},
	{
		name: 'Code',
		isOnShortList: true,
		hint: 'Type some Python',
		summary: 'code blocks for snippets and commands.',
		icon: 'code',
		color: 'lime',
		preview: 'code',
		previewWidthInDp: 380
	},
	{
		name: 'Canvas',
		isOnShortList: true,
		hint: 'Drag the cards',
		summary: 'draw freehand and connect ideas with arrows.',
		icon: 'canvas',
		color: 'pink',
		preview: 'canvas',
		previewWidthInDp: 380
	},
	{
		name: 'Images and documents',
		hint: 'Click the photo',
		summary: 'attach photos and files to any note.',
		icon: 'image',
		color: 'red',
		preview: 'media',
		previewWidthInDp: 400
	},
	{
		name: 'Voice notes',
		isOnShortList: true,
		hint: 'Press play',
		summary: 'record audio straight into a note.',
		icon: 'voice',
		color: 'orange',
		preview: 'voice',
		previewWidthInDp: 360
	},
	{
		name: 'Links',
		hint: 'Copy or open the link',
		summary: 'bookmark web pages and link notes together.',
		icon: 'link',
		color: 'blue',
		preview: 'link',
		previewWidthInDp: 400
	},
	{
		name: 'Logins',
		hint: 'Show the password',
		summary: 'usernames and passwords, with a password generator.',
		icon: 'key',
		color: 'yellow',
		preview: 'login',
		previewWidthInDp: 420
	},
	{
		name: 'Movies and shows',
		hint: 'Change the status',
		summary: 'a watchlist with posters, cast and where to watch.',
		icon: 'film',
		color: 'red',
		preview: 'movie',
		previewWidthInDp: 600
	}
];
