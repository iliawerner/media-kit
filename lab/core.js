(() => {
  'use strict';
  const films = [
  {
    "name": "Busicom 141-PF",
    "stat": "3D · 20s",
    "label": "Play Busicom 141-PF, 3D, 20s",
    "img": "/assets/production/busicom.webp",
    "loop": "/assets/production/busicom-loop.mp4",
    "href": "/assets/production/busicom.mp4"
  },
  {
    "name": "M-VAVE FM-1",
    "stat": "3D · 30s",
    "label": "Play M-VAVE FM-1, 3D, 30s",
    "img": "/assets/production/fm1.webp",
    "loop": "/assets/production/fm1-loop.mp4",
    "href": "/assets/production/fm1.mp4"
  },
  {
    "name": "Winamp",
    "stat": "2D · 42s",
    "label": "Play Winamp, 2D, 42s",
    "img": "/assets/production/winamp-window.jpg",
    "loop": "/assets/production/winamp-loop.mp4",
    "href": "/assets/production/winamp.mp4"
  },
  {
    "name": "Faces of Japan",
    "stat": "2D · 21s",
    "label": "Play Faces of Japanese Design, 2D, 21s",
    "img": "/assets/clips/faces.webp",
    "loop": "/assets/production/japan-loop.mp4",
    "href": "/assets/production/japan.mp4"
  },
  {
    "name": "“Clean” Design",
    "stat": "616K views",
    "label": "Watch The Hidden Cost of “Clean” Design on YouTube, 616K views",
    "img": "/assets/clips/clean.webp",
    "loop": "/assets/clips/clean.mp4",
    "href": "https://www.youtube.com/watch?v=4rD3lHLu8Bk"
  },
  {
    "name": "“Obsolete” Tech",
    "stat": "322K views",
    "label": "Watch I Revived “Obsolete” Technology to Prove Good Products Are Bad for the Economy on YouTube, 322K views",
    "img": "/assets/clips/obsolete.webp",
    "loop": "/assets/clips/obsolete.mp4",
    "href": "https://www.youtube.com/watch?v=H-gJZcHuy8o"
  },
  {
    "name": "Liquid Glass",
    "stat": "312K views",
    "label": "Watch Apple Design: Liquid Glass Is Finally Usable (iOS 27) on YouTube, 312K views",
    "img": "/assets/clips/glass.webp",
    "loop": "/assets/clips/glass.mp4",
    "href": "https://www.youtube.com/watch?v=FCqm6jN3XQw"
  },
  {
    "name": "Twenty Pixels",
    "stat": "324K views",
    "label": "Watch Apple Design: The twenty pixels that changed design forever on YouTube, 324K views",
    "img": "/assets/clips/pixels.webp",
    "loop": "/assets/clips/pixels.mp4",
    "href": "https://www.youtube.com/watch?v=YElVQqNwrJ4"
  }
];
  const logo = '<h1 class="wordmark"><span tabindex="0"><span class="living-type"><img src="/assets/production/gothic-bb749f5812.webp" width="836" height="471" fetchpriority="high" alt="Design Lovers" draggable="false"><canvas width="592" height="352" aria-hidden="true"></canvas></span></span></h1>';
  function heading(section) {
    const [to,title,description]=section
      ? ['/media-kit','Media Kit','Audience insights and contacts for YouTube partnerships.']
      : ['/studio','Studio','The animation studio behind Design Lovers.'];
    return `<a class="destination" href="${to}"><h2>${title}</h2><p>${description}</p></a>`;
  }
  function card(i) {
    const item=films[i];
    const action=i<4?'aria-haspopup="dialog"':'target="_blank" rel="noopener noreferrer"';
    return `<a class="clip" data-i="${i}" aria-label="${item.label}" draggable="false" ${action} href="${item.href}"><img src="${item.img}" alt="" draggable="false" width="576" height="324"><video muted playsinline loop preload="none" disablepictureinpicture aria-hidden="true"></video></a>`;
  }
  window.DL={logo,heading,card,films};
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
    const film=films[anchor.dataset.i];
    active=anchor;
    anchor.classList.add('is-previewing');
    const {left,top,width,height}=anchor.getBoundingClientRect();
    window.dispatchEvent(new CustomEvent('designlovers:look',{detail:{x:left+width/2,y:top+height/2}}));
    if(!touch && (still.matches || navigator.connection?.saveData))return;
    function play(){
      if(active!==anchor || document.hidden) return;
      const video=anchor.querySelector('video');
      video.muted=true;
      if(!video.hasAttribute('src'))video.src=film.loop;
      video.play().then(()=>{if(active===anchor) anchor.classList.add('playing')}).catch(()=>{});
    }
    if(touch)play();else timer=setTimeout(play,95);
  }
  function openFilm(anchor) {
    stop();
    const id=Number(anchor.dataset.i);
    modal.querySelector('#filmName').textContent=films[id].name;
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
    if(/^[1-6]$/.test(e.key) && !modal.open && !e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.shiftKey && !e.repeat){
      const target=['type','paper','roles','edit','product','projector'][Number(e.key)-1];
      if(!location.pathname.endsWith('/'+target))location.href='/lab/'+target;
    }
  });
})();
