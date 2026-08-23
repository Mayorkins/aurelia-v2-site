/* AURELIA TRAVEL v2 — article.js (journal detail) */
import { ARTICLES, byId } from './data.js';
import { rerunReveals } from './main.js';

const root = document.querySelector('[data-article]');
if (root){
  const id = new URLSearchParams(location.search).get('id');
  const a = byId(ARTICLES, id) || ARTICLES[0];
  document.title = `${a.title} — AURELIA TRAVEL JOURNAL`;
  const rel = ARTICLES.filter(x=> x.id !== a.id).slice(0,3);

  root.innerHTML = `
    <div class="art">
      <span class="jcat">${a.cat}</span>
      <h1 class="h2" data-split style="font-size:clamp(2rem,4.8vw,3.8rem);margin-top:1rem">${a.title}</h1>
      <div class="art-meta"><span>${a.author}</span><span>·</span><span>${a.date}</span><span>·</span><span>${a.read}</span></div>
    </div>
    <div class="rev-img art-hero" data-maskrev><img src="${a.img}" alt="${a.title}"></div>
    <div class="art">
      <div class="art-body rv">
        ${a.body.map(p=>`<p>${p}</p>`).join('')}
        <blockquote class="art-quote">“${a.quote}”</blockquote>
      </div>
    </div>
    <div class="art-rel">
      <header class="sec-head" style="margin-bottom:2rem">
        <span class="micro gold"><span class="rule"></span>KEEP READING</span>
        <h2 class="h2" data-split style="font-size:clamp(1.6rem,3vw,2.4rem)">MORE FROM <em>the journal.</em></h2>
      </header>
      <div class="jrnl-grid">
        ${rel.map(x=>`
          <a class="jrnl-card" href="article.html?id=${x.id}">
            <div class="jr-img"><img src="${x.img}" alt="" loading="lazy"></div>
            <span class="jcat">${x.cat}</span>
            <h3>${x.title}</h3>
            <div class="jc-meta">${x.author} · ${x.date}</div>
          </a>`).join('')}
      </div>
    </div>`;
  rerunReveals();
}
