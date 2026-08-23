/* ============================================================
   AURELIA TRAVEL v2 — interactive dot-matrix world map
   ============================================================ */
import { DESTINATIONS, money } from './data.js';

const NS = 'http://www.w3.org/2000/svg';

/* rough continent polygons (viewBox 1000x500), hand-simplified */
const LAND = [
  // north america
  [[95,60],[175,45],[255,70],[290,110],[255,150],[215,185],[185,220],[150,240],[120,215],[85,170],[70,120]],
  // greenland
  [[300,45],[345,38],[355,70],[315,85],[290,65]],
  // south america
  [[245,255],[295,250],[320,285],[310,340],[285,400],[265,430],[245,395],[230,335],[228,290]],
  // europe
  [[450,80],[500,60],[545,75],[560,105],[535,135],[505,150],[475,140],[450,118],[440,98]],
  // africa
  [[450,170],[500,155],[545,165],[575,200],[570,255],[545,310],[520,360],[495,370],[470,330],[450,270],[443,215]],
  // middle east / central asia bridge
  [[560,150],[610,140],[650,150],[640,190],[600,205],[575,180]],
  // asia
  [[610,80],[700,55],[800,50],[880,75],[920,110],[900,160],[850,200],[790,235],[730,250],[680,230],[650,200],[640,160],[595,120]],
  // south east asia
  [[770,250],[810,245],[830,275],[800,300],[770,285]],
  // japan
  [[830,150],[850,140],[860,165],[845,185],[828,172]],
  // indonesia
  [[790,300],[850,295],[880,312],[830,325],[785,318]],
  // australia
  [[800,350],[865,340],[905,365],[895,410],[845,425],[805,405],[790,375]],
  // new zealand
  [[920,420],[935,408],[945,425],[932,448],[918,438]],
  // uk
  [[445,95],[455,88],[462,100],[452,112]],
  // madagascar
  [[545,330],[556,325],[560,350],[548,362]],
];

const inside = (x, y, poly)=>{
  let ins = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++){
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) ins = !ins;
  }
  return ins;
};

export function initWorldMap(root, { panel = true } = {}){
  if (!root) return;
  const svg = root.querySelector('svg');
  const tip = root.querySelector('.map-tip');
  const pn = root.querySelector('.map-panel');
  const W = 1000, H = 500, STEP = 14;

  /* ocean frame + dots */
  const dots = document.createDocumentFragment();
  for (let y = STEP/2; y < H; y += STEP){
    for (let x = STEP/2; x < W; x += STEP){
      if (LAND.some(p=> inside(x, y, p))){
        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('cx', x); c.setAttribute('cy', y);
        c.setAttribute('r', 1.6); c.setAttribute('class', 'wmap-dot');
        dots.appendChild(c);
      }
    }
  }
  svg.appendChild(dots);

  /* markers */
  const closePanel = ()=> pn?.classList.remove('open');
  DESTINATIONS.forEach(d=>{
    const b = document.createElement('button');
    b.className = 'map-marker';
    b.style.left = d.map.x + '%';
    b.style.top = d.map.y + '%';
    b.setAttribute('aria-label', `${d.country} — view details`);
    b.innerHTML = `<span class="m-lbl" aria-hidden="true">${d.country}</span><span class="pin" aria-hidden="true"></span>`;

    const showTip = ()=>{
      if (!tip) return;
      tip.innerHTML = `${d.country}<small>${d.bestSeason} · FROM ${money(d.price)}</small>`;
      const rw = root.clientWidth, rh = root.clientHeight;
      let tx = (d.map.x/100) * rw, ty = (d.map.y/100) * rh;
      tx = Math.max(90, Math.min(rw - 90, tx));
      tip.style.left = tx + 'px';
      tip.style.top = (ty - 26) + 'px';
      tip.classList.add('on');
    };
    const hideTip = ()=> tip?.classList.remove('on');

    b.addEventListener('mouseenter', showTip);
    b.addEventListener('focus', showTip);
    b.addEventListener('mouseleave', hideTip);
    b.addEventListener('blur', hideTip);
    b.addEventListener('click', ()=>{
      hideTip();
      if (panel && pn){
        pn.querySelector('img').src = d.img;
        pn.querySelector('img').alt = d.country;
        pn.querySelector('.mp-cat').textContent = d.name;
        pn.querySelector('h3').textContent = d.country;
        pn.querySelector('.mp-meta').textContent = `BEST ${d.bestSeason} · ${d.idealLength} · FROM ${money(d.price)} / PERSON`;
        pn.querySelector('.tlink').href = `detail.html?id=${d.id}`;
        pn.classList.add('open');
      } else {
        location.href = `detail.html?id=${d.id}`;
      }
    });
    root.appendChild(b);
  });
  pn?.querySelector('.map-close')?.addEventListener('click', closePanel);
  window.addEventListener('keydown', (e)=>{ if (e.key === 'Escape') closePanel(); });
}
