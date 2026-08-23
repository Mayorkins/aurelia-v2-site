/* ============================================================
   AURELIA TRAVEL v2 — detail.js (destination detail template)
   ============================================================ */
import { DESTINATIONS, EXPERIENCES, money, byId } from './data.js';
import { heartBtn, paintSavedUI, rerunReveals } from './main.js';

const root = document.querySelector('[data-detail]');
if (root){
  const id = new URLSearchParams(location.search).get('id');
  const d = byId(DESTINATIONS, id) || DESTINATIONS[0];
  document.title = `${d.country} — ${d.name} | AURELIA TRAVEL`;
  const exp = EXPERIENCES.filter(e=> e.dest === d.id).slice(0,3);
  const others = DESTINATIONS.filter(x=> x.id !== d.id).slice(0,3);

  root.innerHTML = `
  <section class="dtl-hero">
    <img src="${d.img}" alt="${d.country} — ${d.name}">
    <div class="dtl-hero-inner container">
      <span class="micro light">DESTINATION — ${d.continent.toUpperCase()}</span>
      <h1>${d.country},<br>${d.tagline.split('.')[0].toUpperCase()}.</h1>
      <div class="dtl-meta">
        <div><div class="k">BEST TIME</div><div class="v">${d.bestSeason}</div></div>
        <div><div class="k">IDEAL LENGTH</div><div class="v">${d.idealLength}</div></div>
        <div><div class="k">STARTING FROM</div><div class="v">${money(d.price)}</div></div>
        <div><div class="k">ON YOUR LIST</div><div class="v" style="position:relative;top:-2px">${heartBtn(d.id, d.country)}</div></div>
      </div>
    </div>
  </section>

  <section class="sec-pad">
    <div class="container dtl-grid">
      <div>
        <span class="micro gold"><span class="rule"></span>WHY ${d.country}</span>
        <h2 class="h2" data-split style="font-size:clamp(1.9rem,3.4vw,3rem);margin-top:1.2rem">NOT A CHECKLIST.<br><em>a rhythm.</em></h2>
        <p class="rv" style="color:var(--muted);margin-top:1.5rem">${d.why}</p>
      </div>
      <div class="rev-img" data-maskrev><img src="${d.img}" alt="" style="object-position:top"></div>
    </div>
  </section>

  <section class="sec-pad" style="background:var(--sand);padding-top:clamp(4rem,9vh,7rem)">
    <div class="container">
      <header class="sec-head">
        <span class="micro gold"><span class="rule"></span>PLACES TO VISIT</span>
        <h2 class="h2" data-split>SIX SPOTS WE'D <em>never skip.</em></h2>
      </header>
      <div class="places-grid rv">
        ${d.places.map((p,i)=>`
          <div class="place-cell">
            <span class="p-num">0${i+1}</span>
            <h4>${p[0]}</h4>
            <p>${p[1]}</p>
          </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="sec-pad">
    <div class="container dtl-grid">
      <div class="rev-img" data-maskrev style="order:1"><img src="${exp[0]?.img || d.img}" alt=""></div>
      <div style="order:0">
        <span class="micro gold"><span class="rule"></span>FOOD & CULTURE</span>
        <h2 class="h2" data-split style="font-size:clamp(1.9rem,3.4vw,3rem);margin-top:1.2rem">COME HUNGRY.<br><em>leave converted.</em></h2>
        <p class="rv" style="color:var(--muted);margin-top:1.5rem">${d.food}</p>
        ${exp.length ? `<div class="rv" style="margin-top:2.2rem;display:flex;flex-direction:column;gap:1rem">
          <span class="micro gold">SIGNATURE EXPERIENCES</span>
          ${exp.map(e=> `
            <a class="sr-item" href="experiences.html#${e.id}" style="padding:.9rem 0">
              <span><span class="n" style="font-size:1.1rem">${e.title}</span></span>
              <span class="m">${e.days} DAYS · ${money(e.price)}</span>
            </a>`).join('')}
        </div>`:''}
      </div>
    </div>
  </section>

  <section class="sec-pad" style="background:var(--forest);color:var(--cream)">
    <div class="container">
      <div class="dtl-grid" style="align-items:start">
        <div>
          <span class="micro light">SAMPLE ITINERARY</span>
          <h2 class="h2" data-split style="margin-top:1.2rem">${d.itinerary.length} DAYS,<br><em>beautifully spent.</em></h2>
          <p class="rv" style="color:rgba(250,248,243,.7);margin-top:1.4rem;max-width:44ch">Every Aurelia itinerary is re-drawn from blank page for each traveler. This is where we'd start.</p>
          <div class="rv" style="margin-top:2rem"><a class="btn btn-gold" data-magnetic href="booking.html?dest=${d.id}">PLAN THIS JOURNEY <span class="arr">→</span></a></div>
        </div>
        <div class="itin rv">
          ${d.itinerary.map(day=>`
            <div class="itin-row" style="border-color:rgba(250,248,243,.14)">
              <div class="d" style="color:var(--gold)">${day[0]}</div>
              <div><h4 style="color:var(--cream)">${day[1]}</h4><p style="color:rgba(250,248,243,.68)">${day[2]}</p></div>
            </div>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <section class="sec-pad">
    <div class="container dtl-grid" style="align-items:start">
      <div>
        <span class="micro gold"><span class="rule"></span>TRAVEL TIPS</span>
        <h2 class="h2" data-split style="font-size:clamp(1.9rem,3.4vw,3rem);margin-top:1.2rem">FROM PEOPLE <em>who've been.</em></h2>
      </div>
      <ul class="dtl-list rv">
        ${d.tips.map((t,i)=>`<li><span class="k">TIP 0${i+1}</span><span style="max-width:56ch">${t}</span></li>`).join('')}
      </ul>
    </div>
    <div class="container">
      <div class="sticky-cta rv">
        <div class="sc-t"><b>${d.country} — ${d.name}</b>FROM ${money(d.price)} / PERSON · ${d.idealLength} · BEST ${d.bestSeason}</div>
        <div style="display:flex;gap:.8rem;flex-wrap:wrap">
          <a class="btn btn-gold" data-magnetic href="booking.html?dest=${d.id}">PLAN THIS JOURNEY <span class="arr">→</span></a>
        </div>
      </div>
    </div>
  </section>

  <section class="sec-pad" style="background:var(--sand);padding-block:clamp(3.5rem,8vh,6rem)">
    <div class="container">
      <header class="sec-head" style="display:flex;justify-content:space-between;align-items:end;flex-wrap:wrap;gap:1.4rem">
        <div>
          <span class="micro gold"><span class="rule"></span>KEEP EXPLORING</span>
          <h2 class="h2" data-split style="font-size:clamp(1.7rem,3vw,2.5rem)">YOU MIGHT ALSO <em>love.</em></h2>
        </div>
        <a class="tlink" href="destinations.html">ALL DESTINATIONS <span class="tl-line"></span><span class="arr">→</span></a>
      </header>
      <div class="jrnl-grid">
        ${others.map(o=>`
          <a class="jrnl-card" href="detail.html?id=${o.id}">
            <div class="jr-img"><img src="${o.img}" alt="${o.country}" loading="lazy"></div>
            <h3>${o.country}</h3>
            <p class="dek">${o.tagline}</p>
            <div class="jc-meta">BEST ${o.bestSeason} · FROM ${money(o.price)}</div>
          </a>`).join('')}
      </div>
    </div>
  </section>`;
  paintSavedUI();
  rerunReveals();
}
