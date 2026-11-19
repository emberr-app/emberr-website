# What's New

On Linux and Windows, Emberr updates itself from inside the app. On Android, get the newest version through Obtainium, Google Play testing or the latest APK in the [download section](/#download).

## 1.3.0

*November 12, 2026*

### New

- **Languages.** Emberr is now available in 18 languages, including Español, Deutsch, Français, Português, 日本語, 한국어, 中文 and हिन्दी. It follows your device's language, or you can pick one in Settings → Appearance → Language. It switches right away, with no restart. On Android 13 and newer you can also set it in your phone's app settings.
- **Themes.** Pick from 13 color themes in Settings → Appearance → Theme, such as Nord, Catppuccin, Tokyo Night, Gruvbox, Rosé Pine and High Contrast. Each theme has a strength setting, and you can choose whether text and icons follow it too. On Android there is also a Wallpaper theme that takes its colors from your wallpaper, and your home screen widgets follow the theme.
- **Paper texture.** Give the app a soft grain, like real paper. Set how strong it is and choose where it shows: the whole app, notes, canvas or Daily Notes.
- **Interface scale.** Make everything bigger or smaller, from 80% to 200%, in Settings → Appearance. On desktop you can also use Ctrl +, Ctrl − and Ctrl 0.
- **New widgets.** Android: three new widgets, Note card, Jot it down and Quote of the day. Every other widget has a cleaner new look too.
- A new Settings row lets you report an issue or suggest a feature on GitHub, and links to X, GitHub and Reddit now sit at the bottom of Settings.

### Improved

- The slash menu now opens right after any character, not only after a space. If you type past a match, delete back and the menu comes back.
- Add the current time or date to a note's title. On desktop, type / in the title. On Android, use the keyboard toolbar.
- Search now ignores accents, and you can search emojis by their names in your language.
- Dates, month names and day names now follow your language.
- Sliders across the app have a new design.
- Android: widgets show the note you picked right away, and tell you when that note has been deleted. On Android 15 and newer, the widget picker shows previews.
- Android: the network choice for sync is now in Settings → Sync & Backup.
- Android: Emberr no longer shows its own update checker when you installed it from Google Play.
- Windows: faster startup.

### Fixed

- Windows: updates now install properly, and Emberr opens again after restarting. If an update can't install, Emberr tells you and opens the download page.
- Linux: Emberr now opens again after a restart instead of just closing.
- Android: widget buttons keep working after the widget updates.
- The watchlist block no longer disappears when you scroll back up to it, and dragging notes and favorites on Home keeps working while the list scrolls.
- Plenty of small fixes.

## 1.2.4

*November 6, 2026*

### New

- **Credentials block.** Save logins right in your notes: type / and pick Advanced Blocks → Credentials. It comes with a password generator, and you can copy any field with a tap. Passwords and notes stay encrypted and never show up in search, AI chat, widgets or exports. On Android, you confirm with your fingerprint or PIN before they are shown.
- **People.** Add someone once and use them everywhere. Assign them in databases with the new Person property, add them to events, and mention them in notes with @. Each person has their own page with their details, events and notes. Find it under ⋯ → People on Home.
- **Birthdays.** People's birthdays show on the calendar in a Birthdays category, in search and in the calendar widgets, and Emberr can remind you on the day at a time you choose.
- **Import contacts.** Add people from your phone's contacts on Android, or import a .vcf file with the + button on the People screen. Exact copies are skipped.
- **App Lock.** Android: lock Emberr with your fingerprint, face or screen lock. Turn it on in Settings → Security, along with Auto-Lock and Screen Security.
- **Note width.** Desktop: change how wide notes are from a note's ⋯ → Note Width.

### Improved

- Events that go past midnight now show on both days, and you can drag and resize them on either day.
- Repeating events and tasks now show up in widgets and on the Tasks screen.
- Unfinished daily items now stay on their day and don't move to the next one.
- Tap anywhere on an empty page to start typing. Empty notes and days now show "Type / for commands".
- Don't want the daily quote? Turn it off in Settings → Appearance.
- A new emoji picker, cleaner settings, and floating search bars in many Android sheets.
- Desktop: press Escape to stop typing in the editor.
- The Android pairing scanner now opens in a camera sheet, and the desktop pairing dialog closes instantly.
- Movie search shows a clear message sooner when you are offline.
- Android: themed launcher icons now show the Emberr ghost instead of a blank box.
- Desktop: faster startup.

### Fixed

- Voice blocks no longer save an empty recording when microphone access is denied. They now tell you permission is missing.
- Android: date-based widgets now update after midnight and when the time or time zone changes.
- Notes with blocks from a newer app version keep those blocks instead of dropping them.
- Desktop: notifications now show correctly when the title or text starts with a dash.
- Linux: the AppImage no longer has trouble starting because of a stale startup cache.
- Plenty of small fixes.

## 1.2.3

*October 30, 2026*

### New

- **Movies and shows.** New Movie and Watchlist blocks let you search movies and shows from TMDB and keep track of what you want to watch. Details include the trailer, cast, seasons, reviews and where to watch, and you can open actor pages with their best-known roles.
- Watchlists come in list, board and gallery views, and you can make as many views as you like, each with its own sort and filters.
- Watch status and rating are shared across notes in the same space.
- Insert the current time or date from the slash menu. On Android there are also time and date buttons on the keyboard toolbar.
- Notes with attachments now export as a zip with the Markdown file and an attachments folder.
- A new Third-Party Services screen under About credits TMDB and JustWatch.

### Improved

- Self-hosted sync setup is faster and shows live progress.
- You can see the self-hosted sync recovery passphrase again on connected devices, protected by your device lock.
- The self-hosted server address now has its own box with a copy button.
- Self-hosted syncs are faster because unchanged files are skipped, and you can see how many notes are waiting to sync.
- Android: self-hosted sync runs every 30 minutes in the background, even when the app is closed.
- Desktop: Emberr no longer syncs every time a screen opens, and small images look smoother and sharper.
- Android: the back button now clears selected database rows before leaving the note.

### Fixed

- Light mode fixes in the self-hosted sync dialogs, including field colors and button alignment.

## 1.2.2

*October 24, 2026*

### New

- Drag calendar events to a new time or day, and drag their edges to change when they start or end. Repeating events can be moved too, either one time or the whole series.
- All-day and multi-day events, shown in a strip above the timeline.
- One daily note and one calendar now cover all your spaces. Each space has its own calendar toggle, and there is one tasks Inbox for your whole account.
- Show or hide calendar categories.
- Animated GIFs now play in notes and covers. You can also add a cover from a web link and move a cover into position.
- Backups can now include your daily notes and calendar, or leave them out. Restoring adds them as new copies.
- New Blur and Color styles for the top bar.
- You can open What's New again from Settings.
- Desktop: a calendar side panel with a mini month and category and space toggles.
- Desktop: drag a box from empty space to select blocks, swipe between calendar dates with two fingers, and drop files onto the import boxes.

### Improved

- The add, edit and view event sheets have a new compact design. Events on the timeline show their start and end times, and checked events are greyed out.
- Backspace, Enter and the arrow keys now work in the editor the way you'd expect from a normal text editor.
- Daily notes now show up in search, the media screens and the trash, and they sync between devices.
- Desktop: the top bar fades in as you scroll, and every screen header has a sidebar button. Right-click the title bar to open the window menu.

### Fixed

- Sub-notes stay in the same space as their parent note.
- You can no longer make two categories with the same name.
- A database now moves along with the note it belongs to.
- Tasks from notes with the same title now appear under separate headings that show the space name.
- Markdown files exported from Joplin no longer bring stray location fields along when you import them.

## 1.2.1

*October 18, 2026*

### New

- Select, copy and paste text across several blocks, with formatting kept.
- Markdown you type or paste turns into blocks and formatting.
- Search your calendar events, and see them in the main search too.
- Choose your first day of the week and a 12-hour, 24-hour or system time format. Calendar categories now have their own settings.
- Rename, favorite and delete notes right from search results.
- A System font option.
- Tooltips on icon buttons: they appear on hover on desktop and on long press on Android.
- Desktop: split view, with up to four screens side by side.
- Desktop: zoom full-screen images with Ctrl and scroll, and switch calendar views from a new switcher.
- Android: customize the keyboard toolbar. Add, remove and drag buttons to reorder them, including every block type. Indent buttons have been added too.

### Improved

- The cursor lands exactly where you tap in text, tables and databases.
- Database blocks scroll smoothly, and each device remembers which database view was open.
- Pasted blocks keep their images, and copying a collapsed toggle brings its hidden blocks along.
- Deleting blocks is easier. Backspace and Delete work on any block, tables and databases have a trash icon, and a message confirms the deletion.
- New menus for creating notes. On desktop the menu offers Note, Canvas and Templates, and menus open submenus when you hover. On Android the menu opens right next to its button.
- Desktop: Ctrl+Z and Ctrl+Y work even when no cursor is active, and the sidebar stays collapsed after a restart.
- Linux: Emberr follows display scale changes without a restart.

### Fixed

- Images no longer stretch when a note opens, and tapping a table cell no longer makes the page jump.
- Blocks added in the middle of a note now keep their place after a self-hosted sync.
- Fixed a crash in search with pinned items.
- Desktop: right-click now works on text selected across blocks.

## 1.2.0

*October 13, 2026*

### New

- Import your notes from Markdown files or an Obsidian vault, including Obsidian canvases.
- A new callout block for tips and warnings.
- Write text on canvas arrows.
- Paste an image link to add a picture from the web.
- Back up only the spaces you pick, and restore them as new spaces.
- Use the same properties across all your databases.
- See how far your self-hosted sync has got, and cancel it at any time.
- A short What's New note now shows once after each update.

### Improved

- Emberr opens faster and uses less memory.
- New rows in a filtered database fit the filter automatically, and column widths stay the way you set them on each device.
- The Images and Bookmarks screens look tidier, and Images now includes pictures added from web links.
- Android: voice notes take up less space.
- Linux: sideways scrolling with a trackpad is smoother.

### Fixed

- Self-hosted sync no longer restarts on its own or brings back deleted notes.
- Notes in the trash no longer show up in overviews, the calendar or widgets.
- Database changes are no longer lost while saving.
- Renaming a note now updates its title everywhere.
- Desktop: voice recordings are no longer silent, and scrolling over tables works again.

## 1.1.1

*October 9, 2026*

### Fixed

- Linux: passwords and keys are saved in your system keyring again. Any that were saved to a plain file are moved into the keyring when the app starts.
- Restoring a note from the trash, or deleting it for good, works again.
- Desktop: clicking or right-clicking a note in the trash opens a menu with Restore Note and Delete Permanently.
- The outline around tables and database tables now matches their grid lines, and the lines are a little thicker.

## 1.1.0

*October 9, 2026*

The first public release of Emberr: a private, offline-first app for notes, tasks, a calendar and reminders, on Android, Linux and Windows. It needs no account, and your data stays on your device unless you choose to sync it.

- **Block editor.** Text, headings, quotes, checklists, bulleted and numbered lists, toggles, code, tables, bookmarks, linked notes, dividers and text highlights. Type / for any block and @ to link another note. Add images, documents and voice notes to any note, or start from a template.
- **Databases.** Table, board and gallery views, with filters, sorting, search, formulas, calculations, number formats, date ranges, color rules, cell styles and row templates. Lock a database, or link to one from another note.
- **Canvas.** A whiteboard for boxes, shapes, arrows, groups, free text, images and freehand drawing, with zoom and undo. Make one as its own note or add it as a block inside a note.
- **Properties.** Property blocks with saved tags, custom properties and a Properties screen to manage them.
- **Daily notes.** Every day gets its own page. A timeline lets you look back at past days, and an empty page shows a quote of the day.
- **Calendar.** Reminders and repeating events, where you can edit or delete one occurrence or the whole series.
- **Tasks by voice.** Speech is turned into text on your device, and you can edit the tasks before saving them.
- **Organize.** Spaces, folders, sub-folders, sub-notes, favorites, templates, undo and redo, and search across all your notes.
- **Sync on your terms.** Sync your phone and computer over your own network, encrypted and signed, or use your own WebDAV server with everything encrypted on your device before upload. Large media uploads in pieces that can resume. Android: choose whether sync runs on Wi-Fi, mobile data or both.
- **AI only if you want it.** AI is off until you turn it on. Then you can chat with your notes using a model on your device or your own API key, and you can remove all downloaded AI data at any time.
- **Backups and export.** Automatic and manual backups, plus PDF and Markdown export. Android: share images, documents and links into Emberr.
- **Make it yours.** Light, dark and system themes, font sizes from extra small to extra large, and layout settings to turn Daily Notes off, open Home first or hide the mic button. Choose which overview cards show on Home.
- **Widgets.** Android: home screen widgets for a single note, recent notes, tasks, today's tasks, the calendar, an agenda and upcoming events.
- **Desktop.** A sidebar, a custom window frame, smooth scrolling, keyboard shortcuts and in-app updates on Linux and Windows.
