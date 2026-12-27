# Changelog

What changes for people who use Deskline. Versions follow [Semantic Versioning](https://semver.org): major when something you rely on works differently, minor for something new, patch for fixes.

## [Unreleased]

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
