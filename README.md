# ATOMIX AI download site

A static site. No build step, no framework, no server code, no dependencies.
It exists to do one thing: let someone download the app and understand that
they bring their own free Gemini API key.

```
website/
â”œâ”€ index.html               the whole page
â”œâ”€ assets/
â”‚  â”œâ”€ styles.css            styling (MXEEN palette)
â”‚  â”œâ”€ app.js                mobile nav, copy buttons, release metadata
â”‚  â”œâ”€ favicon.ico           app icon
â”‚  â””â”€ logo.svg              original mark
â”œâ”€ download/
â”‚  â”œâ”€ ATOMIX-AI.zip         the public release (generated)
â”‚  â””â”€ release.json          size, date, SHA-256 (generated)
â”œâ”€ build_release.py         rebuilds the ZIP + release.json
â””â”€ README.md                this file
```

## Rebuild the download

Run this from the project root whenever the app changes:

```bash
python website/build_release.py
```

It writes a fresh `website/download/ATOMIX-AI.zip` and `website/download/release.json`.
The download link and the size/date/checksum on the page read from those files.

The builder is intentionally strict:

- It refuses to publish if a file about to be zipped contains a real-looking
  API key, or any literal value copied from your own `config/api_keys.json`.
- It excludes `config/api_keys.json` and every backup of it.
- It excludes `config/project_briefs/`, `config/certs/`, `config/whatsapp_web/`.
- It excludes `memory/*.json`, `memory/tasks/`, `last_work.json`, logs, reports,
  screenshots, downloads, virtual environments and `__pycache__`.
- It reads the finished ZIP back and fails if a forbidden file slipped in.

The ZIP keeps the app's Python modules; only the data files are removed. A new
user gets a clean first run, and the setup screen asks for their own key.

## Preview locally

`release.json` is fetched with JavaScript, so preview over HTTP rather than
double-clicking the file:

```bash
python -m http.server 8080 --directory website
```

Then open <http://localhost:8080>. Double-clicking `index.html` still renders the
whole page; only the size/date/checksum line falls back to a placeholder.

## Host it

Any static host works. Upload the **contents of this `website/` folder** so that
`index.html` sits at the site root:

```
index.html
assets/styles.css
assets/app.js
assets/favicon.ico
assets/logo.svg
download/ATOMIX-AI.zip
download/release.json
```

Options, cheapest first:

| Host | How |
| --- | --- |
| **Netlify Drop** | Drag the `website/` folder onto <https://app.netlify.com/drop>. Free HTTPS and a temporary URL; add a domain later. |
| **Cloudflare Pages** | Create a project, connect the repo (or upload), no build command, output directory `website`. |
| **GitHub Pages** | Push the repo, then Settings â†’ Pages â†’ deploy from a branch, folder `/website`. Keep the ZIP under GitHub's 100 MB file limit; this one is about 1.1 MB. |
| **Any web host** | Copy the same files into `public_html/` or equivalent. No PHP, database or rewrite rule needed. |

### Custom domain

Point the domain at the host first, wait for HTTPS to be issued, then update the
two absolute-ish things if you use a subpath:

- The page uses relative paths only, so it works at a domain root or in a
  subfolder such as `example.com/mark/`.
- If you later add a canonical URL or Open Graph image, use the final domain.

Recommended DNS:

- Apex/root: the host's A/AAAA records.
- `www`: CNAME to the host, then redirect `www` to the apex (or the reverse).

## Updating a live site

1. `python website/build_release.py`
2. Upload `website/` again, replacing `download/ATOMIX-AI.zip` and
   `download/release.json`.
3. Hard-refresh once; `release.json` is fetched with `cache: "no-cache"`, and
   static hosts usually version `assets/` by URL, not by filename.

If you rename the ZIP, change `ZIP_PATH.name` in `build_release.py` and the
`href` on the download button in `index.html`.

## Key policy (do not change this)

The release contains **no default, shared or bundled API key**. Every user
enters their own free Gemini key on first launch, or chooses a fully local
engine that needs none. This is deliberate:

- one shared key would hit quota limits for everyone at once;
- it would expose one person's billing and usage;
- it would let any downloader impersonate the key owner.

Never "fix" a first-run prompt by shipping a key. The prompt is the feature.

## What is intentionally not here

- No analytics, cookies, fonts from a CDN, or third-party scripts.
- No contact form or backend. The download is a plain file.
- No screenshots of a real desktop and no personal names in the copy.
- `JARVIS` appears only as the assistant's familiar name; the page states it is
  not affiliated with Marvel or Google.

