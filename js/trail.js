/* ============================================================
   AURELIA TRAVEL v2 — trail.js — "WANDER TRAIL"
   Cursor image trail: waving the pointer across a section
   scatters destination postcards that pop in with a spring,
   linger, then shrink away. Inspired by the 21st.dev
   "Image Trail" component, hand-ported to vanilla JS + GSAP.

   Upgrades over the source component:
   · distance-based spawning (feels planted, not sprayed)
   · postcard cards with destination names that are real,
     clickable links to the destination detail page
   · hard cap on live nodes + GPU-friendly transforms
   · desktop-only; silently disabled for touch / reduced motion
   ============================================================ */

const mqFine = window.matchMedia('(hover:hover) and (pointer:fine)');

const SPAWN_DIST   = 120;   /* px of travel before a new card appears */
const SPAWN_MS     = 150;   /* and never faster than this */
const MAX_ALIVE    = 8;
const HOLD_S       = 0.55;  /* linger between pop-in and shrink-out */
const ROT_RANGE    = 15;    /* ±deg random tilt */

export function initTrail(root, items, { reduced = false, hasGSAP = false } = {}){
  if (!root || !items.length) return;
  if (reduced || !hasGSAP || !mqFine.matches) return;

  let index = 0, zTop = 1;
  let lx = -1e4, ly = -1e4, lt = 0;
  const alive = [];

  const spawn = (x, y) => {
    const it = items[index];
    index = (index + 1) % items.length;

    const card = document.createElement('a');
    card.className = 'wtrail-card';
    card.href = it.href;
    card.tabIndex = -1;
    card.setAttribute('aria-hidden', 'true');
    card.draggable = false;
    card.style.zIndex = ++zTop;

    const rot = (Math.random() - 0.5) * ROT_RANGE * 2;
    card.innerHTML =
      `<img src="${it.src}" alt="" draggable="false">` +
      `<span>${it.name}</span>`;
    root.appendChild(card);
    root.classList.add('used');

    gsap.set(card, { x, y: y + 20, xPercent: -50, yPercent: -50,
                     rotation: rot - 8, scale: .4, autoAlpha: 0 });
    const rec = { card, tl: null };
    rec.tl = gsap.timeline({ onComplete(){
      card.remove();
      const k = alive.indexOf(rec); if (k > -1) alive.splice(k, 1);
    }});
    rec.tl.to(card, { scale: 1, autoAlpha: 1, y, rotation: rot,
                      duration: .55, ease: 'back.out(2.4)' })
          .to(card, { scale: .2, autoAlpha: 0, duration: .5,
                      ease: 'power2.in' }, `+=${HOLD_S}`);

    alive.push(rec);
    if (alive.length > MAX_ALIVE){
      const oldest = alive[0];
      oldest.tl.progress(1).kill();
      oldest.card.remove();
      alive.shift();
    }
  };

  root.addEventListener('pointermove', e => {
    const r = root.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const dx = x - lx, dy = y - ly;
    const now = performance.now();
    if (dx * dx + dy * dy < SPAWN_DIST * SPAWN_DIST) return;
    if (now - lt < SPAWN_MS) return;
    lx = x; ly = y; lt = now;
    spawn(x, y);
  }, { passive: true });

  /* a little burst of joy on press */
  root.addEventListener('pointerdown', e => {
    const r = root.getBoundingClientRect();
    spawn(e.clientX - r.left, e.clientY - r.top);
  }, { passive: true });
}
