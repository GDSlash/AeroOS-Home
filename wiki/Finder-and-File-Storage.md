# Finder and file storage

Finder lives at `applications/Finder.html`.

## Storage model

- Database: `aeroOS-files`
- Object store: `entries`
- Root parent identifier: `root`
- Folder records: `kind: "folder"`
- Uploaded files: `kind: "file"`
- Desktop app aliases: `kind: "shortcut"`

## Features

Finder supports creating folders and text files, uploading file copies, renaming, moving, drag-and-drop, Trash, restore, permanent deletion, filename search, icon/list views, and Quick Look for supported file types.

## Desktop synchronization

The Finder Desktop folder is mirrored onto the desktop. Built-in aliases include Macintosh HD, OS Original, Music, and Minecraft. Shortcut records contain a `target` app name and optional `icon` path.

## Limitations

Finder does not automatically see files elsewhere on the computer. Upload copies into Finder, then use Download to export them. Clearing browser site data may erase stored files.
