// gommies — orchestrator
import { createPreloaderScene, createHeroScene, createProblemScene } from './scenes1.js';
import { createCirclesScene, createPriorityScene, createShowcaseScene } from './scenes2.js';
import { createValidationScene, createMarketScene, createBusinessScene } from './scenes3.js';
import { createClosingScene } from './scenes4.js';

const sceneConfigs = {
  hero:       { factory: createHeroScene },
  problem:    { factory: createProblemScene },
  circles:    { factory: createCirclesScene },
  priority:   { factory: createPriorityScene },
  showcase:   { factory: createShowcaseScene },
  validation: { factory: createValidationScene },
  market:     { factory: createMarketScene },
  business:   { factory: createBusinessScene },
  closing:    { factory: createClosingScene },
};

const instances = new Map();
let preloaderScene = null;
let rafId = 0;
let visible = true;

function tick(t) {
  if (!visible) return;
  preloaderScene?.animate?.(t);
  instances.forEach(inst => inst.alive && inst.scene.animate?.(t));
  rafId = requestAnimationFrame(tick);
}

document.addEventListener('visibilitychange', () => {
  visible = !document.hidden;
  if (visible && !rafId) rafId = requestAnimationFrame(tick);
  else if (!visible) { cancelAnimationFrame(rafId); rafId = 0; }
});

// --- Preloader ---
function bootPreloader() {
  const pre = document.getElementById('preloader');
  const fill = document.getElementById('preloader-fill');
  const pct = document.getElementById('preloader-pct');
  const canvas = document.getElementById('preloader-canvas');
  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:absolute;inset:0;';
  canvas.replaceWith(wrap);

  preloaderScene = createPreloaderScene(wrap);
  preloaderScene.init();

  let progress = 0;
  const start = performance.now();
  const minTime = 900;
  function step() {
    const elapsed = performance.now() - start;
    progress = Math.min(100, (elapsed / minTime) * 100);
    fill.style.width = progress + '%';
    pct.textContent = Math.round(progress) + '%';
    if (progress < 100) requestAnimationFrame(step);
    else finish();
  }
  function finish() {
    setTimeout(() => {
      pre.classList.add('hide');
      setTimeout(() => {
        pre.remove();
        preloaderScene?.dispose();
        preloaderScene = null;
        revealHero();
      }, 700);
    }, 150);
  }
  if (document.readyState === 'complete') step();
  else window.addEventListener('load', step, { once: true });
}

function revealHero() {
  const hero = document.querySelector('#hero');
  if (!hero) return;
  if (window.gsap) {
    gsap.from('#hero .eyebrow, #hero .display, #hero .lead, #hero .hero-cta, #hero .hero-trust', {
      y: 24, opacity: 0, duration: 0.85, ease: 'power3.out', stagger: 0.08
    });
    gsap.from('#hero .hero-bear img', { y: 30, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.1 });
    gsap.from('#hero .hero-bubble', { opacity: 0, y: 10, duration: 0.7, delay: 0.55 });
  }
}

// --- Lazy scene mount via IntersectionObserver ---
function mountScenes() {
  const sections = document.querySelectorAll('section[data-section]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.dataset.section;
      const cfg = sceneConfigs[id];
      if (!cfg) return;
      const wrap = entry.target.querySelector('.canvas-wrap');
      if (!wrap) return;
      if (entry.isIntersecting) {
        if (!instances.has(id)) {
          const scene = cfg.factory(wrap);
          scene.init();
          instances.set(id, { scene, alive: true });
        } else {
          instances.get(id).alive = true;
        }
      } else {
        // Dispose far-away scenes to free GPU memory
        const inst = instances.get(id);
        if (inst) {
          const rect = entry.boundingClientRect;
          const far = Math.abs(rect.top) > window.innerHeight * 2.5;
          if (far) {
            inst.scene.dispose();
            instances.delete(id);
          } else {
            inst.alive = false;
          }
        }
      }
    });
  }, { rootMargin: '200px 0px 200px 0px', threshold: 0 });

  sections.forEach(s => io.observe(s));
}

// --- Dot nav active state ---
function wireNav() {
  const dots = document.querySelectorAll('.dotnav a');
  const map = new Map();
  dots.forEach(d => map.set(d.dataset.target, d));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        dots.forEach(d => d.classList.remove('active'));
        map.get(e.target.id)?.classList.add('active');
      }
    });
  }, { threshold: 0.45 });
  document.querySelectorAll('section[data-section]').forEach(s => io.observe(s));
}

// --- Scroll-driven reveals + counters ---
function wireReveals() {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // Section heads, cards, etc.
  const targets = document.querySelectorAll(
    '.section-head, .prob-card, .tier, .stat, .market-ring, .phone, .quotes blockquote, .pull-quote, .check-list li, .metric-row > div, .unit-econ > div, .closing-grid > *'
  );
  targets.forEach(el => {
    gsap.fromTo(el,
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      }
    );
  });

  // Counter animations
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = +el.dataset.count;
    const obj = { v: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 85%',
      onEnter: () => {
        gsap.to(obj, {
          v: target, duration: 1.4, ease: 'power2.out',
          onUpdate: () => { el.textContent = Math.round(obj.v); }
        });
      },
      once: true
    });
  });
}

// --- Live mock timer ticking down ---
function liveTimers() {
  const min = document.getElementById('t-min');
  const sec = document.getElementById('t-sec');
  if (!min || !sec) return;
  let m = 24, s = 17;
  setInterval(() => {
    s--; if (s < 0) { s = 59; m--; }
    if (m < 0) { m = 24; s = 17; }
    min.textContent = String(m).padStart(2, '0');
    sec.textContent = String(s).padStart(2, '0');
  }, 1000);
}

// --- Smooth in-page links (browser handles; ensure focus) ---
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href').slice(1);
  const el = document.getElementById(id);
  if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
});

// --- Boot ---
bootPreloader();
mountScenes();
wireNav();
wireReveals();
liveTimers();
rafId = requestAnimationFrame(tick);
