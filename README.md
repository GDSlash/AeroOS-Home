<div align="center">
  <img src="assets/misc/Logo.png" alt="aeroOS logo" width="112">

  # aeroOS

  **A browser-based desktop inspired by the classic Aqua-era interface.**

  A small web desktop experiment with glossy windows, a Dock, Launchpad, and a collection of app entries — built with HTML, CSS, and JavaScript.

  <p>
    <a href="https://github.com/GDSlash/AeroOS-Home"><img src="https://img.shields.io/badge/status-in%20development-blue" alt="Project status: in development"></a>
    <a href="https://github.com/GDSlash/AeroOS-Home/commits/main"><img src="https://img.shields.io/github/last-commit/GDSlash/AeroOS-Home" alt="Last commit"></a>
    <a href="https://github.com/GDSlash/AeroOS-Home"><img src="https://img.shields.io/github/repo-size/GDSlash/AeroOS-Home" alt="Repository size"></a>
    <img src="https://img.shields.io/badge/platform-web-lightgrey" alt="Platform: web">
  </p>

  [Open the repository](https://github.com/GDSlash/AeroOS-Home) · [Report a bug](https://github.com/GDSlash/AeroOS-Home/issues)
</div>

<a href="https://www.star-history.com/?repos=gdslash%2Faeroos-home&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=gdslash/aeroos-home&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=gdslash/aeroos-home&type=date&legend=top-left" />
   <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=gdslash/aeroos-home&type=date&legend=top-left" />
 </picture>
</a>

---

## About

**aeroOS** is a desktop-style environment that runs in a web browser. Its visual direction takes inspiration from the glossy, translucent Aqua interfaces of the early 2000s, while using its own name, assets, and implementation.

This is a front-end project, not a real operating system or a virtual machine. It does not boot a kernel, manage hardware, or provide the security boundaries of a conventional OS.

## What is implemented

- **Desktop shell** — wallpaper, desktop shortcuts, Aqua menu bar, clock, Dock, Launchpad, Spotlight, and Notification Center.
- **Functional menu bar** — About, app launching, Finder commands, file opening, clipboard actions, window controls, recent apps, sleep, logout, restart, and shutdown. Some menu items are explicitly marked or reported as unavailable.
- **Application windows** — focus management, pointer-based dragging, resize handles, maximize/restore, minimize, close, and edge/corner snapping. Multiple Finder windows are supported, and closing or minimizing a window restores focus to the next one.
- **Mission Control** — an overview of open and minimized app windows, with one-click focus/restore and close controls. Open it from the Window menu, with F3, or Ctrl/⌘ + ↑.
- **Desktop widgets** — a glass clock/date and mini calendar, with a shortcut to Calendar. Toggle the widgets from the Window menu or F4.
- **Aqua visual system** — shared glossy controls, glass panels, focus states, and consistent styling across built-in apps.
- **Dock enhancements** — pointer-proximity magnification, running-app indicators, and responsive sizing.
- **Wallpaper gallery** — the original wallpaper plus three built-in gradient themes; no extra image downloads are required.
- **Startup and session transitions** — a brief boot animation, shutdown/restart/logout transitions, and optional startup/system chimes. Browser autoplay restrictions may defer the startup sound until the first interaction.
- **Shared system services** — a common API in `assets/js/system-core.js` for local profiles, profile-scoped storage, preferences, recent apps, notifications, clipboard access, file picking, and file-type associations.
- **User profiles** — the built-in `Administrator` and `user` profiles can be switched or removed. `Other…` starts a temporary named guest session without creating a saved account. App data, preferences, and Finder storage are separated by profile in this browser.
- **System Preferences** — live controls for Light/Dark Aqua, accent colour, wallpaper gallery, desktop icon size, Dock size and magnification, desktop widgets, system sounds, reduced motion, interface scale, and local profile management.
- **File integration** — Finder stores files in IndexedDB; common file types open in Preview, Code, or QuickTime. Finder uploads and the Preview/QuickTime open dialogs use the shared file picker.
- **Audio controls** — the menu-bar slider updates accessible audio/video elements in aeroOS windows. Browser and device volume still controls the actual output level for the whole computer.
- **Notifications** — toast notifications and a session-based Notification Center.
- **Media** — QuickTime-style local media playback and the desktop Webamp player with a bundled skin.
- **Built-in apps** — 17 apps currently have functional browser-based implementations: Console, System Preferences, App Store, Calculator, Calendar, Camera, Font Book, Dictionary, Contacts, Maps, Notes, Pages, Photo Booth, Pixelmator, Preview, System Monitor, and Weather.
- **External app embeds** — Music, Minecraft, Web Browser, and Chess load hosted web apps in iframes, subject to those sites allowing embedding.

### Application status

The Launchpad contains 38 app entries. An entry does not necessarily mean the app is complete:

| Status | Applications |
|---|---|
| Functional browser implementations | App Store, Calculator, Calendar, Camera, Console, Contacts, Dictionary, Font Book, Maps, Notes, Pages, Photo Booth, Pixelmator, Preview, System Monitor, System Preferences, Weather |
| Dedicated media player | QuickTime |
| External web apps | Chess, Minecraft, Music, Web Browser |
| Further implementation needed | Assistant, Books, Charts, Code, Disk Utility, Game Center, GarageBand, Grapher, Internet Chat, Keynote, Mail, Movie Maker, Screencast, Time Machine, XProtect |

### System and security boundaries

aeroOS is a browser-based desktop simulation, not a native operating system or virtual machine. It cannot boot a kernel, manage hardware, or provide native process isolation.

Local profiles and passwords are **not secure authentication**. Profile data is stored in browser storage on the current device and can be inspected or changed by someone with access to that browser. Do not store sensitive information in aeroOS. Browser clipboard, camera, media, and file access remain subject to browser permissions and security restrictions.

The menu-bar volume control can adjust media elements that the browser exposes to aeroOS; browsers do not provide websites with a universal system-volume control. External cross-origin app embeds cannot be controlled in the same way as built-in apps.

## Getting started

There is no build step or package installation required. The project is made of static web files, but running it through a local HTTP server is recommended.

1. Clone the repository:

   ```bash
   git clone https://github.com/GDSlash/AeroOS-Home.git
   cd AeroOS-Home
   ```

2. Start a local server:

   ```bash
   python3 -m http.server 8000
   ```

3. Open [http://localhost:8000](http://localhost:8000) in your browser.

The root `index.html` is the login screen. The desktop page is `desktop.html`; you can open [http://localhost:8000/desktop.html](http://localhost:8000/desktop.html) directly while developing.

The login screen includes the `Administrator` and `user` demo profiles. Choosing `Other…` asks for a display name and starts a temporary guest session. Account data and sessions are managed entirely in the browser; this is a visual/demo login flow, **not secure authentication**. Do not use it to protect private information.

## Project layout

```text
AeroOS-Home/
├── index.html                 # Login / user-selection screen
├── desktop.html               # Main desktop shell and window manager
├── applications/              # Individual app pages loaded in iframes
│   ├── QuickTime.html         # QuickTime-style media player
│   └── ...                    # Other app pages / placeholders
├── assets/
│   ├── js/
│   │   └── system-core.js        # Shared profiles, storage, files, clipboard, and events
│   ├── apps/
│   │   ├── app-suite.js          # Shared logic for functional built-in apps
│   │   └── app-suite.css
│   ├── cursors/               # Custom cursor files
│   ├── img/
│   │   ├── apps/              # Application icons
│   │   ├── avatars/           # Login avatars
│   │   ├── files/             # File and disk icons
│   │   ├── settings/          # Settings icons
│   │   └── wallpaper/         # Desktop wallpaper
│   ├── misc/                  # Logo, window controls, Launchpad, Webamp skin
│   └── sounds/                # UI audio assets
└── README.md
```

## How the app windows work

The desktop creates a window when an app is launched. Each window contains an iframe that fills its content area.

- Local apps load from `applications/<App Name>.html`.
- Music, Minecraft, Web Browser, and Chess load their configured external URLs instead.
- Window controls are image assets stored in `assets/misc/`.

Because external apps are embedded from other websites, they must allow iframe embedding. A remote service's own browser restrictions, sign-in requirements, or availability can affect whether it works inside aeroOS.

## Dependencies and browser requirements

- A modern browser with support for current HTML, CSS, and JavaScript features.
- Internet access for the external app embeds and remotely loaded libraries.
- jQuery is loaded from the jQuery CDN.
- Webamp is loaded from the unpkg CDN.

The desktop is not fully self-contained or guaranteed to work offline: remote dependencies and hosted apps require a network connection. Local assets and app pages are served from this repository.

## Development notes

- App pages belong in `applications/` and are loaded in iframes by the desktop.
- Shared system services belong in `assets/js/system-core.js`; use `window.AeroOS` from the desktop and `parent.AeroOS` from same-origin app iframes.
- Use `AeroOS.storage` for profile-scoped app data, `AeroOS.pickFile()` for shared file selection, `AeroOS.files.open(file)` for file associations, and `AeroOS.subscribe()` for system events.
- Keep app page paths and names in sync with the app list and icon mapping in `desktop.html`.
- Use the existing `assets/misc/` window-control images when working on the desktop window chrome.
- The project is still under development; expect incomplete apps and rough edges.

## Roadmap

These are development directions, not promises of completed functionality:

- [x] Add shared system services, local profiles, profile-scoped app data, shared file picking, and file associations.
- [x] Connect the menu bar to desktop, Finder, clipboard, session, and window actions.
- [ ] Add a true shared file/document format contract for every editor and media app.
- [ ] Complete the remaining placeholder applications.
- [ ] Improve persistence for desktop preferences and app state.
- [ ] Improve touch and small-screen interaction.
- [ ] Refine accessibility, keyboard navigation, and window behavior.
- [ ] Add project screenshots once representative UI captures are available.

## Contributing

Suggestions, bug reports, and pull requests are welcome. For larger changes, opening an issue first is a good way to discuss the approach.

When reporting a bug, include your browser, operating system, steps to reproduce it, and any console errors that appear.

## License

There is currently **no `LICENSE` file in this repository**. Until a license is added, do not assume the project is MIT-licensed or that the source and assets are available for unrestricted reuse.


## Desktop experience

- Right-click the desktop for an Aqua context menu with **Create New**, **Upload a File**, and **Add Widget**.
- New canvas and Markdown documents are stored in the user's Finder Desktop folder and open in Pixelmator or Pages. Both apps can save changes back to the desktop file.
- System Preferences includes default-app choices for common file types, including canvas, Markdown, text, and video files.
- Desktop widgets are opt-in on a fresh profile: Clock, Weather, Calendar, Notes, and Music are available from the context menu.
- The old startup splash has been removed. Session transition feedback remains for logout, restart, and shutdown.
- Mail supports local drafts and hands messages to the device's configured email application using mailto:; it does not connect to a mail server.

## Install and offline use

aeroOS includes a web app manifest and a service worker for install metadata and offline caching of the desktop shell and core applications. Open the site over HTTPS and use your browser's install/add-to-home-screen command. The first visit must complete online so the shell can be cached. External services and embedded apps still require an internet connection.


## Current milestone

The desktop foundation and visual-overhaul milestones are in place. The application-ecosystem pass now includes persistent Pixelmator canvas and Pages Markdown files, plus a local-draft Mail workflow. The complete-experience pass adds a first-run welcome assistant, keyboard-shortcut help, basic error notifications, and an installable/offline-capable web shell. Browser storage remains local to the current browser profile; it is not a secure account or cloud sync service.


## Stability and profile isolation

- Recent applications are stored per profile rather than in the shared system state.
- The temporary **Other…** session keeps its preferences in tab-scoped session storage and uses a unique temporary file database; explicit logout and shutdown request its cleanup.
- Desktop-created files open through their configured default application when double-clicked. Desktop icons refresh immediately when the context-menu file actions complete.
- The login screen adapts to narrow phone and tablet viewports.
- The offline shell attempts to cache its same-origin assets and the jQuery / Font Awesome dependencies used by the desktop chrome. Embedded third-party apps and live online services still need a connection.
