(() => {
  'use strict';
  const root=document.querySelector('main'), modal=document.querySelector('#watch');
  const player=modal.querySelector('video'), issue=modal.querySelector('.problem');
  const still=matchMedia('(prefers-reduced-motion:reduce)');
  let active, gesture, timer;
  function stop(){
    clearTimeout(timer);
    if (!active) return;
    const anchor=active, video=anchor.querySelector('video');
    active=null;
    anchor.classList.remove('is-previewing','playing');
    video.pause();
    setTimeout(()=>{
      if (active!==anchor && video.hasAttribute('src')){
        video.removeAttribute('src');
        video.load();
      }
    },260);
    window.dispatchEvent(new CustomEvent('designlovers:look',{detail:null}));
  }
  function preview(anchor, touch=false) {
    if(active===anchor || modal.open) return;
    stop();
    active=anchor;
    anchor.classList.add('is-previewing');
    const {left,top,width,height}=anchor.getBoundingClientRect();
    window.dispatchEvent(new CustomEvent('designlovers:look',{detail:{x:left+width/2,y:top+height/2}}));
    if(!touch && (still.matches || navigator.connection?.saveData))return;
    function play(){
      if(active!==anchor || document.hidden) return;
      const video=anchor.querySelector('video');
      video.muted=true;
      if(!video.hasAttribute('src'))video.src=anchor.dataset.loop;
      video.play().then(()=>{if(active===anchor) anchor.classList.add('playing')}).catch(()=>{});
    }
    if(touch)play();else timer=setTimeout(play,95);
  }
  function openFilm(anchor) {
    stop();
    const id=Number(anchor.dataset.i);
    modal.querySelector('#filmName').textContent=anchor.dataset.title;
    modal.querySelector('.credit').hidden=id!==1;
    issue.hidden=true;
    issue.querySelector('a').href=anchor.href;
    modal.showModal();
    player.src=anchor.href;
    player.play().catch(()=>{});
  }
  player.addEventListener('error',()=>{if(modal.open)issue.hidden=false});
  document.getElementById('close').addEventListener('click',()=>modal.close());
  modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
  modal.addEventListener('close',()=>{player.pause();player.removeAttribute('src');player.load();stop()});
  root.addEventListener('pointerover',e=>{
    const a=e.target.closest('.clip');
    if(a && e.pointerType!=='touch' && !e.buttons)preview(a);
  });
  root.addEventListener('pointerout',e=>{
    if(active && e.pointerType!=='touch' && active.contains(e.target) && !active.contains(e.relatedTarget))stop();
  });
  root.addEventListener('focusin',e=>{
    if(e.target.matches('.clip:focus-visible') && !gesture)preview(e.target);
  });
  root.addEventListener('focusout',e=>{if(e.target===active && !gesture)stop()});
  document.addEventListener('pointerdown',e=>{
    const a=e.target.closest('.clip');
    gesture=null;
    if(!a)stop();
    if(a && e.pointerType==='touch')gesture={a, first:active!==a, x:e.clientX,y:e.clientY};
  },true);
  root.addEventListener('pointercancel',()=>{gesture=null});
  root.addEventListener('pointerup',e=>{
    if(!gesture||e.pointerType!=='touch')return;
    if(Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>16){gesture.swiped=true;return}
    if(gesture.first)preview(gesture.a,true);
  });
  root.addEventListener('click',e=>{
    const a=e.target.closest('.clip');
    if(!a || e.defaultPrevented)return;
    const skip=gesture && e.detail && gesture.a===a && (gesture.first||gesture.swiped);
    gesture=null;
    if(skip){e.preventDefault();return}
    if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button!==0)return;
    if(+a.dataset.i<4 && modal.showModal){e.preventDefault();openFilm(a)}
  });
  window.addEventListener('blur',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape')stop();
  });
})();

(() => {
  'use strict';
  const stage = document.querySelector('main');
  const modal = document.querySelector('#watch');
  const portrait = matchMedia('(max-aspect-ratio: 1/1)');
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  const names = ['studio','kit'];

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
  stage.classList.add('interactive');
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
