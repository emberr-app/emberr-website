## 1.3.5

*December 31, 2026*

**Update every device you sync.** LAN sync works differently again in this version, so devices still on 1.3.4 can't use it with 1.3.5. Update Emberr on every phone and computer you use, and they'll carry on from where they left off. Linux and Windows copies on 1.3.4 find this update by themselves.

### New

- **Reading list.** Type /reading list to keep the books you want to read, are reading or have finished. Search by title, author or ISBN, and each book comes with its cover, page count and rating from Open Library. Open a book for its description, its author and the other books in its series, and give it your own stars. For a single book, type /book.
- **Tabs.** On desktop, every note and screen you open gets its own tab at the top of the window. Middle-click or Ctrl+click a note link to open it in a new tab. Every space remembers its own tabs. Prefer one page at a time? Turn Tabs off in Settings → Plugins.
- **More reminders.** Give an event or to-do up to five reminders, from the moment it starts to days before. In the calendar settings, pick the reminders and duration that new events start with.
- **Done and Snooze.** On Android and Linux, tick off a to-do right from its reminder, or snooze it for 10 minutes. Events can be snoozed too.
- **Smart Math.** Type a calculation like 20 + 15 and the answer shows up beside it. Press Tab or click the answer to keep it, or tap it on your phone. It works in text and in simple tables, and you can turn it off in Settings → Plugins.
- **Open Markdown files.** On desktop, open .md and .txt files straight from your computer and edit them without importing them. Markdown shows as a preview while you type, changes save to the file itself, and you can export it as a PDF.

### Improved

- Upload is now in the new note menu, so turning .md, .txt and .canvas files into notes is easier to reach. It can bring along the attachments and notes they link to.
- The event and to-do sheet has a new layout, with large start and end times you can tap.
- Delete sits next to Cut in the menu for selected blocks, so you don't have to scroll to it.
- Android: the canvas toolbar is slimmer.
- Windows: the window buttons sit in the same row as your tabs, and Emberr starts faster after its first run.
- What's New has a new look, with one page for each big feature.

### Fixed

- Editing the same paragraph on two devices no longer repeats text after a sync.
- A note's title no longer changes back while you type it when a sync comes in.
- Plenty of small fixes.

## 1.3.4

*December 23, 2026*

### Fixed

- Android: Emberr no longer closes during or soon after a backup.
- Android: a backup that can't finish no longer leaves an empty or half-written file in your backup folder.

## 1.3.3

*December 21, 2026*

**Update every device you sync.** Sync works differently again in this version, so devices still on 1.3.2 can't sync with 1.3.3. Update Emberr on every phone and computer you use, and they'll carry on from where they left off. Linux and Windows copies on 1.3.2 find this update by themselves.

### New

- **More database views.** Add a List, Calendar or Timeline view next to a database's view tabs. Drag rows to a new place, date or group, and they glide into place. Timeline zooms out to Quarter and Year and keeps bar titles in view while you scroll. You can select rows in every list view, and one row menu opens with a right-click on desktop or a hold on your phone.
- **Move and duplicate notes.** Duplicate makes a copy of a note or canvas right next to it. Move to puts a note in a folder, inside another note as a page, or into a database as a row, with Suggested places at the top. Moving to another space makes a copy after asking first.
- **Callout boxes.** Type /callout and pick Callout box for a box that holds any blocks: text, lists, to-dos, images and more. Give it an icon and a background color.
- **Subtasks.** Indent a to-do under another to-do to make it a subtask. Subtasks show under their parent in the Tasks overview, with a count like 2/5. Ticking a parent with open subtasks asks whether to tick them all or only that one.
- **Events and to-dos.** Events live in the calendar. To-dos live in your notes and daily pages, with a checkbox. Turn a to-do into an event with Convert to Event, and give a to-do a Repeat.
- **To-do priorities.** Pick high, medium or low from the flag below a to-do. Priorities show as colored marks, group the Tasks overview, and appear in the calendar and widgets.
- **Inbox.** Reminders and sync status in one place. Open it from the inbox button at the top of the sidebar on desktop, or at the top of Daily or Home on your phone. Read marks and birthday reminder settings sync to your other devices.
- **Plugins.** Settings → Plugins holds extra features you can turn on when you want them, and each switch syncs. In-Progress To-dos: right-click a to-do's checkbox on desktop, or hold it on your phone, to mark it in progress. Width per Note: on desktop, each note keeps its own width on that computer.

### Improved

- Android: Emberr opens faster, with the logo zooming in. The bottom bar highlight slides between tabs, and you can drag it between Daily and Home.
- Desktop: menus save as you type, without Save and Cancel, and Settings opens in a full-window panel.
- Folder trees open and close smoothly, and deep folders take less room.
- Desktop: resize a database table column from the right edge of any cell in it.
- The daily page moves to the new day at midnight, and shows only the to-dos added on daily pages.
- Links and mentions to notes in the trash turn gray and are struck through.
- Selecting, indenting and moving blocks keeps a callout's contents together.
- Color pickers stay open while you try colors.

### Fixed

- Screens no longer flash when they open.
- Clicking a button or card in the sidebar no longer makes its row drift while you scroll.
- Linux: a two-finger sideways swipe no longer leaves Settings by accident.
- Plenty of small fixes.

## 1.3.2

*December 12, 2026*

**Update every device you sync.** Sync works differently again in this version, so devices still on 1.3.1 can't sync with 1.3.2. Update Emberr on every phone and computer you use, and they'll carry on from where they left off. Linux and Windows copies on 1.3.1 find this update by themselves.

### New

- **Move blocks anywhere.** On desktop, drag the handle beside a block, or press Ctrl+Shift+Up or Down to move it one step. Click + beside the handle to add a block, or the handle itself for the block menu. On Android, hold a block until it lifts, then drag it. Select several blocks first to move them together. A dropped block takes the indent of the block below it, and moves sync to your other devices.
- **Columns.** On desktop, type /columns to put blocks side by side in two, three or four columns. Drag a block beside another to start a new column, and drag the line between columns to resize them. On your phone, columns show one under another.
- **Your own colors.** Every color row now ends with a custom color: pick any color from the grid or type a hex code. It works for text, highlights, block backgrounds, table cells, database cell styles, tags, canvas items and calendar categories, and it stays when you export to Markdown and import again.
- **Pin notes to notifications.** On Android, choose Pin Notification in a note's menu to keep it in your notifications, and tap it to open the note. It stays after you swipe it away or restart your phone, follows renames, and goes away when the note moves to the trash.

### Improved

- Settings are grouped into sections, each with its own page, and search finds any setting. Choose LAN Sync or Self-Host under Sync With. On desktop, a sidebar keeps every section one click away. Light, Dark and System now sit right on the Appearance page.
- Canvas: a new Move tool pans around without drawing, and you can select lines and text to move and restyle them. On desktop, Shapes stays on, so you can draw several shapes in a row. On Android, one tool button opens a labeled list of tools, controls fade while you draw, and Hide controls in the canvas menu clears the screen.
- Android: short option lists like note options, sorting and spaces open right where you tapped. Hold a button, slide to an option and let go to pick it, with a small tap as you slide.
- LAN sync finds your computer more reliably, shows clearer messages and the last sync time, and the Sync button can stop a running sync.
- Notes show their content as soon as they open, and moving a note to the trash closes it right away.
- Pasted and imported links stay as text instead of becoming bookmark blocks.
- All text follows the font and text size you chose.
- The search bars on Calendar, People and Settings shrink as you scroll.

### Fixed

- Moving a note to another folder now syncs.
- The Tasks overview shows only this space's tasks, and items inside templates no longer show in the overviews.
- Long presses vibrate on more phones.
- Plenty of small fixes.

## 1.3.1

*December 2, 2026*

**Update every device you sync.** Sync works differently in this version, so devices still on 1.3.0 can't sync with 1.3.1. Update Emberr on every phone and computer you use. Linux and Windows copies on 1.3.0 won't find this update by themselves, so get it from the [download page](/download) this once. From 1.3.1 on, update checks go through emberr.app.

### New

- **No more lost edits.** If you changed the same note on two devices before they synced, Emberr used to keep only the newer one. Now LAN sync and self-hosted sync keep both, right down to single cells in a table, and your database filters and sorts too. The newer edit only wins when both devices changed the exact same words.
- **Colors.** Make words stand out or give a whole block a background. Select some text and choose Color, pick Color from a block's menu, or type /color.
- **Paste keeps its formatting.** Bold, links, headings, lists, checklists, code and simple tables come through when you paste from a web page, Google Docs or Word, and copying out of Emberr keeps the formatting too. On desktop, Ctrl+Shift+V pastes plain text. On Android, long-press and tap Paste to keep the formatting; pasting from your keyboard's clipboard stays plain.
- **Paste images.** Desktop: copy an image from anywhere and press Ctrl+V in a note, or paste several onto a canvas at once, and Ctrl+C copies an image you're viewing full screen. Android: long-press in a note and tap Paste image. Screenshots, GIFs and stickers from your keyboard work too.
- **Note icons and covers.** Pick from about 400 icons, outline or filled, or upload your own picture. It syncs like everything else. Covers come in 8 solid colors and 8 gradients, and you can still use a link or your own image.
- **Dates in templates.** Put {date}, {time} or {weekday} in a template's title or text, and they get filled in when you make a note or a database row from it. Current Date, Current Time and Current Weekday in the slash menu add them for you.
- **Calendar import.** Coming from Google Calendar, Outlook or Apple Calendar? In Settings → Data & Storage → Import → Calendar (.ics), choose an .ics file or Google's .zip export, or paste a calendar link. Import the same calendar again later and it updates what's already there instead of making copies.
- **Markdown vault export.** Settings → Data & Storage → Export → Markdown Vault gives you a .zip of Markdown files with all their attachments, ready for Obsidian or any other Markdown app. Canvases come out as Obsidian .canvas files.
- **Two smaller headings.** Type /heading and pick Heading 3 or Heading 4, or start a line with ### or #### and a space.

### Improved

- Code blocks get proper colors in around 25 languages. Pick the language from the menu at the top, or paste code into an empty block and Emberr works it out. Code blocks also have a copy button, and ⋮ → Code options has Line numbers and Wrap lines.
- Canvas: draw a loop with the new Lasso to grab several things at once, then move them, duplicate them or delete them. You can zoom out to 5%, Go to boxes fits your whole mind map, and you can recolor an arrow or make it dashed.
- Canvas on Android: tap with two fingers to undo and three to redo, and share photos from your gallery right into a canvas.
- Canvas on desktop: cards grow as you type, dragging near the edge scrolls the board, and you can add several photos at once.
- Calendar: events can have a location. Search for a place or paste a map link, and open the map from the event later. Monthly repeats can fall on days like the second Tuesday, under Repeat → Custom…. You can pick several events and delete them together, and a new setting marks every past event as done.
- Desktop: Ctrl+B, Ctrl+I and Ctrl+U do bold, italic and underline, Ctrl+Shift+S strikes text through and Ctrl+Shift+H highlights it. Each shortcut is written next to its option in the menus.
- Android: the share sheet has a Save to Today's Daily Note option and a Space switcher, and shared text stays text instead of turning into a broken link.
- Reorder tags by dragging the handle in the tag picker.
- Don't want addresses and phone numbers turning into links? Switch off Settings → Editor → Automatic Links.
- Copy the login URL on a credentials card by tapping it, or with Copy URL in its ⋯ menu.
- Desktop: scrolling matches your system's mouse wheel speed.
- Update checks go through emberr.app now.

### Fixed

- Things like "done.so" don't get mistaken for links anymore.
- Self-host sync works with WebDAV servers that wrongly said the address had moved, and shows you the new one when it really has.
- Deleting a note while it's open doesn't bring it back anymore.
- Tapping outside a full-screen image closes it.
- Desktop: moving a note to the trash closes its pane.
- Linux: the window shows up again on KDE, COSMIC and NVIDIA drivers.
- Plenty of small fixes.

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
