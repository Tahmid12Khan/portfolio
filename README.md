# Tahmidur Rahman Khan — Portfolio

A single-page, dependency-free portfolio site (`index.html` + `style.css` + `script.js`).
No build step, no framework — it works by opening `index.html` directly and hosts cleanly on GitHub Pages.

```
portfolio/
├── index.html        # all content + structure
├── style.css         # dark/light theming, layout, animations
├── script.js         # theme toggle, scroll-reveal, mobile nav
├── assets/
│   └── cv.pdf         # downloadable CV (from output_v3)
└── README.md          # this file
```

## Preview locally

Just open the file:

```bash
open index.html          # macOS
```

Or serve it (nicer for testing relative paths):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Edit the content

Everything is plain HTML — edit `index.html`. Common edits:

| Want to change | Where |
| --- | --- |
| Name / title / tagline | `<section class="hero">` |
| Headline metrics | `<section id="impact">` |
| Jobs & bullets | `<section id="experience">` |
| Project cards | `<section id="work">` |
| Skills | `<section id="stack">` |
| Email / links | search for `tahmidkhan37@gmail.com`, `tahmid-khan`, `Tahmid12Khan` |
| Replace the CV | overwrite `assets/cv.pdf` |
| Colors | CSS variables at the top of `style.css` (`--accent`, `--bg`, …) |

---

## Host on GitHub Pages (project site)

This produces the URL **`https://tahmid12khan.github.io/portfolio`**.

> These commands assume your GitHub username is `Tahmid12Khan`. If it's different, swap it in.

### 1. Create the repo on GitHub
- Go to <https://github.com/new>
- **Repository name:** `portfolio`
- Visibility: **Public** (Pages is free for public repos)
- Do **not** add a README/.gitignore (you already have files)
- Click **Create repository**

### 2. Push these files
GitHub Pages serves from the repo root, so push the **contents** of this `portfolio/` folder
to the root of the new repo:

```bash
cd portfolio
git init
git add .
git commit -m "feat: portfolio site"
git branch -M main
git remote add origin https://github.com/Tahmid12Khan/portfolio.git
git push -u origin main
```

### 3. Turn on Pages
- In the repo: **Settings → Pages**
- **Source:** "Deploy from a branch"
- **Branch:** `main` · **Folder:** `/ (root)` → **Save**
- Wait ~1 minute. Your site goes live at:

  **https://tahmid12khan.github.io/portfolio**

### 4. Updating later
```bash
# edit files, then:
git add .
git commit -m "docs: update portfolio"
git push
```
Pages redeploys automatically within a minute.

---

## Optional: cleaner URL with a user site
If you'd rather have **`https://tahmid12khan.github.io`** (no `/portfolio`):
name the repo `Tahmid12Khan.github.io` instead, and push the same way. Everything else is identical.

## Optional: custom domain
Buy a domain (e.g. `tahmidkhan.dev`), then **Settings → Pages → Custom domain**, enter it,
and add the DNS records GitHub shows (a `CNAME` to `tahmid12khan.github.io`).
Enable **Enforce HTTPS** once the certificate is issued.

---

*Built as a static site — no trackers, no external requests, loads instantly.*
