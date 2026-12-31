# Changelog

What changes for people who use Deskline. Versions follow [Semantic Versioning](https://semver.org): major when something you rely on works differently, minor for something new, patch for fixes.

## [Unreleased]

## [0.9.1] - 2026-12-31

### Added

- Optional Pocket shelf above the dock stages local file references, links and text by explicit drag. Pin items for the session or drag them into compatible apps, without moving source files.
- Set, change or remove global shortcuts in Settings. Deskline leaves them unassigned until you choose; duplicate or unavailable combinations are rejected.

- Switch between Work, Personal and Gaming from the bar menu or Settings. Each remembers its own bar, dock, appearance and pins; the layout you have now stays in Personal, while tasks and other personal settings are shared.
- Choose which apps can call for attention in the dock, set quiet hours (including overnight), or keep Gaming quiet. Fullscreen apps are never interrupted. Badges and progress remain available; right-click an app to choose whether it can reveal a hidden dock.

- Customize volume, battery and notification indicators: show their icon and percentage or count independently in Settings.

- Edit, add, remove and reorder saved dashboard links directly from its new Edit links action.

### Changed

- The task composer sits above the list for quicker keyboard-first entry. Battery status colors apply to the glyph alone, with readable neutral percentage text.

- Dock notifications reuse calculated badge and attention information during animations instead of scanning the same records on every frame.

### Fixed

- Deskline no longer overrides Windows-key combinations or intercepts ordinary letters after a missed key release. The lone Win-key replacement is now opt-in.
- An app pinned from Start, such as GitHub Copilot, could show twice on the dock. Its glow then stayed after opening the app, and kept an auto-hiding dock out. Clicking an icon now always puts its glow out.

## [0.9.0] - 2026-12-28

### Added

- Click the music in the island, the dashboard or the Sound panel to go to where it plays: the player, an installed web app such as YouTube Music, or the browser with the tab that plays. A player without a window is opened again.

### Changed

- An auto-hiding dock stays out when an app calls for attention. Looking at that app puts its light out; the dock hides again when no other app is calling and the pointer has left.
- The dashboard to-do list stays the same height as tasks are added. Scroll through every task, edit or delete a row, and use its checkbox to strike through or reopen it. Collapse or expand the list, and Deskline remembers that choice. Keyboard navigation and a visible Add or Save button make entry easier; a failed save keeps your draft for retry.
- Dashboard bookmarks show recognisable icons beside their names, without fetching anything from the web.
- Volume, brightness and keyboard light have clearer sliders with visible handles and direct feedback when dragged. The battery panel uses the same controls.
- The dashboard shows your profile more clearly and gives processor, memory and disk usage separate circular readings, rather than looking like more sliders.

### Fixed

- The bar shows the name of the app in front, not the document, chat or page it has open.
- Deskline stays first in the taskbar order when Explorer moves its own hidden taskbar forward, so fewer tray and dock signals are missed.
- The native taskbar stays hidden when the replacement dock is auto-hidden and the bar moves between the top and bottom of the screen.
- To-do items no longer stop being accepted after 50 tasks. Deskline flushes its memory before replacing the file and does not overwrite a memory file it could not read, keeping existing tasks and calendar notes safe.

## [0.8.0] - 2026-12-28

### Added

- The island: the clock in the middle of the bar is alive now. It shows the cover of the song that is playing and a running focus timer, and grows to tell you about the volume, a new song, charging, notifications and the end of a timer. Dots say that an app is using the microphone (orange) or the camera (green), and it tells you which one. Every part opens what it shows: the cover the music controls, the date the calendar, a countdown its timer. In the open island, the cover brings the player to the front. Scroll on it for the volume. The song has moved there from the right side of the bar. With an auto-hiding bar it comes out by itself and goes back. You can switch it off under Bar in Settings, or in the bar's right-click menu.
- The dock shows what your apps are doing. An app that wants your attention glows like a pane of glass, and a hidden dock comes out for a moment to show it. The line under an app fills while it works, a light runs along it when nobody knows how long it takes, and it turns orange if something failed. Badges such as the one of Teams are on the icon, and a number counts the notifications of apps without one. You can switch it off under Dock in Settings.
- Right-click an app on the dock for the files it opened last.
- A slider for the keyboard light, in the battery panel and on the dashboard. It settles on the steps that the keyboard has, and Auto lets the laptop choose. For now on Lenovo laptops with a light that has several steps; it does not appear on others.
- The dock can be set up apart from the bar: its own look, light or dark colours, shape and translucency. It keeps the look you have now until you change it, under Dock in Settings or in the right-click menu.
- An icon on the bar opens the Microsoft Store. The Store can also be pinned to the dock from Settings. Each has its own switch.

### Changed

- For a browser, the bar shows its name instead of the title of the open tab. A website installed as an app shows its own name.

### Fixed

- Tray icons that change often, such as those that show a state, are up to date. Deskline missed nearly half of their changes.
- Start and an auto-hiding dock stay open while you use the menu of an app that you right-clicked there.

## [0.7.0] - 2026-12-28

### Added

- While the bar is hidden, a small dot in its corner shows the battery: green when charged, amber at half and red when low. A ring around it means it is charging, and a low battery makes it bigger. Clicks go through it. You can switch it off under Bar in Settings, or in the bar's right-click menu.

### Changed

- The icons on the bar all look the same size.
- With a low battery, only the icon on the bar is orange. The percentage keeps the colour of the other text.

### Fixed

- A click on an empty part of the bar or on the dock closes an open panel or Start too, not only a click on another window.
- When Windows brings its own taskbar back, Deskline hides it again at once. Before, it could stay for up to a minute.
- Deskline could crash while starting, when several programs announced their tray icons at once.
- Quitting or turning off Deskline from its menu could hang for some seconds, crash, and start it again.

## [0.6.0] - 2026-12-27

### Added

- Show the desktop from the bottom right corner of the screen. Rest the pointer there and the desktop shows through, with an outline where each window is. Click to minimise everything, and again to bring it back. You can switch it off under Dock in Settings, and it is in the right-click menus too.

### Changed

- Everything moves smoothly now, in step with your screen: panels and Start come out of the bar and dock and go back there, highlights fade, switches and sliders glide, apps on the dock make room for each other, and a new look blends in.
- New right-click menus with icons and colours of the looks. They open beside the bar or dock instead of behind it, close when you click anywhere else, work with the keyboard, and stay open while you try out settings.
- Settings keeps names and controls close together in a wide window.
- Changing the look, icon size or what the dock shows no longer rebuilds the bar and dock.

### Fixed

- Panels, Start and menus close when you click elsewhere, also when Windows had not given them the keyboard.
- A window that changed its title could close an open panel.

## [0.5.1] - 2026-12-27

### Fixed

- With **Hide until needed** on for the dock, Windows could show the message "A toolbar is already hidden on this side of your screen" again and again, until the PC stopped responding. Deskline no longer causes that message, and never repeats a request that Windows refused.

## [0.5.0] - 2026-12-27

### Added

- Deskline keeps itself up to date. Once a day it asks GitHub for a newer version, downloads it, and installs it while you are away from the PC, never during a fullscreen app or over a metered connection. The clock says so afterwards, and a click shows what is new.
- Choose Automatic, Tell me or Off under Updates in Settings, or while installing. **Update now** there and in the bar's menu installs at once.

### Security

- Every release is signed with a key of our own. Deskline installs nothing by itself unless the signature is right.

## [0.4.0] - 2026-12-27

### Added

- The setup asks you to tick that you accept the terms and conditions, and only then goes on. You can read them with the arrow keys, or open them in your browser.
- The terms and conditions have [a page of their own](https://hk-9.github.io/deskline-releases/terms/), which you can print or save.
- Pick light or dark while installing, not only the look.

### Changed

- A new setup in five steps: welcome, terms, look, options and install. It says where Deskline goes and how much space it needs, shows real progress, and a picture beside the steps wears the look you pick.
- The setup says so when you are about to install the same version again or go back to an older one.

### Fixed

- Closing the setup halfway through installing can no longer leave two versions mixed.

## [0.3.0] - 2026-12-27

### Added

- The clock makes room for what just changed: the volume, a new song, the charger, a low battery or a notification. It slides back after a moment, and a click opens the matching panel. You can switch it off under Clock in Settings.

## [0.2.0] - 2026-12-27

### Added

- Tray icons on the bar, with their own menus and double-clicks. A panel lists all of them, and a pin keeps the ones you want in sight.
- A Start button on the dock. Right-click it for system tools. You can switch it off.
- A dock that hides now stays while nothing is in its way: it shows on the desktop and slides away when a window needs the space.
- Win key shortcuts: Win+A for the dashboard, C calendar, S search, X power, B tray icons, V copied text and comma for settings.
- Names when you rest the pointer on a symbol on the bar.
- Notifications on the bar, with a panel to open or clear them. Also with Win+N.
- Lyrics that follow the song, in the Sound panel and on the whole screen. Off until you turn them on in Settings, because title and artist are sent to lrclib.net.
- A wallpaper picker, from the dashboard or with Win+W.
- A look that takes its colours from your wallpaper.
- A colour picker with a loupe, on the dashboard. A click copies the colour.
- Notes for days in the calendar.
- Four effects for icons on the dock: still, lift, wave and grow.
- Dashboard links can be changed in Settings.
- Copied pictures are remembered along with text: the last six.
- The brightness slider also moves monitors on a cable, if they support it.
- A compact Start menu, without the list of all apps.
- A button in Settings that checks for updates.

### Fixed

- A damaged settings file brings back your last working settings instead of the defaults.
- No empty strip is left at the bottom of the screen when another desktop shell had already hidden the taskbar.

## [0.1.0] - 2026-12-27

### Added

- A top bar with the active window's title, clock, music, network, volume, battery and power, full width or floating, solid or translucent.
- A dock that shows every open window as a segment on its line, with live previews, pinned apps and icons from 20 to 64 pixels. It can take the place of the Windows taskbar, which always comes back when Deskline closes.
- A Start menu with pinned, recent and all apps, search over apps, settings, files and the web, and the power actions. Opens with the Win key or Ctrl+Alt+F.
- A dashboard with weather, music, volume, brightness, a to-do list, quick actions and links. Opens from the bar or with Ctrl+Alt+D.
- Panels for sound per app, Wi-Fi and Bluetooth, battery and power mode, calendar and a focus timer.
- Optional history of copied text, kept in memory only.
- Four looks, each light or dark: Slate, Paper, Tide and Contrast.
- A settings window, with one button to go back to standard Windows.
- A setup for one Windows account that needs no administrator rights, and an uninstaller.
