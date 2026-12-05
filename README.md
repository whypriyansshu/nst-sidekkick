<div align="left">
  <img src="assets/og.png" alt="NST Sidekick" width="100%" />
  <h1>NST Sidekick</h1>
  <p>A lightweight, independent student-built Chrome extension designed to improve everyday workflows at Newton School of Technology—starting with editor text-size controls and a draggable floating toolbar on Newton Playground.</p>
  <p>
    <a href="https://nst-sidekkickk.vercel.app/"><strong>Live Website &amp; Interactive Demo</strong></a> ·
    <a href="https://github.com/whypriyansshu/nst-sidekick-extension"><strong>Extension Source Code</strong></a> ·
    <a href="#installation"><strong>Install Guide</strong></a> ·
    <a href="downloads/NST-Sidekick.zip"><strong>Download ZIP</strong></a>
  </p>
</div>

---

## What NST Sidekick Does

This repository hosts the **static landing page, interactive demo, and ZIP distribution** (`downloads/NST-Sidekick.zip`) for the NST Sidekick Chrome extension (Manifest V3, `v0.1.0`).

- **Website & ZIP Distribution:** This repository (`whypriyansshu/nst-sidekkick`).
- **Extension Source Code & Releases:** [`whypriyansshu/nst-sidekick-extension`](https://github.com/whypriyansshu/nst-sidekick-extension).

### Current Functionality

- **Editor Text Size (`12–36 px`):** Increase or decrease code editor font size on Newton Playground (`https://my.newtonschool.co/playground/code/*`) in `1 px` steps without zooming the entire page. Reset returns to `14 px`.
- **Draggable Floating Editor Toolbar:** Compact `−`, `+`, and `↻` controls sit directly on the Playground. Toggle the toolbar on or off from the extension popup and drag it anywhere on the editor.
- **Saved Local Preferences:** Your chosen font size (`playgroundFontSize`), toolbar visibility (`playgroundToolbarEnabled`), and toolbar position (`playgroundToolbarPosition`) are saved in `chrome.storage.local` on your device.
- **Playground Detection & Badge:** The extension checks whether the active tab is on Newton Playground and displays an `N` badge on the toolbar icon when supported.
- **Feedback & Support:** Optional in-extension and on-site feedback form routed to a Google Apps Script endpoint (`config.js`).

---

## How the Extension Works

Inside `downloads/NST-Sidekick.zip` (`NST SIDEKICK/`):

- `background.js` listens to tab activation/updates and sets the `N` toolbar badge when the active URL starts with `https://my.newtonschool.co/playground/code/`.
- `features/playground/content.js` runs on `https://my.newtonschool.co/*`, injects `features/playground/monaco-bridge.js` into the page's JavaScript world so Monaco editor layout options can be updated cleanly, and renders the optional draggable floating toolbar.
- `popup/popup.html` and `popup/popup.js` provide the popup UI for adjusting font size, toggling the floating controls, opening Newton Playground, and submitting optional feedback.

---

## Architecture & Project Structure

```text
.
├── index.html                  # Static landing page & interactive popup/toolbar demo
├── styles.css                  # Landing page styles
├── app.js                      # Interactive demo & download/feedback UI logic
├── config.js                   # Single switch between ZIP download and Chrome Web Store
├── vercel.json                 # Security headers & /downloads/* Content-Disposition
├── assets/
│   ├── favicon-48.png
│   ├── logo.png
│   └── og.png
└── downloads/
    └── NST-Sidekick.zip        # Packaged Manifest V3 extension
        └── NST SIDEKICK/
            ├── manifest.json
            ├── background.js
            ├── README.md
            ├── icons/
            ├── popup/
            │   ├── popup.html
            │   ├── popup.css
            │   └── popup.js
            └── features/
                └── playground/
                    ├── content.js
                    └── monaco-bridge.js
```

---

## Installation

1. Download `downloads/NST-Sidekick.zip` (or click **Download NST Sidekick** on [nst-sidekkickk.vercel.app](https://nst-sidekkickk.vercel.app/)).
2. Extract the ZIP file so you have the `NST SIDEKICK` folder containing `manifest.json`.
3. Open `chrome://extensions` in Google Chrome.
4. Turn on **Developer mode**.
5. Click **Load unpacked** and select the extracted `NST SIDEKICK` folder.
6. Open [Newton Playground](https://my.newtonschool.co/playgrounds) and click the NST Sidekick icon in Chrome's toolbar.

---

## Permissions & Privacy

| Permission / Host Access | Purpose |
| --- | --- |
| `activeTab`, `tabs` | Detect whether the current tab is Newton Playground and update the extension badge. |
| `storage` | Store font size, toolbar toggle, and toolbar position locally in `chrome.storage.local`. |
| `https://my.newtonschool.co/*` & `https://my.newtonschool.co/playground/code/*` | Inject the Playground editor controls and Monaco bridge. |
| `https://script.google.com/*` & `https://script.googleusercontent.com/*` | Submit optional feedback when a user chooses to send a report or suggestion. |

- Preferences stay in `chrome.storage.local` on your device and are not sent anywhere.
- The static website has no analytics or third-party tracking dependencies.

---

## Local Development (Website)

Static site: no build step, no dependencies, no analytics.

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

(Any static server works, e.g. `npx serve`; only the Python command was run here.)

---

## Deploy to Vercel

1. Push this folder to a Git repo and import it in Vercel (or run `vercel` in this folder).
2. Framework preset: **Other**. Build command: empty. Output directory: `.` (root).

`vercel.json` sets security headers and forces `/downloads/*` to download as attachments.

---

## Switch the Download to the Chrome Web Store (One Edit)

Edit `config.js`: set `download.mode` to `"store"` and paste the published listing URL into `download.store.url`.

Every CTA, the button label (`Add to Chrome`), and the install section update automatically. If the URL is empty or not on `chromewebstore.google.com`, the site safely falls back to the ZIP.

---

## Replace the ZIP

Overwrite `downloads/NST-Sidekick.zip` (keep the extension folder with `manifest.json` inside it).

---

## Known Limitations

- **Target scope:** Editor controls currently target Newton Playground (`https://my.newtonschool.co/playground/code/*`) and rely on its Monaco editor DOM/instance structure.
- **Distribution:** Not yet published on the Chrome Web Store (`config.js` is in `"zip"` mode), so installation requires Chrome Developer Mode.
- **Interactive site demo:** The preview on [nst-sidekkickk.vercel.app](https://nst-sidekkickk.vercel.app/) is a static simulation of the popup and floating toolbar, not the live extension.

---

## Troubleshooting

- **Floating toolbar not appearing:** Confirm the active tab URL starts with `https://my.newtonschool.co/playground/code/`, toggle **Floating controls** on in the popup, and refresh the Playground tab.
- **Font size does not update:** Reload the extension on `chrome://extensions` and refresh the Playground page so `monaco-bridge.js` re-attaches cleanly.
- **Load unpacked fails:** Make sure you select the extracted `NST SIDEKICK` folder that directly contains `manifest.json`, not the outer `.zip` or parent directory.

---

## Contributing

1. Fork this repository and create a branch from `main`.
2. Test website changes locally with `python3 -m http.server 8000`, and test extension changes by loading the unpacked `NST SIDEKICK` folder in `chrome://extensions`.
3. Keep `config.js`, `vercel.json`, and `downloads/NST-Sidekick.zip` intact unless intentionally updating distribution.
4. Open a pull request describing your changes and verification steps.
