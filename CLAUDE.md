# Gommies Brand Site — Repo Guide

Single-page, buildless brand website for **Gommies** — AI-powered social study platform for Indian students in Classes 8–12.

## Stack
- Hand-written HTML5, single `styles.css`, vanilla JS modules
- Three.js 0.160 via importmap (CDN)
- GSAP 3 + ScrollTrigger via CDN
- Google Fonts: Fredoka (display) + DM Sans (body)
- No bundler, no package manager. `python3 -m http.server` to preview.

## Palette (CSS variables)
- `--teal: #0D9488` — primary
- `--orange: #C2410C` — accent (sparingly: CTAs, stat pills)
- `--cream: #FEF3EC` — signature warm surface
- `--ink: #1A1A1A` — text
- `--paper: #F7F7F5` — bg

## Typography
- Display / logo / headlines: **Fredoka 700** (rounded, friendly)
- Body / UI: **DM Sans** 400 / 500 / 700 + italic
- Never a third family.

## Voice
- Talk to one student, second person. Lowercase headlines okay.
- Open with the moment, not the product.
- Every claim backed by a specific number with a source pill.
- No "leverage / empower / unlock / revolutionise."

## Sections (single-page vertical)
00 Preloader · 01 Hero · 02 Problem · 03 Study Circles · 04 AI Priority · 05 UI Showcase · 06 Validation · 07 Market · 08 Business Model · 09 Closing

Each section: full-bleed Three.js canvas behind layered HTML, fixed left-side nav dots.

## Scene contract (non-negotiable)
Every scene factory returns:
```js
{
  init(),         // build geometry/materials, append renderer
  animate(time),  // called by global RAF
  dispose(),      // destroy meshes/materials/renderer
  animateIn?()    // optional entrance via ScrollTrigger
}
```
Registered in `sceneConfigs` in `app.js`. Lazy-loaded via `IntersectionObserver` (200px rootMargin), disposed when scrolled far out of view.

## Performance budget
- FCP < 1.5s on 4G
- App JS payload < 80KB (excluding CDN)
- 60fps animations. One global RAF. Pause when tab hidden.
- PNG only for bear/logo; everything else inline SVG.

## File layout
```
gommies-site/
├── index.html
├── styles.css
├── bear.png  logo.png
└── js/
    ├── app.js          orchestrator
    ├── noise.js        shared util
    ├── scenes1.js      preloader, hero, problem
    ├── scenes2.js      circles, priority, phone
    ├── scenes3.js      validation, market, business
    └── scenes4.js      closing
```
