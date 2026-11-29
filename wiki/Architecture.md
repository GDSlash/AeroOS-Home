# Architecture

aeroOS is a client-side web application.

- `desktop.html`: desktop shell, menu bar, notifications, Dock, Spotlight, Launchpad, app windows, and desktop/Finder synchronization.
- `applications/`: app documents loaded into application windows through iframes.
- `assets/`: icons, wallpapers, window controls, cursors, and visual resources.
- Finder storage: IndexedDB database `aeroOS-files`, object store `entries`.

The desktop creates an `.aero-window` for each launched app and loads `applications/<App Name>.html` in an iframe. Some apps use configured external URLs.

Finder and the desktop share IndexedDB. The desktop reads Finder's Desktop folder to render desktop shortcuts and reads Downloads to populate the Dock stack. This is browser-local storage, not access to the computer's real filesystem.
