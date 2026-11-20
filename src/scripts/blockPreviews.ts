import { appScreenIcons } from '../components/appScreenIcons';

type DatabaseStatus = 'To do' | 'Doing' | 'Done';
type DatabaseView = 'table' | 'board' | 'gallery';
type DatabaseTool = 'search' | 'sort' | 'filter' | 'settings';

export interface DatabaseRow {
	title: string;
	status: DatabaseStatus;
}

interface IndexedDatabaseRow {
	row: DatabaseRow;
	index: number;
}

interface Point {
	x: number;
	y: number;
}

const copiedFeedbackInMilliseconds = 1500;
const largestTableColumnCount = 4;
const canvasZoom = 0.7;
const canvasCardWidthInDp = 175;
const canvasCardHeightInDp = 56;
const canvasArrowWingLengthInDp = 9 * canvasZoom;
const canvasArrowWingAngleInRadians = Math.PI / 6;
const voicePlaybackLengthInMilliseconds = 8000;
const voiceDurationInSeconds = 78;
const hiddenPassword = '••••••••••••';
const databaseStatuses: DatabaseStatus[] = ['To do', 'Doing', 'Done'];
const tagColorByStatus: Record<DatabaseStatus, string> = { 'To do': 'green', Doing: 'pink', Done: 'green' };
const watchStatuses = [
	{ label: 'Not watched', name: 'not-watched' },
	{ label: 'Watching', name: 'watching' },
	{ label: 'Watched', name: 'watched' }
];
const pythonKeywords = [
	'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'import', 'from', 'as', 'class', 'with', 'try',
	'except', 'True', 'False', 'None', 'and', 'or', 'not', 'lambda', 'pass', 'break', 'continue'
];
const pythonTokenPattern = new RegExp(
	`(f?"[^"\\n]*"?|f?'[^'\\n]*'?)|(#[^\\n]*)|\\b(${pythonKeywords.join('|')})\\b|\\b([A-Za-z_]\\w*)(?=\\()`,
	'g'
);

function svgIcon(markup: string, className = ''): string {
	const classAttribute = className ? ` class="${className}"` : '';
	return `<svg viewBox="0 0 24 24"${classAttribute} aria-hidden="true">${markup}</svg>`;
}

function escapeHtml(text: string): string {
	return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function clockText(totalSeconds: number): string {
	const wholeSeconds = Math.round(totalSeconds);
	return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, '0')}`;
}

function showCopiedFeedback(button: HTMLButtonElement) {
	if (button.dataset.isShowingCopied === 'true') return;
	const originalIcon = button.innerHTML;
	button.dataset.isShowingCopied = 'true';
	button.innerHTML = svgIcon(appScreenIcons.check);
	button.classList.add('preview-copied');
	window.setTimeout(() => {
		button.innerHTML = originalIcon;
		button.classList.remove('preview-copied');
		button.dataset.isShowingCopied = 'false';
	}, copiedFeedbackInMilliseconds);
}

async function copyText(text: string, button: HTMLButtonElement) {
	try {
		await navigator.clipboard.writeText(text);
		showCopiedFeedback(button);
	} catch {}
}

function startCopyButtons(root: ParentNode) {
	root.querySelectorAll<HTMLButtonElement>('[data-copy-text]').forEach((button) => {
		button.addEventListener('click', () => copyText(button.dataset.copyText ?? '', button));
	});
}

function refreshTodoSummary(todoPreview: HTMLElement) {
	const toggles = Array.from(todoPreview.querySelectorAll<HTMLButtonElement>('[data-todo-toggle]'));
	const doneCount = toggles.filter((toggle) => toggle.getAttribute('aria-pressed') === 'true').length;
	const pendingCount = toggles.length - doneCount;
	const pendingLabel = todoPreview.querySelector<HTMLElement>('[data-todo-pending-count]');
	const doneLabel = todoPreview.querySelector<HTMLElement>('[data-todo-done-count]');
	if (pendingLabel) pendingLabel.textContent = `${pendingCount} Pending`;
	if (doneLabel) doneLabel.textContent = `${doneCount} Done`;

	const hint = todoPreview.closest('[data-block-item]')?.querySelector<HTMLElement>('[data-block-hint]');
	if (!hint?.dataset.doneHint) return;
	hint.dataset.originalHint ??= hint.textContent ?? '';
	const isAllDone = pendingCount === 0;
	hint.textContent = isAllDone ? hint.dataset.doneHint : hint.dataset.originalHint;
	hint.classList.toggle('block-hint-handwritten', isAllDone);
}

function startTodoPreviews(root: ParentNode) {
	root.querySelectorAll<HTMLButtonElement>('[data-todo-toggle]').forEach((button) => {
		button.addEventListener('click', () => {
			const isChecked = button.getAttribute('aria-pressed') !== 'true';
			button.setAttribute('aria-pressed', String(isChecked));
			button.querySelector('.checkbox')?.classList.toggle('checkbox-checked', isChecked);
			button.closest('[data-todo-row]')?.classList.toggle('checked-row', isChecked);
			const todoPreview = button.closest<HTMLElement>('[data-todo-preview]');
			if (todoPreview) refreshTodoSummary(todoPreview);
		});
	});
}

function wordCountText(text: string): string {
	const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
	return `${wordCount} ${wordCount === 1 ? 'word' : 'words'}`;
}

function startWordCountPreviews(root: ParentNode) {
	root.querySelectorAll<HTMLElement>('[data-word-count-source]').forEach((source) => {
		const counter = source.parentElement?.querySelector<HTMLElement>('[data-word-count]');
		if (!counter) return;
		source.addEventListener('input', () => {
			counter.textContent = wordCountText(source.innerText);
		});
	});
}

function startTogglePreviews(root: ParentNode) {
	root.querySelectorAll<HTMLButtonElement>('[data-toggle-button]').forEach((button) => {
		const children = button.closest('[data-toggle-preview]')?.querySelector<HTMLElement>('[data-toggle-children]');
		button.addEventListener('click', () => {
			const isOpen = button.getAttribute('aria-expanded') !== 'true';
			button.setAttribute('aria-expanded', String(isOpen));
			if (children) children.hidden = !isOpen;
		});
	});
}

function startTablePreviews(root: ParentNode) {
	root.querySelectorAll<HTMLElement>('[data-table]').forEach((table) => {
		const addColumnButton = table.querySelector<HTMLButtonElement>('[data-add-column]');
		addColumnButton?.addEventListener('click', () => {
			const columnCount = Number(table.dataset.columnCount ?? '2') + 1;
			table.querySelectorAll<HTMLElement>('[data-table-gutter]').forEach((gutterCell, rowIndex) => {
				const newCell = document.createElement('span');
				newCell.className = rowIndex === 0 ? 'table-cell table-cell-first-row' : 'table-cell';
				newCell.contentEditable = 'true';
				newCell.spellcheck = false;
				newCell.textContent = rowIndex === 0 ? 'Notes' : '';
				gutterCell.before(newCell);
			});
			table.dataset.columnCount = String(columnCount);
			table.style.setProperty('--table-columns', String(columnCount));
			addColumnButton.hidden = columnCount >= largestTableColumnCount;
		});
	});
}

function highlightedPython(code: string): string {
	let highlighted = '';
	let lastIndex = 0;
	for (const match of code.matchAll(pythonTokenPattern)) {
		const [token, stringToken, commentToken, keywordToken] = match;
		const tokenStart = match.index ?? 0;
		const tokenClass = stringToken
			? 'code-string'
			: commentToken
				? 'code-comment'
				: keywordToken
					? 'code-keyword'
					: 'code-function';
		highlighted += escapeHtml(code.slice(lastIndex, tokenStart));
		highlighted += `<span class="${tokenClass}">${escapeHtml(token)}</span>`;
		lastIndex = tokenStart + token.length;
	}
	return `${highlighted}${escapeHtml(code.slice(lastIndex))}\n`;
}

function startCodePreviews(root: ParentNode) {
	root.querySelectorAll<HTMLElement>('[data-code]').forEach((codeBlock) => {
		const input = codeBlock.querySelector<HTMLTextAreaElement>('[data-code-input]');
		const highlight = codeBlock.querySelector<HTMLElement>('[data-code-highlight]');
		const lineNumbers = codeBlock.querySelector<HTMLElement>('[data-code-line-numbers]');
		const copyButton = codeBlock.querySelector<HTMLButtonElement>('[data-code-copy]');
		if (!input || !highlight || !lineNumbers) return;

		function showCode() {
			const code = input.value;
			highlight.innerHTML = highlightedPython(code);
			const lineCount = code.split('\n').length;
			lineNumbers.textContent = Array.from({ length: lineCount }, (_, lineIndex) => lineIndex + 1).join('\n');
		}

		input.addEventListener('input', showCode);
		copyButton?.addEventListener('click', () => copyText(input.value, copyButton));
		showCode();
	});
}

function startCanvasPreviews(root: ParentNode) {
	root.querySelectorAll<HTMLElement>('[data-canvas]').forEach((canvas) => {
		const cards = Array.from(canvas.querySelectorAll<HTMLElement>('[data-canvas-card]'));
		const edge = canvas.querySelector<SVGPathElement>('[data-canvas-edge]');
		const arrowhead = canvas.querySelector<SVGPathElement>('[data-canvas-arrowhead]');
		const edgeLabel = canvas.querySelector<HTMLElement>('[data-canvas-label]');
		const canvasWidthInDp = Number(canvas.dataset.widthInDp);
		const canvasHeightInDp = (canvasWidthInDp * 5) / 8;
		if (cards.length < 2 || !edge || !arrowhead || !edgeLabel) return;

		function cardPosition(card: HTMLElement): Point {
			return { x: Number(card.dataset.x), y: Number(card.dataset.y) };
		}

		function moveCard(card: HTMLElement, position: Point) {
			const x = Math.min(Math.max(position.x, 0), canvasWidthInDp - canvasCardWidthInDp);
			const y = Math.min(Math.max(position.y, 0), canvasHeightInDp - canvasCardHeightInDp);
			card.dataset.x = String(x);
			card.dataset.y = String(y);
			card.style.setProperty('--card-x', String(x));
			card.style.setProperty('--card-y', String(y));
		}

		function redrawEdge() {
			const fromCard = cardPosition(cards[0]);
			const toCard = cardPosition(cards[1]);
			const fromCenter = { x: fromCard.x + canvasCardWidthInDp / 2, y: fromCard.y + canvasCardHeightInDp / 2 };
			const toCenter = { x: toCard.x + canvasCardWidthInDp / 2, y: toCard.y + canvasCardHeightInDp / 2 };
			const isSideBySide = Math.abs(toCenter.x - fromCenter.x) > Math.abs(toCenter.y - fromCenter.y);
			const sign = Math.sign(isSideBySide ? toCenter.x - fromCenter.x : toCenter.y - fromCenter.y) || 1;
			const startDirection = isSideBySide ? { x: sign, y: 0 } : { x: 0, y: sign };
			const start = {
				x: fromCenter.x + startDirection.x * (canvasCardWidthInDp / 2),
				y: fromCenter.y + startDirection.y * (canvasCardHeightInDp / 2)
			};
			const end = {
				x: toCenter.x - startDirection.x * (canvasCardWidthInDp / 2),
				y: toCenter.y - startDirection.y * (canvasCardHeightInDp / 2)
			};
			const distanceInWorldUnits = Math.hypot(end.x - start.x, end.y - start.y) / canvasZoom;
			const reach = Math.min(Math.max(distanceInWorldUnits / 2, 30), 150) * canvasZoom;
			const firstControl = { x: start.x + startDirection.x * reach, y: start.y + startDirection.y * reach };
			const secondControl = { x: end.x - startDirection.x * reach, y: end.y - startDirection.y * reach };
			edge.setAttribute(
				'd',
				`M${start.x} ${start.y} C${firstControl.x} ${firstControl.y} ${secondControl.x} ${secondControl.y} ${end.x} ${end.y}`
			);

			const backAngle = Math.atan2(secondControl.y - end.y, secondControl.x - end.x);
			const wingPoint = (angle: number) => ({
				x: end.x + Math.cos(angle) * canvasArrowWingLengthInDp,
				y: end.y + Math.sin(angle) * canvasArrowWingLengthInDp
			});
			const firstWing = wingPoint(backAngle + canvasArrowWingAngleInRadians);
			const secondWing = wingPoint(backAngle - canvasArrowWingAngleInRadians);
			arrowhead.setAttribute('d', `M${firstWing.x} ${firstWing.y} L${end.x} ${end.y} L${secondWing.x} ${secondWing.y}`);

			const middle = {
				x: 0.125 * start.x + 0.375 * firstControl.x + 0.375 * secondControl.x + 0.125 * end.x,
				y: 0.125 * start.y + 0.375 * firstControl.y + 0.375 * secondControl.y + 0.125 * end.y
			};
			edgeLabel.style.setProperty('--label-x', String(middle.x));
			edgeLabel.style.setProperty('--label-y', String(middle.y));
		}

		cards.forEach((card) => {
			card.addEventListener('pointerdown', (pointerDown) => {
				const pixelsPerDp = canvas.clientWidth / canvasWidthInDp;
				const startPosition = cardPosition(card);
				card.setPointerCapture(pointerDown.pointerId);
				card.classList.add('canvas-card-dragging');

				function followPointer(pointerMove: PointerEvent) {
					moveCard(card, {
						x: startPosition.x + (pointerMove.clientX - pointerDown.clientX) / pixelsPerDp,
						y: startPosition.y + (pointerMove.clientY - pointerDown.clientY) / pixelsPerDp
					});
					redrawEdge();
				}

				function stopFollowing() {
					card.classList.remove('canvas-card-dragging');
					card.removeEventListener('pointermove', followPointer);
					card.removeEventListener('pointerup', stopFollowing);
					card.removeEventListener('pointercancel', stopFollowing);
				}

				card.addEventListener('pointermove', followPointer);
				card.addEventListener('pointerup', stopFollowing);
				card.addEventListener('pointercancel', stopFollowing);
			});
		});

		redrawEdge();
	});
}

function startMediaPreviews(root: ParentNode) {
	root.querySelectorAll<HTMLButtonElement>('[data-media-image]').forEach((button) => {
		button.addEventListener('click', () => {
			const isEnlarged = button.getAttribute('aria-expanded') !== 'true';
			button.setAttribute('aria-expanded', String(isEnlarged));
			button.closest('[data-media]')?.classList.toggle('media-enlarged', isEnlarged);
		});
	});
}

function startVoicePreviews(root: ParentNode) {
	root.querySelectorAll<HTMLElement>('[data-voice]').forEach((voiceNote) => {
		const playButton = voiceNote.querySelector<HTMLButtonElement>('[data-voice-play]');
		const durationLabel = voiceNote.querySelector<HTMLElement>('[data-voice-duration]');
		const bars = Array.from(voiceNote.querySelectorAll<HTMLElement>('.voice-bar'));
		if (!playButton || !durationLabel) return;

		let playedFraction = 0;
		let isPlaying = false;
		let previousFrameTime = 0;

		function showPlayback() {
			const playedBarCount = Math.round(playedFraction * bars.length);
			bars.forEach((bar, barIndex) => bar.classList.toggle('voice-bar-played', barIndex < playedBarCount));
			durationLabel.textContent = clockText(playedFraction > 0 ? playedFraction * voiceDurationInSeconds : voiceDurationInSeconds);
			playButton.innerHTML = svgIcon(isPlaying ? appScreenIcons.pause : appScreenIcons.play);
			playButton.setAttribute('aria-label', isPlaying ? 'Pause voice note' : 'Play voice note');
		}

		function playNextFrame(frameTime: number) {
			if (!isPlaying) return;
			playedFraction += (frameTime - previousFrameTime) / voicePlaybackLengthInMilliseconds;
			previousFrameTime = frameTime;
			if (playedFraction >= 1) {
				playedFraction = 0;
				isPlaying = false;
			}
			showPlayback();
			if (isPlaying) requestAnimationFrame(playNextFrame);
		}

		playButton.addEventListener('click', () => {
			isPlaying = !isPlaying;
			showPlayback();
			if (isPlaying) {
				previousFrameTime = performance.now();
				requestAnimationFrame(playNextFrame);
			}
		});

		showPlayback();
	});
}

function startLoginPreviews(root: ParentNode) {
	root.querySelectorAll<HTMLElement>('[data-login]').forEach((login) => {
		const passwordValue = login.querySelector<HTMLElement>('[data-password-value]');
		const revealButton = login.querySelector<HTMLButtonElement>('[data-reveal-password]');
		if (!passwordValue || !revealButton) return;

		revealButton.addEventListener('click', () => {
			const isRevealed = revealButton.getAttribute('aria-pressed') !== 'true';
			revealButton.setAttribute('aria-pressed', String(isRevealed));
			revealButton.innerHTML = svgIcon(isRevealed ? appScreenIcons.eyeClosed : appScreenIcons.eyeOpen);
			passwordValue.textContent = isRevealed ? (passwordValue.dataset.password ?? '') : hiddenPassword;
			passwordValue.classList.toggle('login-password-revealed', isRevealed);
		});
	});
}

function startMoviePreviews(root: ParentNode) {
	root.querySelectorAll<HTMLElement>('[data-movie]').forEach((ticket) => {
		const statusButton = ticket.querySelector<HTMLButtonElement>('[data-movie-status]');
		const statusLabel = ticket.querySelector<HTMLElement>('[data-movie-status-label]');
		if (!statusButton || !statusLabel) return;

		statusButton.addEventListener('click', () => {
			const currentIndex = watchStatuses.findIndex((status) => status.name === ticket.dataset.status);
			const nextStatus = watchStatuses[(currentIndex + 1) % watchStatuses.length];
			ticket.dataset.status = nextStatus.name;
			statusLabel.textContent = nextStatus.label;
			statusButton.setAttribute('aria-label', `Watch status: ${nextStatus.label}. Change status`);
		});
	});
}

function databaseRowTitleMarkup({ row, index }: IndexedDatabaseRow): string {
	return `<span class="database-row-title" contenteditable="true" spellcheck="false" data-row-title="${index}">${escapeHtml(row.title)}</span>`;
}

function statusChipMarkup({ row, index }: IndexedDatabaseRow): string {
	return `<button type="button" class="preview-button tag-chip tag-chip-${tagColorByStatus[row.status]}" data-row-status="${index}" aria-label="Status: ${row.status}. Change status">${row.status}</button>`;
}

function newRowButtonMarkup(status?: DatabaseStatus): string {
	const statusAttribute = status ? ` data-status="${status}"` : '';
	return `<button type="button" class="preview-button database-new-row" data-database-new${statusAttribute}>${svgIcon(appScreenIcons.plus)}New</button>`;
}

export function databaseTableMarkup(rows: IndexedDatabaseRow[], showsIcons: boolean): string {
	const headerCells =
		`<span class="table-cell table-cell-first-row table-cell-first-column database-header-cell">${svgIcon(appScreenIcons.note)}Notes</span>` +
		`<span class="table-cell table-cell-first-row database-header-cell">${svgIcon(appScreenIcons.statusProperty)}Status</span>` +
		`<span class="table-gutter database-gutter">${svgIcon(appScreenIcons.plus)}</span>`;
	const rowCells = rows
		.map(
			(indexedRow) =>
				`<span class="table-cell table-cell-first-column database-title-cell">` +
				(showsIcons ? svgIcon(appScreenIcons.note, 'database-row-icon') : '') +
				databaseRowTitleMarkup(indexedRow) +
				svgIcon(appScreenIcons.openExternal, 'database-open') +
				`</span><span class="table-cell">${statusChipMarkup(indexedRow)}</span>` +
				`<span class="table-gutter database-gutter">${svgIcon(appScreenIcons.more, 'database-row-more')}</span>`
		)
		.join('');
	return `<div class="database-table">${headerCells}${rowCells}</div>${newRowButtonMarkup()}`;
}

function databaseCardMarkup(indexedRow: IndexedDatabaseRow, showsIcons: boolean): string {
	return (
		`<div class="database-card"><span class="database-card-cover"></span><span class="database-card-body">` +
		`<span class="database-card-title">${showsIcons ? svgIcon(appScreenIcons.note, 'database-row-icon') : ''}${databaseRowTitleMarkup(indexedRow)}</span>` +
		`<span>${statusChipMarkup(indexedRow)}</span></span></div>`
	);
}

function databaseBoardMarkup(rows: IndexedDatabaseRow[], showsIcons: boolean): string {
	const columns = databaseStatuses.map((status) => {
		const statusRows = rows.filter(({ row }) => row.status === status);
		return (
			`<div class="board-column board-column-${tagColorByStatus[status]}">` +
			`<div class="board-column-header"><span class="tag-chip board-chip tag-chip-${tagColorByStatus[status]}">${status}</span>` +
			`<span class="board-count">${statusRows.length}</span></div>` +
			statusRows.map((indexedRow) => databaseCardMarkup(indexedRow, showsIcons)).join('') +
			newRowButtonMarkup(status) +
			`</div>`
		);
	});
	return `<div class="database-board">${columns.join('')}</div>`;
}

function databaseGalleryMarkup(rows: IndexedDatabaseRow[], showsIcons: boolean): string {
	const cards = rows.map((indexedRow) => databaseCardMarkup(indexedRow, showsIcons)).join('');
	return `<div class="database-gallery">${cards}</div>${newRowButtonMarkup()}`;
}

function startDatabasePreviews(root: ParentNode) {
	root.querySelectorAll<HTMLElement>('[data-database]').forEach((database) => {
		const body = database.querySelector<HTMLElement>('[data-database-body]');
		const searchField = database.querySelector<HTMLInputElement>('[data-database-search]');
		if (!body || !searchField) return;

		const state = {
			view: 'table' as DatabaseView,
			isSorted: false,
			hidesDone: false,
			showsIcons: true,
			searchText: '',
			rows: JSON.parse(database.dataset.rows ?? '[]') as DatabaseRow[]
		};

		function shownRows(): IndexedDatabaseRow[] {
			const searchText = state.searchText.trim().toLowerCase();
			const rows = state.rows
				.map((row, index) => ({ row, index }))
				.filter(({ row }) => !state.hidesDone || row.status !== 'Done')
				.filter(({ row }) => row.title.toLowerCase().includes(searchText));
			return state.isSorted ? rows.sort((first, second) => first.row.title.localeCompare(second.row.title)) : rows;
		}

		function showToolbarState() {
			database.querySelectorAll<HTMLButtonElement>('[data-database-view]').forEach((tab) => {
				const isActive = tab.dataset.databaseView === state.view;
				tab.classList.toggle('database-tab-active', isActive);
				tab.setAttribute('aria-pressed', String(isActive));
			});
			const activeTools: Record<DatabaseTool, boolean> = {
				search: state.searchText.trim() !== '',
				sort: state.isSorted,
				filter: state.hidesDone,
				settings: false
			};
			database.querySelectorAll<HTMLButtonElement>('[data-database-tool]').forEach((tool) => {
				const isActive = activeTools[tool.dataset.databaseTool as DatabaseTool];
				tool.classList.toggle('database-tool-active', isActive);
			});
		}

		function showDatabase() {
			const rows = shownRows();
			const markupByView: Record<DatabaseView, string> = {
				table: databaseTableMarkup(rows, state.showsIcons),
				board: databaseBoardMarkup(rows, state.showsIcons),
				gallery: databaseGalleryMarkup(rows, state.showsIcons)
			};
			body.innerHTML = markupByView[state.view];
			showToolbarState();
		}

		function useTool(tool: DatabaseTool) {
			if (tool === 'search') {
				searchField.hidden = !searchField.hidden;
				searchField.value = '';
				state.searchText = '';
				if (!searchField.hidden) searchField.focus();
			}
			if (tool === 'sort') state.isSorted = !state.isSorted;
			if (tool === 'filter') state.hidesDone = !state.hidesDone;
			if (tool === 'settings') state.showsIcons = !state.showsIcons;
			showDatabase();
		}

		database.addEventListener('click', (click) => {
			const target = click.target as HTMLElement;
			const viewTab = target.closest<HTMLButtonElement>('[data-database-view]');
			const tool = target.closest<HTMLButtonElement>('[data-database-tool]');
			const newRowButton = target.closest<HTMLButtonElement>('[data-database-new]');
			const statusChip = target.closest<HTMLButtonElement>('[data-row-status]');
			if (viewTab) {
				state.view = viewTab.dataset.databaseView as DatabaseView;
				showDatabase();
			} else if (tool) {
				useTool(tool.dataset.databaseTool as DatabaseTool);
			} else if (newRowButton) {
				state.rows.push({ title: 'Untitled', status: (newRowButton.dataset.status as DatabaseStatus) ?? 'To do' });
				showDatabase();
			} else if (statusChip) {
				const row = state.rows[Number(statusChip.dataset.rowStatus)];
				row.status = databaseStatuses[(databaseStatuses.indexOf(row.status) + 1) % databaseStatuses.length];
				showDatabase();
			}
		});

		database.addEventListener('input', (input) => {
			const target = input.target as HTMLElement;
			if (target === searchField) {
				state.searchText = searchField.value;
				showDatabase();
				return;
			}
			const rowIndex = target.dataset.rowTitle;
			if (rowIndex !== undefined) state.rows[Number(rowIndex)].title = target.textContent ?? '';
		});

		showDatabase();
	});
}

export function startBlockPreviews(root: ParentNode = document) {
	startCopyButtons(root);
	startTodoPreviews(root);
	startWordCountPreviews(root);
	startTogglePreviews(root);
	startTablePreviews(root);
	startCodePreviews(root);
	startCanvasPreviews(root);
	startMediaPreviews(root);
	startVoicePreviews(root);
	startLoginPreviews(root);
	startMoviePreviews(root);
	startDatabasePreviews(root);
}
