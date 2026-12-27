<img src="deskline.png" width="96" alt="Deskline icon">

# Deskline

A bar, a dock and a Start menu of your own for Windows 10 and 11.

**[Download Deskline](https://hk-9.github.io/deskline-releases/)**, free of charge, or see [every release](https://github.com/HK-9/deskline-releases/releases).

- **Bar:** clock, music, network, volume and battery, each with its own panel. Full width or floating.
- **Dock:** your apps on a line, with one segment for every open window. It can replace the Windows taskbar.
- **Start:** pinned and recent apps, and one search for apps, settings, files and the web.
- **Dashboard:** weather, music, brightness, a to-do list and quick actions in one place.
- **Four looks**, light or dark: Slate, Paper, Tide and Contrast.

## Install

1. Download `Deskline-Setup-x.y.z.exe` from the [latest release](https://github.com/HK-9/deskline-releases/releases/latest).
2. Run it, accept the terms and pick your look. It installs for your Windows account only and needs no administrator rights.

The setup is not signed yet, so Windows may warn you before it runs. To check that your download is the original, compare its SHA-256 with the one in the release notes:

```powershell
Get-FileHash .\Deskline-Setup-x.y.z.exe
```

Deskline keeps itself up to date from version 0.5.0 on: it installs new versions while you are away from the PC, and only ones signed by us. You can have it ask first or never look, under Updates in Settings. To update an older version, run a newer setup. Your settings are kept.

## Go back to standard Windows

Right-click the bar and choose **Turn off and use standard Windows**. To remove Deskline, open Windows Settings, then **Apps**, **Installed apps**, **Deskline**, **Uninstall**.

## Privacy

Deskline has no account, no ads and no tracking. It goes online only for what you ask for: the weather, if you enter a city, sends that city's name to [Open-Meteo](https://open-meteo.com); lyrics, if you turn them on, send the title and artist to [LRCLIB](https://lrclib.net). Web searches from Start open in your browser. Once a day it asks GitHub whether there is a newer version, which you can switch off.

## Terms

Deskline is free but not open source. Reverse engineering and redistribution are not allowed. See the [terms and conditions](https://hk-9.github.io/deskline-releases/terms/). What changed in each version is in the [changelog](CHANGELOG.md).

Found a problem? [Open an issue](https://github.com/HK-9/deskline-releases/issues).
