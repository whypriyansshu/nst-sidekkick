# NST Sidekick website

Static site: no build step, no dependencies, no analytics.

## Run locally
    python3 -m http.server 8000     # then open http://localhost:8000
(Any static server works, e.g. `npx serve`; only the Python command was run here.)

## Deploy to Vercel
1. Push this folder to a Git repo and import it in Vercel (or run `vercel` in this folder).
2. Framework preset: **Other**. Build command: empty. Output directory: `.` (root).
`vercel.json` sets security headers and forces `/downloads/*` to download. The Vercel deploy itself has not been run.

## Switch the download to the Chrome Web Store (one edit)
Edit `config.js`: set `download.mode` to `"store"` and paste the published listing URL into `download.store.url`.
Every CTA, the button label ("Add to Chrome") and the install section update automatically.
If the URL is empty or not on chromewebstore.google.com, the site stays on the ZIP.

## Replace the ZIP
Overwrite `downloads/NST-Sidekick.zip` (keep the extension folder with `manifest.json` inside it).

## Still needed from you (optional)
- Final production domain (then add `<link rel="canonical">` and absolute `og:image` URL; social previews usually require an absolute URL).
- Chrome Web Store URL, once published.
