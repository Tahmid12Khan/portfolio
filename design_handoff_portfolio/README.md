# Handoff: Tahmidur Rahman Khan — Portfolio (Core 3D direction)

## Overview
A single-page personal portfolio for a Staff Software Engineer (backend platforms / distributed systems). The signature element is an **interactive WebGL "crystal" hero** (Three.js) — nested wireframe icosahedrons with orbiting particles, a slow auto-rotation, and a camera that eases toward the cursor. Below the hero, the page flows through eight content sections of glass cards with a **focus-on-hover pop** interaction, scroll-reveal animations, a scroll-progress bar, and a **light/dark theme toggle**.

The look is dark-first, navy-led, with a cyan action accent and a green "growth/positive" accent — derived from the Cefalo brand palette but applied to a personal dark site (Cefalo's own house style is flat/light; this is an intentional artistic-3D departure that keeps the palette + type).

## About the Design Files
The file in this bundle — `Portfolio Core.dc.html` — is a **design reference created in HTML**. It is a prototype showing the intended look and behavior, **not production code to copy verbatim**. It was authored in a proprietary preview runtime ("Design Components"): the markup lives between `<x-dc>` tags, data is returned from a `renderVals()` method on a `class Component`, and `{{ ... }}` are template holes. **Do not try to run it directly** — the `support.js` runtime is not included and is not needed.

Your task: **recreate this design in a real, maintainable codebase** using its own conventions. The user wants to keep adding content over time, so prioritize a clean component structure and data-driven content (see "Recommended architecture").

## Fidelity
**High-fidelity (hifi).** Colors, typography, spacing, radii, shadows, easing, and interaction details below are final and exact — reproduce them faithfully. The one area with latitude is code structure: organize it idiomatically for the chosen framework.

## Recommended architecture
The user explicitly wants a **maintainable** setup for ongoing content edits. Suggested approach (adapt to their stack):

- **Framework:** React + Vite + TypeScript (or Next.js static export, since the current site is on GitHub Pages). Any component framework is fine; the design has no SSR needs.
- **Content as data:** Every section's content is already structured as arrays/objects (see "Content data" — lifted verbatim from the prototype's `renderVals()`). Put these in a typed `content.ts` (or JSON/MDX) so adding a job, project, or stat is a one-line data edit, never a markup change.
- **Component split:**
  - `<ThemeProvider>` — holds `theme: 'dark' | 'light'`, writes CSS custom properties on a root element (see "Theming").
  - `<CrystalHero>` — the Three.js canvas + hero copy overlay.
  - `<Section>` — shared wrapper (numbered eyebrow `01`–`08` + title).
  - `<GlassCard>` — the card surface + the focus-on-hover pop behavior (the single most reused primitive; ~all `data-tilt` elements).
  - `<RevealOnScroll>` — IntersectionObserver wrapper for entrance animation.
  - One component per section (`About`, `Impact`, `Experience`, `Leadership`, `Work`, `Stack`, `Education`, `Contact`), each mapping over content data.
- **Three.js:** keep the scene in a framework-agnostic module (plain `initCrystal(canvas, opts)` returning a `dispose()`); mount it from `CrystalHero` in an effect. Don't recreate the scene on every theme change — expose a `setTheme(theme)` method that recolors materials in place (see "WebGL hero").
- **Reduced motion:** gate all animation (scroll reveal, hover pop, the auto-rotation) behind `prefers-reduced-motion: no-preference`. The prototype gates on a `motion` flag; wire that to the media query.

---

## Design Tokens

### Color — brand primitives
| Name | Hex | Use |
| --- | --- | --- |
| Navy | `#004081` | Dominant brand color; deep panels, inner crystal, light-mode text base |
| Cyan (accent) | `#00A9DC` | **Primary accent** — links, CTAs, eyebrows, active states, crystal lines (dark) |
| Cyan (light, on-navy) | `#5fd0f0` | Cyan used as text/eyebrow on the dark navy contact panel (AA on navy) |
| Green | `#57A11F` | "Growth/positive" accent — success metrics, the green node highlights |
| Green (bright) | `#6CAF35` | Brighter green for large numbers / CP card |
| Ink | `#0A0A0A` | — |

Accent is themeable via a single `--ac` variable. The prototype offers three accent options: Cyan `#00A9DC` (default), Green `#57A11F`, Violet `#8b6df0`. `--ac-soft` is the accent at 0.14 alpha (glow fills).

### Color — Dark theme (default)
| Token | Value |
| --- | --- |
| `--bg` | `#060d18` (near-black navy) |
| `--scrim-rgb` | `6,13,24` (hero gradient scrims use `rgba(var(--scrim-rgb), a)`) |
| `--text` | `#f4f8fc` |
| `--text2` (secondary) | `#a9bbce` |
| `--text3` (tertiary/labels) | `#8499ad` |
| `--card-bg` | `linear-gradient(160deg, rgba(255,255,255,0.05), rgba(255,255,255,0.012))` |
| `--card-border` | `rgba(255,255,255,0.1)` |
| `--card-shadow` | `0 1px 0 rgba(255,255,255,0.06) inset, 0 26px 54px -32px rgba(0,0,0,0.85)` |
| `--hair` (hairline divider) | `rgba(255,255,255,0.08)` |
| `--chip-bg` | `rgba(255,255,255,0.05)` |
| `--chip-border` | `rgba(255,255,255,0.1)` |
| `--badge-bg` | `rgba(6,13,24,0.42)` |
| `--btn-border` | `rgba(255,255,255,0.18)` |
| `--tag-bg` | `rgba(0,169,220,0.08)` |
| `--tag-border` | `rgba(0,169,220,0.2)` |
| `--tag-text` | `#bcd6e6` |
| `--h1-glow` (text-shadow) | `0 0 60px rgba(0,169,220,0.2)` |

### Color — Light theme
| Token | Value |
| --- | --- |
| `--bg` | `#EAEEF3` |
| `--scrim-rgb` | `234,238,243` |
| `--text` | `#0B1F35` |
| `--text2` | `#42566B` |
| `--text3` | `#74849A` |
| `--card-bg` | `#FFFFFF` |
| `--card-border` | `#E0E4E8` |
| `--card-shadow` | `0 1px 3px rgba(0,64,129,0.07), 0 18px 40px -24px rgba(0,64,129,0.22)` |
| `--hair` | `#E0E4E8` |
| `--chip-bg` | `#F1F4F8` |
| `--chip-border` | `#E0E4E8` |
| `--badge-bg` | `rgba(255,255,255,0.7)` |
| `--btn-border` | `rgba(0,64,129,0.28)` |
| `--tag-bg` | `rgba(0,169,220,0.1)` |
| `--tag-border` | `rgba(0,169,220,0.3)` |
| `--tag-text` | `#0A5E7E` |
| `--h1-glow` | `none` |

The root element transitions `background .45s ease, color .45s ease` when theme flips.

### Typography
- **Body / UI:** Inter (use `InterVariable` where available). Loaded from `https://rsms.me/inter/inter.css`.
- **Mono / data / eyebrows:** JetBrains Mono. Loaded from Google Fonts (weights 400/500/600/700).
- Weights used: 400, 500, 600, 700 only.
- **Antialiasing:** `-webkit-font-smoothing: antialiased`.
- **Type scale (exact):**
  | Element | Size | Weight | Tracking | Notes |
  | --- | --- | --- | --- | --- |
  | Hero H1 | `clamp(44px, 6vw, 78px)` | 700 | `-0.038em` | line-height 1.0; `text-shadow: var(--h1-glow)` |
  | Hero subtitle | `clamp(17px, 2.1vw, 23px)` | 600 | `-0.01em` | color `--ac` |
  | Hero body | `16.5px` | 400 | — | line-height 1.65; color `--text2`; max-width 52ch |
  | Section H2 | `clamp(28px, 3.4vw, 40px)` | 700 | `-0.025em` | color `--text` |
  | Section eyebrow number | `13px` | — | — | JetBrains Mono; color `--ac`; literal `01`–`08` |
  | Card H4 | `16px` | 600 | — | line-height 1.35 |
  | Card body | `13.5px` | 400 | — | line-height 1.6; color `--text2` |
  | Big stat number | `30px`–`64px` (per card) | 700 | `-0.02em` | JetBrains Mono; `font-variant-numeric: tabular-nums` |
  | Eyebrow / label (uppercase) | `11.5px` | — | `0.08em` | JetBrains Mono; `text-transform: uppercase` |
  | Tag / chip | `11px`–`13px` | — | — | JetBrains Mono for tags |
  | Contact H2 | `clamp(24px, 3vw, 34px)` | 700 | `-0.02em` | on navy panel |

### Spacing & layout
- Page max-width: **1240px**, centered, `padding: 0 32px`.
- Section vertical padding: **70px top/bottom** (About is `90px 0 70px`; Contact is `60px 0 80px`).
- Card grid gaps: **18px** (impact / leadership / work / education grids); 56px between the two About columns; 16px hero stat grid.
- Card padding: **24px** standard; About cards `30px 32px` / `8px 26px`; contact panel `44px`.

### Radii
- `999px` — pills (buttons, tags, chips, nav links, status dots).
- `22px` — standard content cards.
- `24px` — About cards, stack cards (slightly larger).
- `20px` — stack group cards.
- `32px`→ reduced to `24px` — contact panel (large module).
- `12px` — leadership icon tiles.

### Shadows & borders
- Cards use `--card-shadow` (see theme tables). Brand leans on borders + flat fills; shadow is soft and navy-tinted.
- Hairline dividers use `--hair`; section tops use `1px solid var(--hair)`.
- Hover/focus pop shadow (dark): `0 70px 130px -26px rgba(0,0,0,0.72), 0 0 75px -8px var(--ac-soft)`.

### Motion / easing (exact)
| Interaction | Duration | Easing |
| --- | --- | --- |
| Scroll reveal (opacity + translateY 26px→0) | `0.7s` | `cubic-bezier(.2,.7,.2,1)`; stagger `(index % 5) * 50ms` |
| Card pop **in** (transform/shadow/border) | `0.5s` | `cubic-bezier(.34,1.45,.5,1)` (springy overshoot) |
| Card pop **out** (return to rest) | `0.55s` | `cubic-bezier(.2,.8,.3,1)` |
| Sibling dim (opacity/transform/filter) | `0.4s` | `ease` |
| Theme flip (root bg/color) | `0.45s` | `ease` |
| Nav background on scroll | `0.3s` | `ease` |
| Generic hover (links, buttons, chips) | `0.2s` | `ease` |

> Note: the Cefalo brand spec calls for *calm* motion (no bounce). This personal site intentionally uses a springy pop per the owner's request. If porting under strict brand rules, swap the pop easing to `cubic-bezier(.2,.7,.2,1)` and drop the overshoot.

---

## Screens / Views

It's a single scrolling page. A fixed top **nav** and a **scroll-progress bar** overlay everything. Order of sections:

### Fixed chrome
- **Scroll progress bar:** `position:fixed; top:0; left:0; height:2px; width:<scroll%>;` background `linear-gradient(90deg, var(--ac), #57A11F)`, glow `box-shadow:0 0 12px var(--ac-soft)`, `z-index:60`. Width = `scrollY / (scrollHeight - innerHeight) * 100%`, updated on scroll (rAF-throttled).
- **Nav** (`z-index:50`, fixed, full-width, `backdrop-filter: blur(14px)`): inner row max-width 1240px, `padding:16px 32px`, `display:flex; align-items:center; gap:24px`.
  - Left: logo lockup — three 7px rounded squares (`#57A11F`, `var(--ac)`, `#4D7AAA`) in a row, then `~/` in accent + `tahmid.khan`, JetBrains Mono 600 15px.
  - Center (`flex:1`, centered): nav links (About, Impact, Experience, Leadership, Work, Stack, Contact) — 13.5px 500, color `--text3`, pill padding `8px 14px`; hover → color `--text`, bg `--chip-bg`. Anchor links to section ids.
  - Right: **theme toggle button** (38px circle, 1px `--btn-border`; shows `☀` in dark mode, `☾` in light; hover rotates 18° + accent border) then a **Download CV** button (accent fill, ink text `#060d18`, pill, `padding:10px 18px`, shadow; hover lifts -2px).
  - On scroll (`scrollY > 40`): nav bg becomes `rgba(7,14,26,0.82)` (dark) / `rgba(245,247,250,0.82)` (light), gains hairline bottom border + soft shadow. Above 40px it's transparent.

### Hero (full viewport, `min-height:100vh`)
- **Layer 0:** full-bleed `<canvas>` (the WebGL crystal — see "WebGL hero").
- **Layer 1 (scrims, pointer-events:none):** (a) left-to-right gradient `linear-gradient(90deg, rgba(var(--scrim-rgb),0.94) 0%, 0.7 40%, 0 68%)` so left-aligned text stays legible over the canvas; (b) radial vignette `radial-gradient(120% 95% at 50% 50%, transparent 50%, rgba(var(--scrim-rgb),0.72) 100%)`.
- **Layer 2 (content, max-width 660px, left-aligned, vertically centered):**
  - Status badge (pill, 1px `--card-border`, `--badge-bg`, blur): pulsing green dot (`#57A11F`, `box-shadow:0 0 12px`, opacity pulse 2.4s) + text "Dhaka, BD · open to staff / principal backend roles".
  - H1 "Tahmidur\nRahman Khan" (`<br>` between).
  - Subtitle "Staff Software Engineer — Backend Platforms & Distributed Systems".
  - Body paragraph (see content).
  - Button row: **Email me** (accent fill, ink text, hover lift), **LinkedIn** & **GitHub** (transparent, 1.5px `--btn-border`, hover → accent border + accent text).
  - Hero stat strip: 4-col grid, top hairline border, `padding-top:26px`. Each: big mono number (`clamp(22px,2.6vw,30px)` 700) + label (`11.5px`, `--text3`).
- **Scroll hint (bottom center):** "scroll" + a `↓` that bobs (translateY 0→8px, 1.8s).

### Section 01 — About
- Top hairline border. Eyebrow `01` + H2 "About".
- 2-col grid `1.45fr 1fr`, gap 56px, `align-items:start`:
  - **Left card** (GlassCard, `data-pop-scale="1.10"`): three body paragraphs (bio). Uses `--text2` with `--text`/accent/green `<strong>` highlights.
  - **Right card** (GlassCard, `data-pop-scale="1.10"`): a spec list — each row `display:flex; justify-content:space-between`, hairline bottom border; left = uppercase mono label in accent, right = value in `--text2`.

### Section 02 — Impact
- Eyebrow `02` + H2 "Impact by the numbers".
- 4-col grid, gap 18px. **8 stat cards** with varying `grid-column: span N` (2/2/1/1/1/1/2/2) and varying `min-height` (188/188/160/160/160/160/150/150). Each card: a blurred radial glow blob top-right (`{glow}` color), a big mono number (`{color}`, `{size}`), and a description below in `--text2`. Cards have the focus-on-hover pop.

### Section 03 — Experience
- Eyebrow `03` + H2 "Experience".
- Intro block: company name + dates (mono accent) + a description paragraph (DN Media Group context).
- **Vertical timeline:** a left rail (`2px`, `linear-gradient(180deg, var(--ac), rgba(0,169,220,0.05))`, `padding-left:32px` on container). Each role: a node dot on the rail (`12px` circle, `--bg` fill, 2px accent border, glow) + a GlassCard with role title, dates (mono accent, right-aligned), and a bullet list. Bullets use a 6px accent square marker (no list bullets). 3 roles.

### Section 04 — Leadership & influence
- Eyebrow `04` + H2. 3-col grid, gap 18px, 6 GlassCards. Each: a 40px rounded-square icon tile (`--ac-soft` bg, accent border, a glyph char in mono), title (16px 600), body (13.5px `--text2`).

### Section 05 — Selected work
- Eyebrow `05` + H2 + a one-line note (`--text3`).
- **6 category groups.** Each group: a header row — mono `//` + uppercase category name (`--text2`) + a fading hairline rule that fills remaining width. Then a 3-col grid of project GlassCards: title (16px 600), description (13.5px `--text2`, `flex:1`), and a wrap of mono tag pills (`--tag-bg`/`--tag-border`/`--tag-text`).

### Section 06 — Tech stack
- Eyebrow `06` + H2. 2-col grid, gap 18px, 8 group cards (these are flat cards, **not** pop-on-hover). Each: uppercase mono category label (accent) + a wrap of chips. Chips: `--chip-bg`/`--chip-border`, hover → accent border, `--text`, `--ac-soft` bg, translateY -2px.

### Section 07 — Education & achievements
- Eyebrow `07` + H2. 3-col grid, 3 GlassCards (pop on hover):
  1. Education (degree, dates, university + CGPA with green highlight).
  2. Certifications (bulleted list, accent square markers).
  3. Competitive programming — **green-tinted** card: bg `linear-gradient(160deg, rgba(87,161,31,0.12), rgba(87,161,31,0.02))`, border `rgba(87,161,31,0.25)`, green label + green markers.

### Section 08 — Contact (closing)
- A single dark **navy panel** GlassCard (pops on hover), `border-radius:24px`, border `rgba(0,169,220,0.25)`, bg `linear-gradient(150deg, rgba(0,64,129,0.85), #0a1320)`, `padding:44px`. Decorations: a blurred cyan radial blob top-right; a faint dotted grid masked from top-right. **This panel keeps its own dark colors in both themes** (fixed white/cyan text), since it's a navy hero moment.
  - Eyebrow `08` (color `#5fd0f0`), H2 "Let's build something resilient." (`clamp(24px,3vw,34px)`, white `#f8fbfe`), body (`#bcd0e2`).
  - Button row: **email** (bg `#5fd0f0`, ink text `#06223a`), then **LinkedIn / GitHub / Download CV** (transparent, white 1.5px border, hover → white border+text).

### Footer
- Top hairline border, max-width 1240px, `padding:28px 32px`, space-between. Left: the 3-dot lockup + "© Tahmidur Rahman Khan". Right: "WebGL · Three.js · move your cursor to orbit" in `--text3`.

---

## Interactions & Behavior

### Theme toggle
- Click the nav button → flip `dark`⇄`light`. Implementation writes the full token set (see tables) as inline CSS custom properties on the root element and sets a `data-theme` attribute. Also: dims the ambient background layer to 0.45 opacity in light mode, recolors the nav scroll-state, and **recolors the WebGL crystal** (see below).
- Default theme: **dark**. (Recommend persisting choice to `localStorage` and honoring `prefers-color-scheme` on first load — the prototype always starts dark.)

### Focus-on-hover "pop" (the key interaction — applies to every GlassCard, i.e. `data-tilt`)
On `mouseenter`:
- The hovered card: `transition: transform .5s cubic-bezier(.34,1.45,.5,1), box-shadow .5s ease, border-color .35s ease;` then
  `transform: translateX(-{slide}px) translateY(-{lift}px) scale({focusScale});` — **flat, head-on (no 3D rotation)**, sliding left + lifting up + scaling up so the whole card (text included) grows for focus.
  - `slide = 18 * tiltStrength` px, `lift = 22 * tiltStrength` px.
  - `focusScale`: default `1 + 0.18 * tiltStrength` (≈1.18). **Override per card** via a `data-pop-scale` attribute → `1 + (popScale - 1) * tiltStrength`. The two About cards use `data-pop-scale="1.10"` for a gentler pop.
  - `tiltStrength` is a global multiplier (default 1; prototype exposes 0–1.6).
  - `border-color: var(--ac)`, `box-shadow: 0 70px 130px -26px rgba(0,0,0,0.72), 0 0 75px -8px var(--ac-soft);`, `z-index:6`.
- **Sibling cards in the same `<section>` dim:** `opacity:0.4; transform:scale(0.975); filter:saturate(0.7);` with `transition: transform .45s ease, opacity .4s ease, filter .4s ease;` — this focuses attention on the hovered card.
On `mouseleave`: hovered card returns to rest with the pop-out transition; siblings restore. (Reset transform to `none`, clear inline border/shadow/z-index, restore sibling opacity/transform/filter.)
> Implementation tip: apply the transition **inside** the enter/leave handlers (not once at setup). The prototype hit a bug where the scroll-reveal fallback cleared a card's transition, making the pop jump instantly; re-asserting the transition on enter/leave fixes it. In a framework, drive this with CSS classes (`.is-focused` on the card, `.is-dimmed` on siblings) and you avoid the issue entirely.

### Scroll reveal
- Every block marked for reveal starts `opacity:0; transform:translateY(26px);` and animates to `opacity:1; transform:none` when it enters the viewport (IntersectionObserver, threshold ~0.06, `rootMargin: 0px 0px -4% 0px`). Stagger by `(index % 5) * 50ms`.
- Robustness the prototype added (you can simplify in a clean build): an immediate pass reveals anything already on screen at load; a scroll fallback re-checks; and a final timeout forces any on-screen-but-stalled element visible. With a proper framework + CSS class toggle this reduces to "add `.is-visible` when observed; reveal above-the-fold immediately on mount."

### Hover states (non-card)
- Nav links: color → `--text`, bg → `--chip-bg`.
- Primary buttons (accent fill): `translateY(-2px)` + stronger shadow.
- Secondary buttons (bordered): border-color + text → accent.
- Stack chips: accent border, `--text` color, `--ac-soft` bg, `translateY(-2px)`.

### Cursor parallax (hero crystal)
- The whole window listens to `mousemove`; normalized cursor `(x,y)` in `[-1,1]` eases the camera position each frame (see WebGL). It's the page cursor, not just the canvas.

---

## WebGL hero (Three.js) — exact recipe

**Library:** Three.js r128 (prototype loaded `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`). Any recent Three works; if you upgrade, note `WireframeGeometry`/`IcosahedronGeometry`/`PointsMaterial` APIs are stable.

**Renderer / scene / camera**
- `WebGLRenderer({ canvas, antialias:true })`, `setPixelRatio(min(devicePixelRatio, 2))`.
- `clearColor`: dark `#060d18` / light `#EAEEF3` (matches `--bg`).
- `scene.fog = FogExp2(<bg>, 0.011)`.
- `PerspectiveCamera(55, aspect, 0.1, 400)`, initial `position.z = 74`, always `lookAt(0,0,0)`.
- Resize: size canvas to its client box, update aspect.

**Objects (all added to one `THREE.Group`)**
1. **Core wireframe:** `WireframeGeometry(IcosahedronGeometry(20, 1))` + `LineBasicMaterial`. Dark: color `--ac`, opacity 0.5, `AdditiveBlending`. Light: color `#004081`, opacity 0.85, `NormalBlending`.
2. **Inner solid:** `Mesh(IcosahedronGeometry(13, 0), MeshBasicMaterial)`. Dark: `#004081`, opacity 0.18, additive. Light: `#00A9DC`, opacity 0.07, normal.
3. **Outer wireframe:** `WireframeGeometry(IcosahedronGeometry(30, 1))` + `LineBasicMaterial`. Dark: `#57A11F`, opacity 0.14. Light: `#57A11F`, opacity 0.32. Counter-rotates.
4. **Orbiting particles ("dust"):** 280 points on random spherical shells (radius 24–40), `PointsMaterial({ size:1.7, map:<dotTexture>, transparent, depthWrite:false })`. Dark: color `--ac`, opacity 1, additive. Light: color `#2A6FAE`, opacity 0.9, normal.
   - **Dot texture:** a 64×64 canvas with a radial gradient white→transparent, wrapped in `CanvasTexture` (gives soft round points instead of squares).
- `depthWrite:false` on all transparent materials so they blend cleanly.

**Animation loop (`requestAnimationFrame`)**
- `group.rotation.y += 0.0016; group.rotation.x += 0.0006;`
- `outer.rotation.y -= 0.004; outer.rotation.x += 0.001;` (counter-spin).
- Camera ease toward cursor: `camera.position.x += (mx*22 - camera.position.x)*0.045; camera.position.y += (-my*15 - camera.position.y)*0.045;` then `lookAt(0,0,0)`.

**Theme recolor (do NOT rebuild the scene):** on theme change, set each material's `color`, `opacity`, and `blending` (additive in dark, normal in light), set `material.needsUpdate=true`, and update `renderer.clearColor` + `scene.fog.color`. Accent (`--ac`) also recolors the core lines + dust in dark mode.

**Accent options** (maps the accent enum to hex for the crystal): Cyan `0x00A9DC`, Green `0x57A11F`, Violet `0x8b6df0`.

**Performance / cleanup:** cancel the rAF and remove the `mousemove`/`resize` listeners on unmount; dispose renderer/geometries/materials. Gate the whole thing behind `prefers-reduced-motion` (render one static frame if reduced).

---

## Tweakable parameters (were editor props in the prototype — expose as config or leave as constants)
- `theme`: `'dark' | 'light'` (default dark).
- `accent`: `'Cyan' | 'Green' | 'Violet'` → drives `--ac`, `--ac-soft`, and crystal color (default Cyan).
- `motion`: boolean — master switch for reveal + pop + crystal animation (wire to `prefers-reduced-motion`).
- `tiltStrength`: number 0–1.6 (default 1) — multiplies the pop slide/lift/scale.

---

## Content data
The exact copy, lifted from the prototype. Move this into a typed content module. (Structure shown as JS-ish; convert to your format.)

**Hero**
- Name: `Tahmidur Rahman Khan`
- Subtitle: `Staff Software Engineer — Backend Platforms & Distributed Systems`
- Status badge: `Dhaka, BD · open to staff / principal backend roles`
- Body: `I architect and modernize large-scale backend platforms — event-driven systems, Kubernetes, and cloud-native services on AWS — for a Norwegian media group. I turn legacy monoliths into resilient, observable, high-throughput platforms, and I set the engineering standards teams build on.`
- Links: Email `tahmidkhan37@gmail.com`; LinkedIn `https://www.linkedin.com/in/tahmid-khan`; GitHub `https://github.com/Tahmid12Khan`; CV `https://tahmid12khan.github.io/portfolio/assets/cv.pdf`
- Hero stats: `10× — p99 latency cut`; `7+ yrs — backend platforms`; `30+ — microservices`; `~15k — tx/min peak`

**About — body paragraphs** (with `<strong>` highlights on the bolded terms)
1. `Staff Software Engineer with **7+ years** building large-scale backend platforms and distributed systems for **DN Media Group** through **Cefalo**. I specialize in Java / Spring ecosystems, event-driven architecture, Kubernetes platforms, and cloud-native modernization on AWS.`
2. `I've led platform-wide migrations to **Java 25 / Spring Boot 4**, architected an organization-wide API gateway, replaced a third-party consent SaaS with an in-house platform, and pushed high-traffic system performance up by **10×**. I'm happiest where architecture, performance, and reliability meet.`
3. `My problem-solving foundation comes from competitive programming — an ICPC regional finalist and Codeforces **Candidate Master**. These days I also drive adoption of AI-assisted engineering across teams.`

**About — spec list** (label → value)
- `role` → `Staff Software Engineer`
- `focus` → `Distributed systems · platform eng`
- `cloud` → `AWS (EKS, Lambda, SQS, EventBridge)`
- `langs` → `Java · Python · TypeScript`
- `based` → `Dhaka, BD · hybrid / remote`
- `spoken` → `English (fluent) · Bengali`

**Impact cards** (number, description, grid-span, min-height, font-size, number-color, glow-color)
1. `10×` — "Content-delivery API p99 300 ms → 30 ms, ~50% less compute" — span 2, 188px, 64px, green `#6CAF35`, glow `rgba(87,161,31,0.5)`
2. `~15k/min` — "Transactions sustained at peak on the editorial delivery platform" — span 2, 188px, 48px, `--text`, glow `rgba(0,169,220,0.45)`
3. `500→30ms` — "Consent-check latency after replacing a third-party SaaS" — span 1, 160px, 30px, `--ac`, glow `rgba(0,169,220,0.4)`
4. `30+` — "Microservices migrated to AWS EKS & right-sized" — span 1, 160px, 44px, `--text`, glow `rgba(0,64,129,0.6)`
5. `~20%` — "AWS spend reduced via resource right-sizing" — span 1, 160px, 44px, green `#6CAF35`, glow `rgba(87,161,31,0.4)`
6. `6+` — "Custom API-gateway plugins; onboarding cut days → hours" — span 1, 160px, 44px, `--text`, glow `rgba(0,169,220,0.35)`
7. `20+` — "Services on a reusable CI/CD library & 20+ alerts as code" — span 2, 150px, 44px, `--text`, glow `rgba(0,64,129,0.5)`
8. `13+` — "Services wired with end-to-end distributed tracing" — span 2, 150px, 44px, `--ac`, glow `rgba(0,169,220,0.4)`

**Experience — intro:** Company `Cefalo — engineering for DN Media Group (Norway)`; dates `Jan 2019 — Present · Dhaka, Bangladesh · Hybrid`; description `DN Media Group is a Norwegian media conglomerate (Dagens Næringsliv, TradeWinds, Intrafish, Upstream, Recharge and more). I build and run the backend platforms behind its subscription, identity, content-delivery and analytics systems.`

**Experience — roles** (title, dates, bullets)
1. **Staff Software Engineer** — `Jan 2025 — Present`
   - Architected an organization-wide API gateway — standardized authentication, authorization, rate limiting and caching fronting ~20 microservices; new-API onboarding cut from days to hours.
   - Led Java 25 / Spring Boot 4 modernization of the content-delivery platform; tuned Redis, caching and GC to take p99 latency from 300 ms → 30 ms (10×) at ~15k tx/min with ~50% less compute.
   - Replaced a third-party consent SaaS with an in-house GDPR consent platform — consent-check latency 500 ms → 30 ms, with a zero-downtime migration of millions of records.
   - Authored an org-standard Java service template with machine-enforced architecture and quality gates, adopted as the baseline for new services.
   - Drove AI-assisted engineering adoption and acted as technical mentor across cross-functional teams.
2. **Senior Software Engineer** — `Jan 2022 — Dec 2024`
   - Re-architected the subscription stack into microservices (Spring Boot, Django, Vue, Express); served as primary technical liaison with Oslo stakeholders.
   - Replaced synchronous user-data sync with an asynchronous event-driven pipeline (SQS, EventBridge, Lambda, RabbitMQ), eliminating timeout and retry bugs.
   - Migrated 30+ services to AWS EKS with autoscaling and reduced AWS spend ~20% through resource right-sizing.
   - Authored the organization's reusable CI/CD library, standardizing pipelines across 20+ services; integrated OpenTelemetry tracing across 13+ services.
3. **Software Engineer · Associate · Trainee** — `Jan 2019 — Dec 2021`
   - Built subscription-stack microservices and authored Helm charts for the EKS migration.
   - Modernized legacy Spring / Java 7 → Spring Boot 2 / Java 11, reducing code size and improving quality.
   - Built an RSS 2.0 feed system and newsletter-distribution APIs powering editorial distribution.
   - Set up Jenkins / OpenShift automated testing pipelines, cutting manual QA.

**Leadership** (glyph, title, body)
- `◆` Platform ownership — "Sole or primary owner of organization-wide systems other teams build on: the API gateway (~20 services), the enforced Java service template, shared auth / subscription SDKs, and the event & analytics data-contract registry."
- `↑` Modernization leadership — "Led the Java 25 / Spring Boot 4 migration program and the on-prem / OpenShift → AWS cloud migrations across the service fleet — coordinating cutovers without downtime."
- `§` Standards & mentoring — "Set engineering standards — architecture rules, CI/CD, observability, security — codified so humans and AI agents can't bypass them. Mentors junior and mid-level engineers and has led multiple teams."
- `↔` Stakeholder liaison — "Primary technical point-of-contact with Oslo-based product and management stakeholders, translating business goals into platform architecture."
- `∗` AI-adoption coach — "Drives adoption of agentic / AI-assisted engineering across teams — applying it to large-scale migrations, code modernization, contract verification and onboarding."
- `∑` Early leadership — "At University of Dhaka: organized departmental programming contests (×2), trained juniors in algorithms & data structures, and managed project teams of 4 to 32 members."

**Selected work** — note: "Project names are withheld; each card describes what the system does, the role I played, and the outcome." 6 groups:
- **Platform & edge:**
  - Organization-wide API gateway platform — "Centralized edge auth, authorization, rate limiting, caching and observability fronting ~20 microservices. Built 6+ custom plugins — Sentinel-aware distributed rate limiting, bot protection, CORS hardening, resolvers, cache-control — with a full unit / integration / load test pyramid." — tags: Kong, Lua, Redis Sentinel, OpenTelemetry, k6
  - Org-standard Java service template — "The reusable scaffold every new JVM service is generated from, with machine-enforced standards (architecture-layering tests, formatting, commit gates), a virtual-thread HTTP client, structured logging and RFC 7807 errors — so the whole org starts from a hardened baseline." — tags: Java 25, Spring Boot 4, Gradle 9, ArchUnit
  - Edge reverse-proxy & CDN migration — "Moved subscription, order-flow and editorial traffic from on-prem to AWS across 8+ publications with zero-downtime cutovers, and consolidated three legacy image services onto a managed CDN image optimizer — ending recurring traffic-scaling incidents." — tags: Varnish VCL, Fastly, AWS
- **Performance & modernization:**
  - High-traffic content-delivery API — "Led the Java 25 / Spring Boot 4 / Jackson 3 migration and tuned the hot path (Redis access, cache TTLs, GC). Result: p99 latency 300 ms → 30 ms (10×), ~50% less compute, sustaining ~15k transactions/minute at peak." — tags: Java 25, Spring Boot 4, Redis, Fastly
  - In-house GDPR consent platform — "Replaced a third-party consent SaaS dependency: chunked stream-based backfill of millions of consent records with throttling, async deletion via RabbitMQ, and JPA-audited soft-delete for right-to-erasure. Result: consent-check 500 ms → 30 ms, zero downtime." — tags: Spring Boot 4, RabbitMQ, JPA, GDPR
- **Identity & subscription:**
  - Identity & access management service — "SSO, login / session / refresh and cross-system user provisioning (incl. a SCIM 2.0 design) with a RabbitMQ event pipeline across 10 lifecycle events, serving 7+ publications. Owned and hardened over 5+ years — including a production memory-leak fix." — tags: Java 21, Spring Boot 3.5, Spring Security, RabbitMQ
  - Multi-tenant subscription portals & checkout — "Many publication brands served from single codebases: self-service account & billing, B2B corporate seat management, and multi-step checkout across several payment rails — with OpenTelemetry tracing and Redis caching on AWS EKS." — tags: Django 5, Vue 3, Redis, AWS EKS
  - Org-wide auth / subscription client SDK — "A contract-stable, semver-disciplined library consumed by every frontend. Standardized resilient HTTP (idempotent retry, trace-id propagation, secret-redacting logging) and hardened cross-origin behavior by default." — tags: Node 22, axios, Jest
- **Event-driven & data:**
  - Event-driven integration pipelines — "Async user-sync and idempotent product-sync across 8+ publications using an SQS + DLQ backpressure pattern and RabbitMQ topologies — plus retrofitting tracing and GDPR deletion into a decade-old Spring monolith without interruption." — tags: RabbitMQ, AWS SQS, EventBridge, Lambda
  - Event & analytics data-contract registry — "Authored the organization's versioned JSON-Schema contracts governing analytics events and inter-service messages, with a backward-compatibility policy and an LLM-backed contract verifier — consumed downstream by the data platform (warehouse / dbt / dashboards)." — tags: JSON Schema, Python, CI gates
- **Observability & infrastructure:**
  - Observability-as-code — "20+ alerts, custom dashboards and severity-routed alerting defined as code in Elastic Cloud, plus OpenTelemetry distributed tracing across 13+ services — turning previously blind systems into measurable ones." — tags: TypeScript, Elastic, OpenTelemetry
  - GitOps & CI/CD standardization — "Authored a reusable CI/CD library used across 20+ services, onboarded 15+ GitOps applications, and right-sized CPU / memory across 30+ EKS services — removing pipeline drift and reclaiming capacity (~20% cost)." — tags: GitHub Actions, ArgoCD, Kubernetes
- **R&D & side projects:**
  - AI-powered applicant tracking system — "Built end-to-end as sole backend author: async vector store + OpenAI embeddings, schema extraction, weighted scoring, a RabbitMQ pipeline, PII redaction, and Terraform-provisioned infrastructure." — tags: FastAPI, ChromaDB, OpenAI, Terraform
  - Hybrid + RAG search service — "Semantic search with Reciprocal Rank Fusion over an editorial corpus, plus a retrieval-augmented-generation endpoint with streaming LLM responses." — tags: Spring Boot, Elasticsearch, OpenAI
  - Request-time edge rule engine — "A visual decision-graph platform with a high-throughput proxy that gates and transforms live HTTP responses (paywalls, content truncation) at a sub-30 ms overhead budget, with a hard fail-open guarantee. Written in Rust." — tags: Rust, axum, PostgreSQL, React Flow

**Tech stack** (category → items)
- languages → Java, Python, TypeScript, JavaScript, SQL, Lua, C++
- backend → Spring Boot, Spring Data JPA, Django, Node / Express, FastAPI
- cloud & platform → AWS (EKS, Lambda, SQS, EventBridge, API GW, RDS, S3), Kubernetes, OpenShift, Docker, Terraform, ArgoCD
- gateway & edge → Kong (Lua plugins), Fastly, Varnish, Redis (Sentinel)
- event-driven → RabbitMQ, AWS SQS, EventBridge, Virtual threads
- observability → OpenTelemetry, Elastic / Kibana, Logback / MDC
- data & search → MySQL, PostgreSQL, Elasticsearch, OpenSearch, Redis
- ci/cd & frontend → GitHub Actions, Jenkins, Vue / Nuxt 3, AI: Claude Code, Cursor, Copilot

**Education & achievements**
- Education: `B.Sc. in Software Engineering`, `2016 — 2019`, `University of Dhaka · CGPA 3.86 / 4.00`
- Certifications: `AWS Cloud Quest: Cloud Practitioner`; `HackerRank — Problem Solving (Advanced), REST API (Intermediate)`; `LinkedIn — Microservices Design Patterns, Kubernetes, Advanced Python & SQL`
- Competitive programming: `16th ICPC Asia Dhaka Regional 2018–19 (onsite, team DU_Retribution)`; `CM Codeforces — Candidate Master (max rating 1935)`; `1873 CodeChef — max rating`; `∑ Set original contest problems · judged & coached contestants`

**Contact:** H2 `Let's build something resilient.`; body `Open to staff / principal backend & platform roles. The fastest way to reach me is email.`; same four links as hero.

**Footer:** `© Tahmidur Rahman Khan` · `WebGL · Three.js · move your cursor to orbit`

---

## Assets
- **Fonts (CDN):** Inter (`https://rsms.me/inter/inter.css`), JetBrains Mono (Google Fonts).
- **Three.js (CDN):** r128 (see WebGL section) — or add as an npm dep (`three`) in a real build.
- **Logo:** there is no image logo — it's the CSS three-dot lockup (`#57A11F` / accent / `#4D7AAA`) + the `~/tahmid.khan` wordmark. Recreate in markup.
- **Icons:** the leadership tiles use plain Unicode glyphs (`◆ ↑ § ↔ ∗ ∑`). If you want a proper icon set, the Cefalo system recommends **Lucide** (1.5–2px monoline) — swap these glyphs for Lucide icons of similar meaning.
- **No bitmap images / photography** are used anywhere in this design.
- **CV PDF:** linked at `https://tahmid12khan.github.io/portfolio/assets/cv.pdf` (already in the user's existing repo).

## Files in this bundle
- `Portfolio Core.dc.html` — the full design reference (markup + logic + token system + Three.js scene). Read it alongside this README for any detail not captured above. Remember: it's a reference prototype in a proprietary runtime, **not** runnable as-is.

## Notes on brand alignment
This site is derived from the **Cefalo Design System** palette (Navy `#004081`, Cyan `#00A9DC`, Green `#57A11F`) and type (Inter + JetBrains Mono), but it is a **personal** portfolio and deliberately diverges from Cefalo's flat/light house style: it's dark-first, uses glass surfaces, glow, a springy hover pop, and a 3D WebGL hero — none of which are part of the Cefalo brand (which is flat, calm-motion, no glassmorphism, no 3D). If this ever needs to read as on-brand Cefalo, the changes would be: light/Paper backgrounds, remove glass/glow, calm 150–220ms ease (no overshoot), and drop or heavily tone down the WebGL hero. Keep that distinction in mind — don't treat the Cefalo brand facts as facts about the site owner.
