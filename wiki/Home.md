# aeroOS Wiki

Welcome to the aeroOS documentation. aeroOS is a browser-based desktop environment inspired by classic Aqua-era interfaces. It runs inside a modern web browser; it is not a bootable operating system.

## Getting started

1. Open the [aeroOS GitHub Pages site](https://gdslash.github.io/AeroOS-Home/).
2. Explore the desktop icons, menu bar, Dock, Launchpad, Spotlight, and Finder.

For local development:

```bash
git clone https://github.com/GDSlash/AeroOS-Home.git
cd AeroOS-Home
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Wiki pages

- [Architecture](Architecture)
- [Finder and file storage](Finder-and-File-Storage)
- [Applications and windows](Applications-and-Windows)
- [Desktop, Dock, and Launchpad](Desktop-Dock-and-Launchpad)
- [Spotlight and Notification Center](Spotlight-and-Notification-Center)
- [Development and troubleshooting](Development-and-Troubleshooting)

## Important limitations

Finder stores uploaded copies in browser-local IndexedDB; it does not browse the computer's actual filesystem. The demo login is not secure authentication. External iframe apps may be blocked by their host websites.
