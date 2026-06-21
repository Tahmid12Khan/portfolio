# Tahmidur Rahman Khan — Portfolio

A single-page personal portfolio for a Staff Software Engineer. The signature
element is an interactive **WebGL "crystal" hero** (Three.js); below it the page
flows through eight content sections of glass cards with a focus-on-hover pop,
scroll-reveal animations, a scroll-progress bar, and a light/dark theme toggle.

Built with **React + Vite + TypeScript**. All content is data-driven — adding a
job, project, stat, or skill is a one-object edit in `src/content.ts`, never a
markup change.

## Quick start

```bash
npm install      # one time
npm run dev      # local dev server (hot reload) at http://localhost:5173/portfolio/
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build locally
```

> Node 18+ required (developed on Node 22).

## Editing content — the only file you usually touch

`src/content.ts` is the single source of truth for every word on the site, typed
against `src/types.ts`. Each section maps over its slice of this data.

| Want to change | Where in `content.ts` |
| --- | --- |
| Name / subtitle / hero blurb / hero stats | `hero` |
| About paragraphs + the spec list | `about` |
| Headline metrics (number, colour, size, span) | `impact.cards` |
| Company intro + roles & bullets | `experience` |
| Leadership cards | `leadership` |
| Project groups & cards | `work.groups` |
| Tech-stack chips | `stack` |
| Education / certs / competitive programming | `education` |
| Closing pitch + links | `contact`, `links` |
| Footer line | `footer` |

Inline emphasis inside body copy uses plain HTML in the string:
`<strong>…</strong>` (bold), `<span class="hl">…</span>` (accent colour),
`<span class="hl-green">…</span>` (green). These render through `<Rich>`.

To replace the CV, overwrite `assets/cv.pdf`.

## Look & feel knobs

`src/config.ts`:

- **`accent`** — `"Cyan" | "Green" | "Violet"`. One switch recolours links / CTAs /
  eyebrows **and** the WebGL crystal.
- **`tiltStrength`** — `0–1.6` (default `1`). Scales the focus-on-hover pop.

Design tokens (the entire dark + light palette) live in `src/styles/tokens.css`
as CSS custom properties keyed off `data-theme`. Change a colour once there.

## Project structure

```
portfolio/
├── index.html              # shell + font links + pre-paint theme script
├── vite.config.ts          # base: "/portfolio/" for project Pages
├── src/
│   ├── main.tsx            # entry: imports global styles, mounts <App> in <ThemeProvider>
│   ├── App.tsx             # page composition
│   ├── content.ts          # ← ALL content data
│   ├── types.ts            # content model
│   ├── config.ts           # accent + tiltStrength knobs
│   ├── styles/             # tokens.css · global.css · primitives.css (global)
│   ├── theme/              # ThemeProvider + useTheme (data-theme + localStorage)
│   ├── three/initCrystal.ts# framework-agnostic Three.js scene (lazy-loaded)
│   ├── hooks/              # useReducedMotion
│   ├── components/         # Nav, ScrollProgress, GlassCard, Section,
│   │                       # RevealOnScroll, CrystalHero, Logo, Footer, Rich
│   │                       # (+ a co-located .module.css per component)
│   └── sections/           # About, Impact, Experience, Leadership, Work,
│                           # Stack, Education, Contact (one component per section)
└── assets/cv.pdf
```

Each component owns a co-located CSS Module (`*.module.css`); only tokens, the
base reset, and shared primitives (buttons / tags / chips) are global. Animation
(scroll reveal, hover pop, crystal) is gated behind `prefers-reduced-motion`.

## Deploy — GitHub Pages

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and
publishes `dist/` to Pages. Enable it once:

- **Settings → Pages → Source: GitHub Actions.**

The site goes live at **https://tahmid12khan.github.io/portfolio/**.

> The Vite `base` is `/portfolio/` to match the project-Pages URL. For a user
> site (`Tahmid12Khan.github.io`) or a custom domain, set `base: "/"` in
> `vite.config.ts`.
```
git add . && git commit -m "feat: update portfolio" && git push
```
