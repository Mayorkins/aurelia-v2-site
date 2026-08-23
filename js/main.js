/* ============================================================
   AURELIA TRAVEL v2 — main.js (shared chrome + motion)
   ============================================================ */
import { DESTINATIONS, byId, money } from './data.js';

const reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
export const reduced = reducedMQ.matches;
if (reduced) document.documentElement.classList.add('reduced');
document.documentElement.classList.remove('no-js');

export const hasGSAP = typeof window.gsap !== 'undefined';
if (!hasGSAP) document.documentElement.classList.add('no-gsap');

let lenis = null;
export function getLenis(){ return lenis; }

/* ---------------- smooth scroll ---------------- */
function initLenis(){
  if (reduced || typeof window.Lenis === 'undefined') return;
  lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
  if (hasGSAP && window.ScrollTrigger){
    lenis.on('scroll', window.ScrollTrigger.update);
    window.gsap.ticker.add((t)=> lenis.raf(t * 1000));
    window.gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (t)=>{ lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
}

/* ---------------- nav ---------------- */
function initNav(){
  const nav = document.getElementById('nav');
  if (!nav) return;
  const onScroll = ()=> nav.classList.toggle('scrolled', (lenis ? lenis.scroll : window.scrollY) > 50);
  if (lenis) lenis.on('scroll', onScroll);
  window.addEventListener('scroll', onScroll, { passive:true });
  onScroll();
}

/* ---------------- fullscreen menu ---------------- */
function initMenu(){
  const btn = document.querySelector('.nav-menu');
  const menu = document.getElementById('overlayMenu');
  const nav = document.getElementById('nav');
  if (!btn || !menu) return;
  let lastFocus = null;
  const set = (open)=>{
    btn.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
    nav?.classList.toggle('on-dark-open', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open){ lastFocus = document.activeElement; menu.querySelector('a')?.focus({preventScroll:true}); lenis?.stop(); }
    else { lenis?.start(); lastFocus?.focus({preventScroll:true}); }
  };
  btn.addEventListener('click', ()=> set(btn.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e)=>{ if (e.target.closest('a')) set(false); });
  window.addEventListener('keydown', (e)=>{
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') set(false);
  });
}

/* ---------------- page transitions ---------------- */
function initTransitions(){
  const pt = document.querySelector('.pt');
  if (!pt) return;
  requestAnimationFrame(()=> requestAnimationFrame(()=> pt.classList.add('pt-in')));
  document.addEventListener('click', (e)=>{
    const a = e.target.closest('a[href]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;
    const target = href.split(/[?#]/)[0];
    const here = location.pathname.split('/').pop() || 'index.html';
    if (target === here || target === '') return;
    e.preventDefault();
    pt.classList.remove('pt-in');
    pt.classList.add('pt-out');
    setTimeout(()=>{ location.href = href; }, 340);
  });
  window.addEventListener('pageshow', (e)=>{
    if (e.persisted){ pt.classList.remove('pt-out'); pt.classList.add('pt-in'); }
  });
}

/* ---------------- smooth in-page anchors ---------------- */
function initAnchors(){
  document.addEventListener('click', (e)=>{
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.onclick) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const t = document.querySelector(id);
    if (!t) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(t, { offset:-80, duration:1.3 });
    else t.scrollIntoView({ behavior:'smooth' });
  });
}

/* ---------------- magnetic buttons ---------------- */
function initMagnetic(){
  if (reduced || !hasGSAP || !window.matchMedia('(hover:hover)').matches) return;
  document.querySelectorAll('[data-magnetic], .btn-forest, .btn-gold').forEach(el=>{
    const xTo = gsap.quickTo(el, 'x', { duration:.45, ease:'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration:.45, ease:'power3' });
    el.addEventListener('pointermove', (e)=>{
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width/2) * .22);
      yTo((e.clientY - r.top - r.height/2) * .3);
    });
    el.addEventListener('pointerleave', ()=>{ xTo(0); yTo(0); });
  });
}

/* ---------------- split text ---------------- */
function splitLines(){
  document.querySelectorAll('[data-split]').forEach(el=>{
    if (el.dataset.splitDone) return;
    el.dataset.splitDone = '1';
    const accentWords = [...el.querySelectorAll('em')].flatMap(e=> e.textContent.trim().split(/\s+/));
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(w=>{
      const acc = accentWords.some(a=> a.replace(/[.,]/g,'') === w.replace(/[.,]/g,''));
      const clean = w.replace(/</g,'&lt;');
      return `<span class="st-line"><span class="st-inner">${acc ? `<em>${clean}</em>` : clean}</span></span>`;
    }).join(' ');
  });
}

/* ---------------- reveals ---------------- */
function bindReveals(){
  if (!hasGSAP || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  if (reduced){
    gsap.set('.rv, .st-inner', { clearProps:'all', opacity:1, y:0 });
    document.querySelectorAll('.rev-img img').forEach(i=> i.style.transform = 'none');
    return;
  }
  splitLines();
  document.querySelectorAll('[data-split]:not([data-st-bound])').forEach(el=>{
    el.dataset.stBound = '1';
    const inners = el.querySelectorAll('.st-inner');
    gsap.set(inners, { clearProps:'transform' });
    gsap.fromTo(inners, { yPercent:112 }, {
      yPercent:0, duration:1.1, ease:'power4.out', stagger:.05,
      scrollTrigger:{ trigger:el, start:'top 88%' },
    });
  });
  document.querySelectorAll('.rv:not([data-rv-bound])').forEach(el=>{
    el.dataset.rvBound = '1';
    gsap.to(el, {
      opacity:1, y:0, duration:1.1, ease:'power3.out',
      scrollTrigger:{ trigger:el, start:'top 90%' },
    });
  });
  document.querySelectorAll('[data-maskrev]:not([data-mr-bound])').forEach(box=>{
    box.dataset.mrBound = '1';
    const img = box.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger:{ trigger:box, start:'top 84%' }});
    tl.fromTo(box, { clipPath:'inset(0 0 88% 0)' }, { clipPath:'inset(0 0 0% 0)', duration:1.3, ease:'power4.inOut' })
      .to(img, { scale:1, duration:1.7, ease:'power3.out' }, '<.15');
  });
}
export function rerunReveals(){ bindReveals(); window.ScrollTrigger?.refresh?.(); }

function initReveals(){
  bindReveals();
  if (!reduced && hasGSAP && window.ScrollTrigger){
    document.querySelectorAll('[data-drift]').forEach(el=>{
      const amt = parseFloat(el.dataset.drift) || 60;
      gsap.to(el, { y:-amt, ease:'none', scrollTrigger:{ trigger:el, start:'top bottom', end:'bottom top', scrub:1 }});
    });
  }
}

/* ---------------- counters ---------------- */
export function initCounters(scope=document){
  const els = scope.querySelectorAll('[data-count]');
  if (!els.length) return;
  const run = (el)=>{
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (reduced || !hasGSAP){ el.textContent = target.toLocaleString('en-US') + suffix; return; }
    const obj = { v:0 };
    gsap.to(obj, { v:target, duration:1.8, ease:'power3.out',
      onUpdate: ()=> el.textContent = Math.round(obj.v).toLocaleString('en-US') + suffix });
  };
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{ if (en.isIntersecting){ run(en.target); io.unobserve(en.target); } });
  }, { threshold:.4 });
  els.forEach(el=> io.observe(el));
}

/* ============================================================
   SAVED (♡) — localStorage wishlist
   ============================================================ */
const SAVED_KEY = 'aurelia-v2-saved';
export const getSaved = ()=>{ try{ return JSON.parse(localStorage.getItem(SAVED_KEY)) || []; }catch{ return []; } };
export function toggleSaved(id){
  const list = getSaved();
  const i = list.indexOf(id);
  i >= 0 ? list.splice(i,1) : list.push(id);
  localStorage.setItem(SAVED_KEY, JSON.stringify(list));
  paintSavedUI();
  return i < 0;
}
export function paintSavedUI(scope=document){
  const list = getSaved();
  const count = document.querySelector('.nav-saved-count');
  if (count){
    count.textContent = list.length;
    count.style.display = list.length ? 'inline-grid' : 'none';
  }
  scope.querySelectorAll('.heart[data-id]').forEach(h=>{
    h.setAttribute('aria-pressed', String(list.includes(h.dataset.id)));
  });
  renderSavedDrawer();
}
const HEART_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.8-9C.7 8.9 2.2 5.5 5.4 4.6 7.7 4 9.9 5.1 12 7c2.1-1.9 4.3-3 6.6-2.4 3.2.9 4.7 4.3 3.2 7.4-2.3 4.4-9.8 9-9.8 9z"/></svg>';
export function heartBtn(id, label){
  return `<button class="heart" data-id="${id}" aria-pressed="false" aria-label="Save ${label}">${HEART_SVG}</button>`;
}
/* one delegated listener covers static and JS-rendered hearts */
document.addEventListener('click', (e)=>{
  const h = e.target.closest('.heart[data-id]');
  if (!h) return;
  e.preventDefault();
  e.stopPropagation();
  const added = toggleSaved(h.dataset.id);
  toast(added ? 'Saved to your list ♡' : 'Removed from your list');
});

function renderSavedDrawer(){
  const box = document.querySelector('.saved-ov .saved-list');
  if (!box) return;
  const list = getSaved().map(id=> byId(DESTINATIONS, id)).filter(Boolean);
  box.innerHTML = list.length ? list.map(d=>`
    <a class="saved-item" href="detail.html?id=${d.id}">
      <img src="${d.img}" alt="">
      <span><span class="n">${d.country}</span><span class="m">${d.name} · FROM ${money(d.price)}</span></span>
      <span aria-hidden="true">→</span>
    </a>`).join('')
    : '<p class="saved-empty">Nothing saved yet. Tap the ♡ on any destination to keep it here.</p>';
}

function initSavedDrawer(){
  const ov = document.querySelector('.saved-ov');
  const veil = document.querySelector('.veil');
  const btn = document.querySelector('[data-open-saved]');
  if (!ov || !btn) return;
  const set = (open)=>{
    ov.classList.toggle('open', open);
    veil?.classList.toggle('on', open);
    if (open){ renderSavedDrawer(); ov.querySelector('.search-close')?.focus({preventScroll:true}); lenis?.stop(); }
    else lenis?.start();
  };
  btn.addEventListener('click', ()=> set(true));
  ov.querySelector('.search-close')?.addEventListener('click', ()=> set(false));
  veil?.addEventListener('click', ()=> set(false));
  window.addEventListener('keydown', (e)=>{ if (e.key === 'Escape' && ov.classList.contains('open')) set(false); });
}

/* ============================================================
   SEARCH overlay
   ============================================================ */
function initSearch(){
  const ov = document.querySelector('.search-ov');
  if (!ov) return;
  const input = ov.querySelector('input');
  const results = ov.querySelector('.search-results');
  const render = ()=>{
    const q = input.value.trim().toLowerCase();
    const list = DESTINATIONS.filter(d=>
      !q || (d.country + ' ' + d.name + ' ' + d.tagline).toLowerCase().includes(q));
    results.innerHTML = list.length ? list.map(d=>`
      <a class="sr-item" href="detail.html?id=${d.id}">
        <span><span class="n">${d.country}</span> <span class="m">— ${d.name}</span></span>
        <span class="m">FROM ${money(d.price)} →</span>
      </a>`).join('')
      : '<p class="saved-empty">No destinations match — try “islands”, “Kyoto” or “desert”.</p>';
  };
  const set = (open)=>{
    ov.classList.toggle('open', open);
    if (open){ render(); setTimeout(()=> input.focus({preventScroll:true}), 80); lenis?.stop(); }
    else { lenis?.start(); input.value=''; }
  };
  document.querySelectorAll('[data-open-search]').forEach(b=> b.addEventListener('click', ()=> set(true)));
  ov.querySelector('.search-close')?.addEventListener('click', ()=> set(false));
  input.addEventListener('input', render);
  window.addEventListener('keydown', (e)=>{ if (e.key === 'Escape' && ov.classList.contains('open')) set(false); });
}

/* ---------------- toast ---------------- */
let toastEl = null, toastT = null;
export function toast(msg){
  if (!toastEl){
    toastEl = document.createElement('div');
    toastEl.className = 'bk-toast';
    toastEl.setAttribute('role','status');
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = msg;
  toastEl.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(()=> toastEl.classList.remove('on'), 2600);
}

/* ---------------- boot ---------------- */
initLenis();
initNav();
initMenu();
initTransitions();
initAnchors();
initSearch();
initSavedDrawer();
initCounters();

if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
initReveals();
initMagnetic();
paintSavedUI();
