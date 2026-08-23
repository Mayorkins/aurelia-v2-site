/* AURELIA TRAVEL v2 — journal.js (editorial hub) */
import { ARTICLES, ARTICLE_CATS } from './data.js';

const grid = document.querySelector('[data-jrnlgrid]');
if (grid){
  const chipsWrap = document.querySelector('[data-jrnlcats]');
  const feat = document.querySelector('[data-jrnlfeat]');
  let cat = 'ALL';

  chipsWrap.innerHTML = ARTICLE_CATS.map(c=>
    `<button class="fchip" data-cat="${c}" aria-pressed="${c==='ALL'}">${c}</button>`).join('');

  const card = (a)=>`
    <a class="jrnl-card" href="article.html?id=${a.id}">
      <div class="jr-img"><img src="${a.img}" alt="" loading="lazy"></div>
      <span class="jcat">${a.cat}</span>
      <h3>${a.title}</h3>
      <p class="dek">${a.dek}</p>
      <div class="jc-meta">${a.author} · ${a.date} · ${a.read}</div>
    </a>`;

  const render = ()=>{
    const list = ARTICLES.filter(a=> cat === 'ALL' || a.cat === cat);
    const [first, ...rest] = list;
    if (first){
      feat.style.display = '';
      feat.href = `article.html?id=${first.id}`;
      feat.innerHTML = `
        <img src="${first.img}" alt="">
        <div class="jrnl-feat-body">
          <span class="micro light">FEATURED — ${first.cat}</span>
          <h2>${first.title}</h2>
          <p>${first.dek}</p>
          <span class="micro light" style="margin-top:1.2rem;display:block">${first.author} · ${first.date} · ${first.read}</span>
        </div>`;
    } else feat.style.display = 'none';
    grid.innerHTML = rest.map(card).join('') || '<p class="saved-empty" style="grid-column:1/-1">No stories in this category yet.</p>';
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
