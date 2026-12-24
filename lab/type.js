(() => {
  'use strict';
  const {heading, card} = window.DL;
  const stage = document.querySelector('main');
  const modal = document.querySelector('#watch');
  const portrait = matchMedia('(max-aspect-ratio: 1/1)');
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  const names = ['studio','kit'];

  const collection = i => `
    <section class="entry ${names[i]}" data-side="${names[i]}">
      ${heading(i)}
      <div class="examples" role="group" aria-label="${i ? 'Popular episodes' : 'Studio films'}">
        ${(i ? [4,7,5,6] : [0,1,2,3]).map(id => `<div class="mount">${card(id)}</div>`).join('')}
      </div>
    </section>`;
  stage.innerHTML = `
    <h1 class="brand" aria-label="Design Lovers" tabindex="0">
      <img class="first-frame" src="still.webp" fetchpriority="high" draggable="false" alt="">
      <canvas class="gems" aria-hidden="true"></canvas>
      <span class="eye" aria-hidden="true"><img alt="" src="eye.webp" draggable="false"><canvas></canvas></span>
    </h1>
    ${collection(0)}${collection(1)}`;
  const logo = stage.querySelector('.brand');
  const entries = [...stage.querySelectorAll('.entry')];
  let view = 'center', unlock, delay, exit, pointerStart, swiped = false;

  // The resting posters and the open poster have different hit regions.
  // Never use :hover to drive the track: the moving edge can cross a still pointer.
  function show(next, keyboard = false) {
    clearTimeout(exit);
    if (next === view) return;
    // A mouse transition can park a link that was previously selected with Tab.
    // Release it so Enter cannot follow the now-hidden destination.
    const focused = document.activeElement;
    const owner = focused?.closest(".entry");
    if (!keyboard && ((owner && owner.dataset.side !== next) || (focused === logo && next !== "center"))) {
      focused.blur();
    }
    clearTimeout(unlock);
    clearTimeout(delay); delay = 0;
    view = stage.dataset.view = next;
    entries.forEach(panel => {
      panel.classList.toggle('current', panel.dataset.side === next);
      panel.classList.remove('ready');
    });
    const panel = entries.find(p => p.dataset.side === next);
    if (panel) {
      const enable = () => panel.classList.add('ready');
      if (keyboard || still.matches) enable();
      else unlock = setTimeout(enable, 410);
    }
    stage.dispatchEvent(new Event('reframe'));
  }
  stage.dataset.view = view;
  function reset() { show('center'); }
  function choose(e) {
    if (e.pointerType === 'touch' || e.buttons || modal.open) return;
    clearTimeout(exit);
    const vertical = portrait.matches;
    const axis = vertical ? e.clientY/innerHeight : e.clientX/innerWidth;
    if (view !== 'center') {
      const along = view === 'studio' ? axis : 1-axis;
      if (along > .766 && !e.target.closest('.current')) {
        reset();
        return;
      }
      // Leaving above/below the work also gives the mark its space back.
      if (!vertical && (e.clientY < innerHeight*.045 || e.clientY > innerHeight*.955)) {
        exit = setTimeout(reset, 160);
      }
      return;
    }
    const i = axis < .5 ? 0 : 1;
    const panel = entries[i], box = panel.getBoundingClientRect();
    const inside = e.clientX >= box.left-12 && e.clientX <= box.right+12 &&
                   e.clientY >= box.top-16 && e.clientY <= box.bottom+16;
    const edge = Math.min(axis, 1-axis);
    if (inside && edge < (vertical ? .29 : .21)) {
      if (!delay) delay = setTimeout(() => { delay = 0; if (!modal.open) show(panel.dataset.side); }, 55);
    } else { clearTimeout(delay); delay = 0; }
  }
  stage.addEventListener('pointermove', choose);
  document.documentElement.addEventListener('pointerleave', e => {
    clearTimeout(delay); delay = 0;
    if (e.pointerType !== 'touch' && !e.buttons && !modal.open) exit = setTimeout(reset, 240);
  });
  stage.addEventListener('focusin', e => {
    if (!e.target.matches(':focus-visible')) return;
    show(e.target.closest('.entry')?.dataset.side || 'center', true);
  }, true);
  stage.addEventListener('click', e => {
    if (swiped && e.detail) { e.preventDefault(); e.stopPropagation(); return; }
    const panel = e.target.closest('.entry');
    if (panel && panel.dataset.side !== view) {
      e.preventDefault();
      show(panel.dataset.side);
    } else if (!panel && !logo.classList.contains('grip')) reset();
  }, true);
  stage.addEventListener('pointerdown', e => {
    swiped = false;
    pointerStart = null;
    if (e.pointerType === 'touch' && !e.target.closest('.clip,.brand')) {
      pointerStart = { x:e.clientX, y:e.clientY };
    }
  });
  stage.addEventListener('pointerup', e => {
    if (!pointerStart) return;
    const dx = e.clientX-pointerStart.x, dy = e.clientY-pointerStart.y;
    pointerStart = null;
    const [travel, cross] = portrait.matches ? [dy,dx] : [dx,dy];
    if (Math.abs(travel) < Math.max(46, Math.abs(cross)*1.3)) return;
    swiped = true;
    show(view === 'center' ? names[travel > 0 ? 0 : 1] : 'center');
  });
  document.addEventListener('keydown', e => {
    if (modal.open || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (e.key === 'Escape') { reset(); logo.focus({preventScroll:true}); return; }
    const i = ['ArrowLeft','ArrowUp'].includes(e.key) ? 0 : ['ArrowRight','ArrowDown'].includes(e.key) ? 1 : -1;
    if (i < 0) return;
    e.preventDefault();
    show(names[i],true);
    entries[i].querySelector('.destination').focus({preventScroll:true});
  });
})();
