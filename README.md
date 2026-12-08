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

- **Desktop shell** — wallpaper, desktop icons, a menu bar, date and clock display, and a bottom Dock.
- **Application windows** — open apps in separate windows, focus windows, drag title bars, minimize, maximize, and close.
- **Launchpad** — a full-screen app launcher with app icons and search.
- **Notifications** — simple in-page notifications.
- **Audio player** — Webamp is embedded in the desktop with the bundled skin at `assets/misc/Webamp Skin.wsz`.
- **QuickTime-style player** — the QuickTime app page has local media opening, playback controls, seeking, volume, drag-and-drop, and fullscreen support, subject to browser media support.
- **External app embeds** — Music, Minecraft, Web Browser, and Chess point to hosted web apps in iframes.

### App status

The Launchpad currently contains 38 app entries. They are not all complete applications:

| Type | Current behavior |
|---|---|
| QuickTime | A working browser-based media-player interface for supported local media |
| Music | Loads [gdsmusic.vercel.app](https://gdsmusic.vercel.app) |
| Minecraft | Loads [Eaglercraft 1.8 WASM](https://eaglercraft-1-8-wasm.vercel.app) |
| Web Browser | Loads [Klar Browser](https://klarbrowser-48hl4gyks-slash-studios.vercel.app) |
| Chess | Loads [chess.vercel.app](https://chess.vercel.app) |
| Most other entries | Starter/placeholder pages that still need their app functionality implemented |

The desktop also contains a Webamp player instance. The Music app entry and the desktop's Webamp player are separate features.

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

The login screen currently uses account data stored in the page's client-side source. It is a visual/demo login flow, **not secure authentication**. Do not use it to protect private information.

## Project layout

```text
AeroOS-Home/
├── index.html                 # Login / user-selection screen
├── desktop.html               # Main desktop shell and window manager
├── applications/              # Individual app pages loaded in iframes
│   ├── QuickTime.html         # QuickTime-style media player
│   └── ...                    # Other app pages / placeholders
├── assets/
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
- Keep app page paths and names in sync with the app list and icon mapping in `desktop.html`.
- Use the existing `assets/misc/` window-control images when working on the desktop window chrome.
- The project is still under development; expect incomplete apps and rough edges.

## Roadmap

These are development directions, not promises of completed functionality:

- [ ] Turn the placeholder app pages into useful applications.
- [ ] Improve persistence for desktop preferences and app state.
- [ ] Improve touch and small-screen interaction.
- [ ] Refine accessibility, keyboard navigation, and window behavior.
- [ ] Add project screenshots once representative UI captures are available.

## Contributing

Suggestions, bug reports, and pull requests are welcome. For larger changes, opening an issue first is a good way to discuss the approach.

When reporting a bug, include your browser, operating system, steps to reproduce it, and any console errors that appear.

## License

There is currently **no `LICENSE` file in this repository**. Until a license is added, do not assume the project is MIT-licensed or that the source and assets are available for unrestricted reuse.
