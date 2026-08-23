/* ============================================================
   AURELIA TRAVEL v2 — booking.js (7-step journey builder)
   Structured so submissions can later be stored in Supabase (inquiries).
   ============================================================ */
import { DESTINATIONS, TRAVEL_STYLES, STYLE_FACTORS, BUDGETS, money, byId } from './data.js';
import { reduced, hasGSAP, toast } from './main.js';

const root = document.querySelector('[data-booking]');
if (root){
  const SAVE_KEY = 'aurelia-v2-booking';
  const panes = [...root.querySelectorAll('.bk-pane')];
  const labels = [...document.querySelectorAll('.bk-step-label')];
  const bar = document.querySelector('.bk-bar i');
  const err = root.querySelector('.bk-error');

  const blank = {
    destination:null, month:'', year:'', adults:2, children:0,
    style:'', budget:'', name:'', email:'', phone:''
  };
  let data = { ...blank };
  let step = 0;

  /* ---------- build step UIs ---------- */
  // step 0: destinations
  const destWrap = root.querySelector('[data-bk-dests]');
  destWrap.innerHTML = DESTINATIONS.map(d=> `
    <button type="button" class="bk-dest" data-id="${d.id}" aria-pressed="false">
      <span class="check" aria-hidden="true">✓</span>
      <img src="${d.img}" alt="${d.country}" loading="lazy">
      <span class="bd"><span class="n">${d.country}</span><span class="p">FROM ${money(d.price)}</span></span>
    </button>`).join('');

  // month/year selects
  const months = ['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'];
  root.querySelector('[data-bk-month]').innerHTML =
    '<option value="">FLEXIBLE</option>' + months.map(m=> `<option>${m}</option>`).join('');
  const years = ['2026','2027'];
  root.querySelector('[data-bk-year]').innerHTML = years.map(y=> `<option>${y}</option>`).join('');

  // styles
  const styleWrap = root.querySelector('[data-bk-styles]');
  styleWrap.innerHTML = TRAVEL_STYLES.map(s=> `<button type="button" class="bk-opt" data-v="${s}" aria-pressed="false">${s}</button>`).join('');

  // budgets
  const budgetWrap = root.querySelector('[data-bk-budgets]');
  budgetWrap.innerHTML = BUDGETS.map(b=> `
    <button type="button" class="bk-budget" data-v="${b.id}" aria-pressed="false">
      <div class="r">${b.range}</div><div class="t">${b.label}</div>
    </button>`).join('');

  /* ---------- prefill from URL (planner / detail CTAs) ---------- */
  const q = new URLSearchParams(location.search);
  if (q.get('dest') && byId(DESTINATIONS, q.get('dest'))) data.destination = q.get('dest');
  if (q.get('style')){
    const s = q.get('style').toUpperCase();
    data.style = TRAVEL_STYLES.includes(s) ? s : (s === 'RELAX' ? 'RELAXATION' : '');
  }
  if (q.get('when') && months.includes(q.get('when').toUpperCase())) data.month = q.get('when').toUpperCase();
  if (q.get('travelers')) data.adults = Math.max(1, Math.min(9, parseInt(q.get('travelers'),10) || 2));

  /* ---------- restore saved draft ---------- */
  try{
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (saved && saved.data){
      const has = saved.data.destination || saved.data.name;
      if (has && !data.destination){
        data = { ...blank, ...saved.data };
        toast('Draft restored — welcome back ✦');
      }
    }
  }catch{}

  /* ---------- paint selections from data ---------- */
  function paint(){
    destWrap.querySelectorAll('.bk-dest').forEach(b=> b.setAttribute('aria-pressed', String(b.dataset.id === data.destination)));
    styleWrap.querySelectorAll('.bk-opt').forEach(b=> b.setAttribute('aria-pressed', String(b.dataset.v === data.style)));
    budgetWrap.querySelectorAll('.bk-budget').forEach(b=> b.setAttribute('aria-pressed', String(b.dataset.v === data.budget)));
    root.querySelector('[data-bk-month]').value = data.month;
    root.querySelector('[data-bk-year]').value = data.year || years[0];
    root.querySelector('[data-bk-adults]').textContent = data.adults;
    root.querySelector('[data-bk-children]').textContent = data.children;
    root.querySelector('[data-bk-name]').value = data.name;
    root.querySelector('[data-bk-email]').value = data.email;
    root.querySelector('[data-bk-phone]').value = data.phone;
  }

  /* ---------- selection handlers ---------- */
  destWrap.addEventListener('click', (e)=>{
    const b = e.target.closest('.bk-dest');
    if (!b) return;
    data.destination = b.dataset.id; paint();
  });
  styleWrap.addEventListener('click', (e)=>{
    const b = e.target.closest('.bk-opt');
    if (!b) return;
    data.style = b.dataset.v; paint();
  });
  budgetWrap.addEventListener('click', (e)=>{
    const b = e.target.closest('.bk-budget');
    if (!b) return;
    data.budget = b.dataset.v; paint();
  });
  root.querySelector('[data-bk-month]').addEventListener('change', (e)=> data.month = e.target.value);
  root.querySelector('[data-bk-year]').addEventListener('change', (e)=> data.year = e.target.value);
  root.querySelector('[data-bk-name]').addEventListener('input', (e)=> data.name = e.target.value);
  root.querySelector('[data-bk-email]').addEventListener('input', (e)=> data.email = e.target.value);
  root.querySelector('[data-bk-phone]').addEventListener('input', (e)=> data.phone = e.target.value);
  root.querySelectorAll('[data-step]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const field = btn.dataset.step; // e.g. adults+1
      const key = field.startsWith('adults') ? 'adults' : 'children';
      const delta = field.endsWith('+') ? 1 : -1;
      data[key] = Math.max(key === 'adults' ? 1 : 0, Math.min(12, data[key] + delta));
      paint();
    });
  });

  /* ---------- validation ---------- */
  function validate(i){
    switch(i){
      case 0: return data.destination ? '' : 'Choose a destination to continue.';
      case 3: return data.style ? '' : 'Pick the travel style that fits best.';
      case 5: {
        if (!data.name.trim()) return 'We need your name for the itinerary.';
        if (!/^\S+@\S+\.\S+$/.test(data.email)) return 'A valid email keeps the journey reachable.';
        return '';
      }
      default: return '';
    }
  }

  /* ---------- estimate ---------- */
  function estimate(){
    const d = byId(DESTINATIONS, data.destination);
    const factor = STYLE_FACTORS[data.style] || 1;
    const people = data.adults + data.children * .5;
    const mid = d.price * factor * (people / 2);
    return [Math.round(mid * .9 / 50) * 50, Math.round(mid * 1.18 / 50) * 50];
  }

  /* ---------- review render ---------- */
  function renderReview(){
    const d = byId(DESTINATIONS, data.destination);
    const b = BUDGETS.find(x=> x.id === data.budget);
    const [lo, hi] = estimate();
    root.querySelector('[data-review]').innerHTML = `
      <div class="review-head">
        <img src="${d.img}" alt="">
        <div><div class="t">${d.country} — ${d.name}</div><div class="s">${data.month ? data.month + ' ' : ''}${data.year || ''} · ${d.idealLength}</div></div>
      </div>
      <ul class="review-body">
        <li><span class="k">DESTINATION</span><span class="v">${d.country} — ${d.name}</span></li>
        <li><span class="k">DATES</span><span class="v">${data.month ? data.month + ', ' : 'FLEXIBLE, '}${data.year || years[0]}</span></li>
        <li><span class="k">TRAVELERS</span><span class="v">${data.adults} ADULT${data.adults>1?'S':''}${data.children ? ' · ' + data.children + ' CHILD' + (data.children>1?'REN':'') : ''}</span></li>
        <li><span class="k">EXPERIENCE</span><span class="v">${data.style}</span></li>
        <li><span class="k">BUDGET FRAME</span><span class="v">${b ? b.range + ' — ' + b.label : 'TO BE DISCUSSED'}</span></li>
        <li><span class="k">CONTACT</span><span class="v">${data.name}<br><span style="color:var(--muted);font-weight:400">${data.email}${data.phone ? ' · ' + data.phone : ''}</span></span></li>
      </ul>
      <div class="review-price">
        <span class="pk">ESTIMATE, PER PARTY</span>
        <span class="pv">${money(lo)} – ${money(hi)} <small>FINAL QUOTE AFTER DESIGN CALL</small></span>
      </div>`;
  }

  /* ---------- step navigation ---------- */
  function go(i, dir = 1, init = false){
    err.textContent = '';
    const from = panes[step], to = panes[i];
    labels.forEach((l, li)=>{
      l.classList.toggle('done', li < i);
      l.classList.toggle('current', li === i);
    });
    if (bar) bar.style.transform = `scaleX(${i/(panes.length-1)})`;
    const swap = ()=>{
      from.classList.remove('active');
      to.classList.add('active');
      if (hasGSAP && !reduced && !init){
        gsap.fromTo(to, { opacity:0, x: 26*dir }, { opacity:1, x:0, duration:.6, ease:'power3.out' });
      }
      if (i === panes.length-1) renderReview();
      step = i;
      if (!init){
        to.querySelector('button, input, select')?.focus({ preventScroll:true });
        window.scrollTo({ top: root.getBoundingClientRect().top + window.scrollY - 120, behavior: reduced ? 'auto' : 'smooth' });
      }
    };
    if (hasGSAP && !reduced && from !== to){
      gsap.to(from, { opacity:0, x:-26*dir, duration:.32, ease:'power2.in', onComplete: ()=>{ gsap.set(from,{clearProps:'all'}); swap(); } });
    } else swap();
  }
  root.querySelectorAll('[data-bk-next]').forEach(b=> b.addEventListener('click', ()=>{
    const v = validate(step);
    if (v){ err.textContent = v; return; }
    go(Math.min(panes.length-1, step+1));
  }));
  root.querySelectorAll('[data-bk-back]').forEach(b=> b.addEventListener('click', ()=> go(Math.max(0, step-1), -1)));
  labels.forEach((l, li)=> l.addEventListener('click', ()=>{
    // allow jumping back to completed steps
    if (li < step) go(li, -1);
  }));

  /* ---------- save & continue later ---------- */
  root.querySelector('[data-bk-save]').addEventListener('click', ()=>{
    localStorage.setItem(SAVE_KEY, JSON.stringify({ data, savedAt: Date.now() }));
    toast('Journey saved — come back anytime ♡');
  });

  /* ---------- submit ---------- */
  root.querySelector('form').addEventListener('submit', (e)=>{
    e.preventDefault();
    const d = byId(DESTINATIONS, data.destination);
    const ref = 'AV-' + Date.now().toString(36).toUpperCase().slice(-6);
    // this object mirrors the future Supabase "inquiries" table row
    const inquiry = {
      ref, created_at: new Date().toISOString(),
      destination_id: d.id, destination_label: `${d.country} — ${d.name}`,
      travel_month: data.month || 'FLEXIBLE', travel_year: data.year || years[0],
      adults: data.adults, children: data.children,
      style: data.style, budget_id: data.budget,
      estimate: estimate(), name: data.name, email: data.email, phone: data.phone,
    };
    console.info('[AURELIA] inquiry (Supabase-ready):', inquiry);
    localStorage.removeItem(SAVE_KEY);

    const wrap = root.closest('.bk-wrap') || root;
    document.querySelector('.bk-progress')?.remove();
    wrap.innerHTML = `
      <div class="confirm" style="grid-column:1/-1">
        <div class="c-mark" aria-hidden="true">✦</div>
        <span class="micro gold">REQUEST RECEIVED</span>
        <h1>YOUR JOURNEY<br><em>starts here.</em></h1>
        <p>Thank you, ${data.name.split(' ')[0] || 'traveler'}. A dedicated travel designer will be in touch within <b>24 hours</b> with a first sketch of your ${d.country} journey. Check your inbox — and start a countdown.</p>
        <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap">
          <a class="btn btn-forest" href="index.html">BACK TO THE WORLD <span class="arr">→</span></a>
          <a class="btn btn-line" href="journal.html">READ THE JOURNAL</a>
        </div>
        <div class="ref">REFERENCE — ${ref}</div>
      </div>`;
    if (hasGSAP && !reduced){
      gsap.fromTo('.confirm > *', { opacity:0, y:26 }, { opacity:1, y:0, duration:.9, stagger:.09, ease:'power3.out' });
    }
    window.scrollTo({ top:0, behavior: reduced ? 'auto' : 'smooth' });
  });

  paint();
  go(0, 1, true);
}
