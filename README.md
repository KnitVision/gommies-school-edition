# gommies — brand site

The official single-page brand website for **Gommies** — an AI-powered social study platform for Indian students in Classes 8–12.

Built from `gommies_brief.pdf` (v1.0 · IIIT Hyderabad · Startup Aid 2026).

## Stack

Buildless. No bundler, no npm, no framework.

- Hand-written HTML5
- One `styles.css` with CSS custom properties
- Vanilla JS modules
- [Three.js](https://threejs.org/) 0.160 via import map (CDN)
- [GSAP](https://gsap.com/) 3 + ScrollTrigger via CDN
- Google Fonts: **Fredoka** (display) + **DM Sans** (body)

## Run locally

```bash
python3 -m http.server 5173
```

Then open <http://localhost:5173>.

Any static server works — no build step. Drop the folder on Vercel / Netlify / GitHub Pages and it ships.

## File layout

```
gommiessite/
├── index.html         single entry point — all sections
├── styles.css         palette, type, layout, responsive
├── CLAUDE.md          repo guide for future Claude sessions
├── README.md          you are here
├── bear.png           mascot — preloader, hero, closing
├── logo.png           wordmark icon
├── gommies_brief.pdf  source brief
└── js/
    ├── app.js         orchestrator: preloader, lazy mount, RAF, nav, reveals
    ├── noise.js       shared three.js utilities + palette
    ├── scenes1.js     preloader · hero · problem
    ├── scenes2.js     circles · priority · showcase
    ├── scenes3.js     validation · market · business
    └── scenes4.js     closing
```

## Sections

00 Preloader · 01 Hero · 02 Problem · 03 Study Circles · 04 AI Priority · 05 Product Showcase · 06 Validation · 07 Market · 08 Business Model · 09 Closing

Single-page vertical scroll. Each section has a full-bleed Three.js canvas behind layered HTML. Fixed left-side dot nav for jump navigation. Pill-shaped topbar.

## Brand

| Token | Value | Use |
|---|---|---|
| `--teal` | `#0D9488` | primary — trust, focus |
| `--orange` | `#C2410C` | accent — CTAs, stat pills |
| `--cream` | `#FEF3EC` | signature warm surface |
| `--ink` | `#1A1A1A` | text |
| `--paper` | `#F7F7F5` | bg |

Typography: **Fredoka 700** for display/logo, **DM Sans** 400/500/700 + italic for body. Never a third family.

## Scene contract

Every Three.js scene factory in `js/scenes*.js` returns:

```js
{
  init(),         // build geometry/materials, append renderer
  animate(time),  // called by the global RAF loop
  dispose(),      // destroy meshes/materials/renderer
  animateIn?()    // optional entrance via ScrollTrigger
}
```

Registered in `sceneConfigs` inside `js/app.js`. Scenes are lazy-mounted via `IntersectionObserver` (200px rootMargin) and disposed when scrolled far out of view (>2.5× viewport away). One global RAF, paused when the tab is hidden.

## Performance budget

- FCP < 1.5s on 4G (preloader hides any slower paint)
- App JS payload < 80KB (CDN libs excluded)
- 60fps animations
- PNG only for bear/logo; everything else inline SVG

## Voice

Talk to **one student**, second person. Lowercase headlines okay. Open with the moment, not the product. Every claim has a number with a source pill. No "leverage / empower / unlock / revolutionise."

## Deploy

```bash
# Vercel
vercel

# Netlify
netlify deploy --prod --dir .

# GitHub Pages: push to a gh-pages branch
```

## License

© 2026 gommies labs. All rights reserved.
