/* ============================================================
   AURELIA TRAVEL v2 — elastic.js
   Flex-expand panel gallery, ported from the 21st.dev
   "Elastic Gallery" pattern (the animation carried over
   from Aurelia v1), rebuilt for anchor panels.
   Pointer expands on hover; keyboard expands on focus with
   Arrow / Home / End support. CSS owns the motion.
   ============================================================ */

const mqWide = window.matchMedia('(min-width:1025px)');
const mqFine = window.matchMedia('(hover:hover) and (pointer:fine)');

export function initElastic(scope = document){
  scope.querySelectorAll('[data-elastic]').forEach(root => {
    const items = [...root.querySelectorAll('.elastic-item')];
    if (!items.length) return;

    const defIdx = Math.max(0, items.findIndex(el => el.dataset.default !== undefined));

    const select = i => {
      items.forEach((el, n) => el.classList.toggle('is-active', n === i));
    };

    items.forEach((el, i) => {
      el.addEventListener('pointerenter', () => {
        if (mqWide.matches && mqFine.matches) select(i);
      });

      /* Keyboard / touch: focus drives expansion */
      el.addEventListener('focus', () => { if (mqWide.matches) select(i); });

      el.addEventListener('keydown', e => {
        if (!mqWide.matches) return;
        let n = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % items.length;
        if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   n = (i - 1 + items.length) % items.length;
        if (e.key === 'Home') n = 0;
        if (e.key === 'End')  n = items.length - 1;
        if (n === null) return;
        e.preventDefault();
        items[n].focus();
        select(n);
      });
    });

    root.addEventListener('pointerleave', () => { if (mqWide.matches) select(defIdx); });

    select(defIdx);
  });
}
