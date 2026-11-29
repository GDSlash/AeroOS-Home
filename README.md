<div align="center">
  <img src="assets/misc/Logo.png" alt="aeroOS Logo" width="120" />
  <h1>aeroOS</h1>
  <p><strong>A crisp, translucent, aqua-inspired operating system built for fluid performance.</strong></p>

  <p>
    <a href="#-features">Features</a> •
    <a href="#-screenshots">Screenshots</a> •
    <a href="#-getting-started">Getting Started</a> •
    <a href="#-project-structure">Architecture</a> •
    <a href="#-contributing">Contributing</a> •
    <a href="#-license">License</a>
  </p>

  <!-- Badges -->
  <p>
    <img src="https://img.shields.io/badge/build-passing-brightgreen" alt="Build Status" />
    <img src="https://img.shields.io/badge/version-1.0-blue" alt="Version" />
    <img src="https://img.shields.io/badge/CC_BY--NC--ND_4.0-orange" alt="License" />
  </p>
</div>

# 💧 aeroOS

> A lightweight, Aqua-inspired web operating system built 100% with vanilla HTML, CSS, and JavaScript. No frameworks, no build tools, just pure nostalgia in a single browser window.

![License](https://img.shields.io/badge/CC_BY--NC--ND_4.0-blue)
![HTML5](https://img.shields.io/badge/100%25-HTML5-red)
![Dependencies](https://img.shields.io/badge/works_on-any_modern_browser-yellow)

---

## ✨ Features

* **Aqua Aesthetic:** Glossy buttons, translucent glass panels, pinstripes, and smooth drop shadows inspired by early-2000s UI design.
* **Window Management:** Fully draggable, resizable, minimizable, and maximizable application windows with dynamic z-index focus.
* **Interactive Dock & Menu Bar:** Classic top system bar with live clock and a responsive bottom dock with hover magnification.
* **Zero Dependencies:** Runs entirely on native web standards—no `npm install`, bundlers, or external libraries required.
* **Built-in Apps:**
  * 📝 **Pages:** Simple text editor for all purposes.
  * 🧮 **Calculator:** Functional desktop calculator with glossy tactile keys.
  * 🌐 **Web Browser / Finder:** Explore local files or embedded web views.
  * ⚙️ **System Preferences:** Customize wallpapers, accent colors, and dock behavior.
  *(Add or remove apps from this list to match your build!)*

---

## 🖼 Screenshots

![Screenshot](assets/screenshot1)

---

## 🚀 Getting Started

Because **aeroOS** is 100% pure HTML, running it takes seconds:

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   ```
2. **Launch the OS:**
   * Simply double-click `index.html` to open it in any modern web browser.
   * *(Optional)* Serve it locally using Python or VS Code Live Server:
     ```bash
     python3 -m http.server 8000
     ```
     Then visit `http://localhost:8000`.

---

## 📂 Project Structure

If your project is organized into separate files, update this tree to match your setup (or simplify it if everything lives inside a single `index.html` file):

```text
aeroOS/
├── index.html          # Main OS markup, styles, and logic
├── assets/
│   ├── wallpapers/     # Aqua & classic desktop backgrounds
│   └── icons/          # Glossy app and system icons
└── README.md           # Project documentation
```

---

## 🎨 Customization

* **Wallpapers:** Drop new images into `assets/wallpapers/` and register them in the System Preferences app.
* **Adding New Apps:** Duplicate the base window template in `index.html`, assign a unique window ID, and link a new icon in the dock.

---

## 🗺️ Roadmap

- [x] Core window dragging & focus system
- [x] Aqua glassmorphism & button styling
- [ ] LocalStorage state saving (remember open windows & settings)
- [ ] Sound effects (classic UI clicks and startup chime)
- [ ] Mobile touch support

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to fork the repo and submit a pull request if you want to add new mini-apps or polish the Aqua CSS effects.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.