/* ============================================================
   AURELIA TRAVEL v2 — home.js (hero, carousel, journey, planner, map)
   ============================================================ */
import { reduced, hasGSAP, paintSavedUI, toast } from './main.js';
import { DESTINATIONS, COLLECTIONS, JOURNEY_AMALFI, TRAVEL_STYLES, money, byId } from './data.js';
import { initWorldMap } from './map.js';
import { initElastic } from './elastic.js';
import { initTrail } from './trail.js';

const $ = (s, c=document)=> c.querySelector(s);
const $$ = (s, c=document)=> [...c.querySelectorAll(s)];
const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

/* ================= HERO ================= */
function initHero(){
  const stage = $('.hero-stage');
  if (!stage) return;

  if (!reduced && hasGSAP){
    /* load intro */
    gsap.set('.hero-title .h-line > span', { yPercent:114 });
    const intro = gsap.timeline({ defaults:{ ease:'power4.out' } });
    intro
      .fromTo('.hero-bg', { scale:1.14 }, { scale:1.04, duration:2, ease:'power3.out' }, 0)
      .fromTo('.hero-inner .micro', { y:16, opacity:0 }, { y:0, opacity:1, duration:.8, stagger:.1 }, .5)
      .to('.hero-title .h-line > span', { yPercent:0, duration:1.2, stagger:.1 }, .6)
      .fromTo('.hero-copy', { y:20, opacity:0 }, { y:0, opacity:1, duration:.9 }, 1.05)
      .fromTo('.hero-ctas', { y:20, opacity:0 }, { y:0, opacity:1, duration:.9 }, 1.2)
      .fromTo('.hero-loc, .hero-scroll', { opacity:0 }, { opacity:1, duration:.9 }, 1.35);

    if (window.ScrollTrigger){
      const tl = gsap.timeline({
        scrollTrigger:{ trigger:'.hero', start:'top top', end:'bottom top', scrub:.8 }
      });
      tl.to('.hero-bg', { scale:1.12, ease:'none' }, 0)
        .to('.hero-inner', { yPercent:-16, opacity:0, ease:'none' }, 0)
        .to('.hero-loc, .hero-scroll', { opacity:0, ease:'none' }, 0);
    }
  }

  /* cursor parallax */
  if (!reduced && fine && hasGSAP){
    const layers = $$('[data-px]', stage).map(el=>({
      el, f: parseFloat(el.dataset.px),
      x: gsap.quickTo(el, 'x', { duration:1.4, ease:'power3' }),
      y: gsap.quickTo(el, 'y', { duration:1.4, ease:'power3' }),
    }));
    stage.addEventListener('pointermove', (e)=>{
      const r = stage.getBoundingClientRect();
      const nx = (e.clientX - r.left)/r.width - .5;
      const ny = (e.clientY - r.top)/r.height - .5;
      layers.forEach(l=>{ l.x(-nx * l.f); l.y(-ny * l.f * .55); });
    }, { passive:true });
    stage.addEventListener('pointerleave', ()=> layers.forEach(l=>{ l.x(0); l.y(0); }));
  }
}

/* ================= DESTINATION CAROUSEL ================= */
function initRail(){
  const rail = $('[data-rail]');
  if (!rail) return;
  const cards = $$('.dcard', rail);
  const prev = $('[data-rail-prev]'), next = $('[data-rail-next]');
  const prog = $('.rail-progress i');
  let vel = 0, lastX = 0, dragging = false, moved = 0, raf = null;

  const gap = ()=> parseFloat(getComputedStyle(rail).gap) || 20;
  const step = ()=> cards[0].offsetWidth + gap();

  const updateUI = ()=>{
    const max = rail.scrollWidth - rail.clientWidth;
    if (prog) prog.style.transform = `scaleX(${max > 0 ? rail.scrollLeft/max : 0})`;
    if (prev) prev.disabled = rail.scrollLeft <= 4;
    if (next) next.disabled = rail.scrollLeft >= max - 4;
    /* active scale: card nearest center */
    const mid = rail.scrollLeft + rail.clientWidth * .42;
    cards.forEach(c=>{
      const cm = c.offsetLeft + c.offsetWidth/2;
      c.classList.toggle('in-view', Math.abs(cm - mid) < c.offsetWidth * .6);
    });
  };
  rail.addEventListener('scroll', ()=> requestAnimationFrame(updateUI), { passive:true });

  /* momentum drag */
  const momentum = ()=>{
    vel *= .935;
    rail.scrollLeft -= vel;
    if (Math.abs(vel) > .4){ raf = requestAnimationFrame(momentum); }
    else { raf = null; rail.style.scrollSnapType = ''; rail.classList.remove('dragging'); }
  };
  rail.addEventListener('pointerdown', (e)=>{
    dragging = true; moved = 0; vel = 0; lastX = e.clientX;
    rail.classList.add('dragging');
    rail.setPointerCapture(e.pointerId);
    if (raf){ cancelAnimationFrame(raf); raf = null; }
  });
  rail.addEventListener('pointermove', (e)=>{
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    vel = dx;
    moved += Math.abs(dx);
    rail.scrollLeft -= dx;
  });
  const end = ()=>{
    if (!dragging) return;
    dragging = false;
    if (Math.abs(vel) > 2) raf = requestAnimationFrame(momentum);
    else { rail.style.scrollSnapType = ''; rail.classList.remove('dragging'); }
  };
  rail.addEventListener('pointerup', end);
  rail.addEventListener('pointercancel', end);
  rail.addEventListener('click', (e)=>{ if (moved > 8){ e.preventDefault(); e.stopPropagation(); } }, true);

  const go = (dir)=>{
    rail.style.scrollSnapType = '';
    const target = rail.scrollLeft + dir * step() * .92;
    const max = rail.scrollWidth - rail.clientWidth;
    const clamped = Math.max(0, Math.min(max, target));
    if (hasGSAP && !reduced){
      const obj = { v: rail.scrollLeft };
      gsap.to(obj, { v: clamped, duration:.9, ease:'power3.out', onUpdate(){ rail.scrollLeft = obj.v; },
        onComplete(){ rail.style.scrollSnapType = ''; } });
    } else rail.scrollTo({ left: clamped, behavior:'smooth' });
  };
  prev?.addEventListener('click', ()=> go(-1));
  next?.addEventListener('click', ()=> go(1));

  window.addEventListener('resize', updateUI);
  updateUI();
  setTimeout(updateUI, 400);
}

/* ================= FEATURED JOURNEY (scroll story) ================= */
function initJourney(){
  const root = $('[data-journey]');
  if (!root) return;
  const imgs = $$('.journey-visual-sticky img', root);
  const days = $$('.jday', root);
  const dayLabel = $('.jv-day', root);
  const bar = $('.jrail-progress', root);

  const set = (i)=>{
    imgs.forEach((img, ii)=> img.classList.toggle('show', ii === i));
    days.forEach((d, ii)=> d.classList.toggle('active', ii === i));
    if (dayLabel) dayLabel.textContent = days[i]?.dataset.day || '';
    if (bar) bar.style.height = ((i+1)/days.length * 100) + '%';
  };
  days.forEach((d, i)=>{
    new IntersectionObserver(([en])=>{
      if (en.isIntersecting) set(i);
    }, { rootMargin:'-42% 0px -42% 0px' }).observe(d);
  });
  set(0);
}

/* ================= PLANNER (home mini form) ================= */
function initPlanner(){
  const form = $('[data-planner]');
  if (!form) return;
  const state = { dest:'', style:'' };

  /* destination select */
  const sel = form.querySelector('select[data-p="dest"]');
  sel.innerHTML = '<option value="" selected>SELECT A DESTINATION</option>' +
    DESTINATIONS.map(d=> `<option value="${d.id}">${d.country} — ${d.name}</option>`).join('');
  sel.addEventListener('change', ()=> state.dest = sel.value);

  /* style pills */
  $$('.pf-pill', form).forEach(p=> p.addEventListener('click', ()=>{
    $$('.pf-pill', form).forEach(x=> x.setAttribute('aria-pressed','false'));
    p.setAttribute('aria-pressed','true');
    state.style = p.dataset.style;
  }));

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const month = form.querySelector('select[data-p="when"]').value;
    const trav = form.querySelector('select[data-p="travelers"]').value;
    if (!state.dest){ toast('Choose a destination first ✦'); sel.focus(); return; }
    if (!state.style){ toast('Pick a travel style to continue'); return; }
    const q = new URLSearchParams({ dest: state.dest, style: state.style });
    if (month) q.set('when', month);
    if (trav) q.set('travelers', trav);
    location.href = 'booking.html?' + q.toString();
  });
}

/* ================= WORLD MAP (home section) ================= */
initHero();
initRail();
initJourney();
initPlanner();
initElastic();
initTrail(document.querySelector('[data-trail]'),
  DESTINATIONS.map(d => ({ src: d.img, name: d.name, href: 'detail.html?id=' + d.id })),
  { reduced, hasGSAP });
initWorldMap(document.querySelector('[data-wmap]'));
paintSavedUI();
