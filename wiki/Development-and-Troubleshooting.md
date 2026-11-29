# Development and troubleshooting

## Run locally

```bash
git clone https://github.com/GDSlash/AeroOS-Home.git
cd AeroOS-Home
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Common issues

- **Changes are not visible:** hard-refresh and confirm the latest commit is on `main`. GitHub Pages publication may lag behind the repository commit.
- **An external app is blank:** the remote website may block iframe embedding or require a supported browser/network.
- **Finder data is missing:** use the same browser profile and site origin. Clearing site data can erase IndexedDB.
- **Media will not play:** browser codec support varies by file type.

## Contributing

Keep changes focused, reuse bundled assets, and test desktop and narrow-screen layouts. Describe Finder as browser-local storage, not access to the computer's actual filesystem.
