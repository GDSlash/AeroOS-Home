# Applications and windows

Application documents live in `applications/` and are loaded in iframes inside desktop-managed windows.

## Adding an application

1. Add an HTML document under `applications/`.
2. Add its name and icon to the app list and icon map in the Launchpad script in `desktop.html`.
3. To pin it in the Dock, add a Dock item with a matching `data-title` and icon.
4. For an external web app, add its URL to the `externalApps` map. The remote site must permit iframe embedding.

## Window controls

Each app window has close, minimize, and maximize controls. The control images live in `assets/misc/`. Hovering any one control switches all three controls in that window to their hover artwork; leaving the controls restores all three normal images.
