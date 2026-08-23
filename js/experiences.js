/* AURELIA TRAVEL v2 — experiences.js (marketplace grid + filters) */
import { EXPERIENCES, EXPERIENCE_CATS, DESTINATIONS, money, byId } from './data.js';
import { heartBtn, paintSavedUI } from './main.js';

const grid = document.querySelector('[data-expgrid]');
if (grid){
  const chipsWrap = document.querySelector('[data-expcats]');
  const count = document.querySelector('[data-fcount]');
  let cat = 'ALL';

  chipsWrap.innerHTML = EXPERIENCE_CATS.map(c=>
    `<button class="fchip" data-cat="${c}" aria-pressed="${c==='ALL'}">${c}</button>`).join('');

  const render = ()=>{
    const list = EXPERIENCES.filter(e=> cat === 'ALL' || e.cat === cat);
    grid.innerHTML = list.map(e=>{
      const d = byId(DESTINATIONS, e.dest);
      return `
      <article class="exp-card" id="${e.id}">
        <div class="exp-img">
          <img src="${e.img}" alt="${e.title}" loading="lazy">
          <span class="exp-cat">${e.cat}</span>
        </div>
        <div class="exp-body">
          <span class="micro gold">${d ? d.country : ''}</span>
          <h3>${e.title}</h3>
          <div class="exp-inc">${e.includes.map(i=> `<span>${i}</span>`).join('')}</div>
          <div class="exp-foot">
            <span class="p">${money(e.price)} <small>/ PERSON</small></span>
            <span class="d">${e.days} DAY${e.days > 1 ? 'S' : ''}</span>
          </div>
          <a class="tlink" href="booking.html?dest=${e.dest}" style="margin-top:.6rem">VIEW EXPERIENCE <span class="tl-line"></span><span class="arr">→</span></a>
        </div>
      </article>`;
    }).join('');
    count.textContent = String(list.length).padStart(2,'0') + ' EXPERIENCES';
    paintSavedUI();
  };
  chipsWrap.addEventListener('click', (e)=>{
    const chip = e.target.closest('.fchip');
    if (!chip) return;
    chipsWrap.querySelectorAll('.fchip').forEach(x=> x.setAttribute('aria-pressed','false'));
    chip.setAttribute('aria-pressed','true');
    cat = chip.dataset.cat;
    render();
  });
  render();
}
