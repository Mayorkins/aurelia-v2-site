/* ============================================================
   AURELIA TRAVEL v2 — destinations.js (filters + grid)
   ============================================================ */
import { DESTINATIONS, money } from './data.js';
import { paintSavedUI, heartBtn } from './main.js';
import { initWorldMap } from './map.js';

const grid = document.querySelector('[data-dgrid]');
if (grid){
  const count = document.querySelector('[data-fcount]');
  const empty = document.querySelector('.dg-empty');
  const state = { continent:'ALL', style:'ALL', season:'ALL' };
  const SEASON_LABELS = { spring:'MAR – MAY', summer:'JUN – AUG', autumn:'SEP – NOV', winter:'DEC – FEB' };

  /* grid render */
  const render = ()=>{
    const list = DESTINATIONS.filter(d=>
      (state.continent === 'ALL' || d.continent === state.continent) &&
      (state.style === 'ALL' || d.styles.includes(state.style.toLowerCase())) &&
      (state.season === 'ALL' || d.seasonKeys.includes(state.season))
    );
    grid.innerHTML = list.map((d, i)=>`
      <a class="dg-card" href="detail.html?id=${d.id}" style="--i:${i}">
        <div class="dg-img rev-img">
          <img src="${d.img}" alt="${d.country} — ${d.name}" loading="${i < 3 ? 'eager' : 'lazy'}">
          ${heartBtn(d.id, d.country)}
          <span class="dg-explore">EXPLORE ${d.country} <span class="arr">→</span></span>
        </div>
        <div class="dg-meta">
          <div class="row"><h3>${d.country}</h3><span class="price">FROM ${money(d.price)}</span></div>
          <div class="sub"><span>${d.name}</span><span>BEST ${d.bestSeason} · ${d.expCount} EXPERIENCES</span></div>
        </div>
      </a>`).join('');
    empty.classList.toggle('show', !list.length);
    count.textContent = String(list.length).padStart(2,'0') + ' DESTINATIONS';
    paintSavedUI();
  };

  /* filter chips */
  document.querySelectorAll('.filters [data-group]').forEach(group=>{
    group.querySelectorAll('.fchip').forEach(chip=>{
      chip.addEventListener('click', ()=>{
        group.querySelectorAll('.fchip').forEach(x=> x.setAttribute('aria-pressed','false'));
        chip.setAttribute('aria-pressed','true');
        state[group.dataset.group] = chip.dataset.v;
        render();
      });
    });
  });
  render();
}

/* world map with preview panel */
initWorldMap(document.querySelector('[data-wmap]'));
