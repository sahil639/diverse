/* The three cards on Home, the same in every option: Mom, friends, loved ones.
   EQ_CARDS.who                 what each card says
   EQ_CARDS.face(who, z)        Mom's photo, or three photos together, in a z × z box
   EQ_CARDS.car(y, h, draw, o)  the row you swipe. draw(card, i) returns one card's contents. The dots must come right after it */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const who = [
    { k: 'mom', of: 'your mom', to: 'to her', btn: 'Call Mom', one: true, bg: [] },
    { k: 'friend', of: 'your friends', to: 'to them', btn: 'Select contact to call', bg: ['#BFE3D0', '#C9E4F0', '#D5E8B4'] },
    { k: 'loved', of: 'your loved ones', to: 'to them', btn: 'Select contact to call', bg: ['#C9E4F0', '#D5E8B4', '#BFE3D0'] }
  ];
  const face = (w, z) => w.one ? `<span class="pic" style="width:${z}px;height:${z}px"><img src="assets/brand/mom.webp" alt="Mom" draggable="false"></span>` : `<span class="trio" style="width:${z}px;height:${z}px">${w.bg.map((c, i) => `<i style="background:${c}"><img src="assets/people/${w.k}-${'abc'[i]}.webp" alt="" draggable="false"></i>`).join('')}</span>`;
  const car = (y, h, draw, { pad = 16, gap = 8, cls = 'ban' } = {}) => `<div class="a car" data-car role="group" aria-label="Cards: Mom, friends, loved ones. Swipe to see the next" tabindex="0" style="left:0;top:${y - 24}px;width:393px;height:${h + 48}px;padding:24px ${pad}px;scroll-padding:0 ${pad}px;gap:${gap}px">${who.map((w, i) => `<div class="${cls} c-${w.k}" style="width:${393 - 2 * pad}px;height:${h}px">${draw(w, i)}</div>`).join('')}</div>`;
  // a ring of particles or dots with group="friend" or "loved" gets three photos in the middle
  const ring = (el, r) => { const w = who.find(x => x.k === el.getAttribute('group')), p = el.querySelector('.orb-ph'); if (w && p) { p.outerHTML = `<span class="a" style="left:${p.style.left};top:${p.style.top}">${face(w, 2 * r)}</span>`; } };
  window.EQ_CARDS = { who, face, ring, car, pager: '<i class="on"></i><i></i><i></i>' };

  const css = document.createElement('style');
  css.textContent = `.car{display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;user-select:none;-webkit-user-select:none}.car::-webkit-scrollbar{display:none}.car>div{position:relative;flex:none;scroll-snap-align:start}.mini .car{overflow:hidden}.car:focus-visible{outline-offset:-4px}
    .trio{position:relative;display:block;flex:none}.trio i{position:absolute;left:0;top:3%;width:54%;height:54%;border-radius:50%;overflow:hidden;box-shadow:0 0 0 2px var(--trio,#fff)}.trio i:nth-child(2){left:46%}.trio i:nth-child(3){left:23%;top:43%}.trio img{position:absolute;width:100%;left:0;top:4%}
    .pg3 i{width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.3;transition:width .2s,height .2s,opacity .2s}.pg3{height:8px}.pg3 i.on{width:8px;height:8px;opacity:1;background:var(--g)}`;
  document.head.append(css);

  // swipe, or drag with a mouse. The dots follow
  const step = c => c.children[1].offsetLeft - c.children[0].offsetLeft, last = c => c.children.length - 1;
  let grab = null, moved = false;
  document.addEventListener('scroll', e => { const c = e.target; if (!c.matches || !c.matches('[data-car]') || !c.clientWidth) return; const on = c.scrollLeft > c.scrollWidth - c.clientWidth - 4 ? last(c) : Math.round(c.scrollLeft / step(c)); c.nextElementSibling.querySelectorAll('i').forEach((d, i) => d.classList.toggle('on', i === on)); }, true);
  document.addEventListener('pointerdown', e => { moved = false; const c = e.pointerType === 'mouse' && e.target.closest('.slot [data-car]'); if (c) grab = { c, x: e.clientX, from: c.scrollLeft, k: c.getBoundingClientRect().width / c.offsetWidth }; });
  document.addEventListener('pointermove', e => { if (!grab) return; const d = (grab.x - e.clientX) / grab.k; if (Math.abs(d) > 6) moved = true; if (moved) { grab.c.style.scrollSnapType = 'none'; grab.c.scrollLeft = grab.from + d; } });
  const drop = () => { if (!grab) return; const { c, from } = grab, d = c.scrollLeft - from; grab = null; if (!moved) return; const to = Math.max(0, Math.min(last(c), Math.round(from / step(c)) + (Math.abs(d) > 50 ? Math.sign(d) : 0))); c.scrollTo({ left: to * step(c), behavior: reduce ? 'auto' : 'smooth' }); setTimeout(() => { c.style.scrollSnapType = ''; }, 500); };
  document.addEventListener('pointerup', drop); document.addEventListener('pointercancel', drop);
  document.addEventListener('click', e => { if (moved && e.target.closest('[data-car]')) { e.stopPropagation(); e.preventDefault(); } moved = false; }, true);
})();
