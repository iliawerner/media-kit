(() => {
'use strict';
if(location.hash==='#packages') location.replace('/media-kit'+location.search+'#packages');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const touch=matchMedia('(hover: none) and (pointer: coarse)');
const viewer=document.getElementById('watch'), player=viewer.querySelector('video');
const hands=[], clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const rad=Math.PI/180;
let current=null, preview=null, timer=0, scrollFrame=0;

function pointAt(card) {
  let detail=null;
  if(card){
    const r=card.deck.getBoundingClientRect();
    detail={x:r.left+r.width*card.pose.x,y:r.top+r.width*card.pose.y};
  }
  window.dispatchEvent(new CustomEvent('designlovers:look',{detail}));
}

// Only the selected clip gets a decoder. Paint new video frames at their
// native cadence after the spring settles, including on 120 Hz screens.
function stopPreview() {
  clearTimeout(timer);
  if(!preview) return;
  const c=preview;
  preview=null;
  const video=c.video;
  if(!video) return;
  video.pause();
  video.classList.remove('visible');
  // Keep the last decoded frame until the print has faded back in.
  const release=()=>{
    video.removeAttribute('src');
    video.load();
    video.remove();
    if(c.video===video){c.video=null;c.mix=0;c.refresh()}
  };
  if(document.hidden||viewer.open||reduced.matches) release();
  else setTimeout(release,145);
  c.refresh();
}
function playPreview(c) {
  if(c===preview) return;
  stopPreview();
  if(!c||reduced.matches||navigator.connection?.saveData||document.hidden||viewer.open) return;
  preview=c;
  timer=setTimeout(()=>{
    if(c!==preview) return;
    c.mix=0;
    const video=c.video=document.createElement('video');
    video.muted=video.defaultMuted=video.loop=video.playsInline=true;
    video.setAttribute('aria-hidden','true');
    video.disablePictureInPicture=true;
    c.link.append(video);
    function arrived() {
      if(c.video!==video||c!==preview) return;
      c.frame++;
      c.refresh();
      video.requestVideoFrameCallback?.(arrived);
    }
    video.addEventListener('playing',()=>{
      if(c.video!==video||c!==preview) return;
      video.classList.add('visible');
      arrived();
    },{once:true});
    const fail=()=>{if(video===c.video) stopPreview()};
    video.addEventListener('error',fail,{once:true});
    video.src=c.link.dataset.loop;
    video.play().catch(fail);
  },160);
}
function clearSelection() {
  if(current) current.choose(-1);
  stopPreview();
}
function openFilm(c) {
  const {link,img}=c;
  clearSelection();
  viewer.querySelector('#filmName').textContent=link.dataset.title;
  viewer.querySelector('.problem').hidden=true;
  viewer.querySelector('.problem a').href=link.href;
  viewer.querySelector('.credit').hidden=!link.href.endsWith('/fm1.mp4');
  player.poster=img.src;
  player.src=link.href;
  viewer.showModal();
  player.play().catch(()=>{if(player.error&&viewer.open) viewer.querySelector('.problem').hidden=false});
}
viewer.querySelector('#close').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',e=>{
  if(e.target!==viewer) return;
  const r=viewer.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) viewer.close();
});
viewer.addEventListener('close',()=>{
  player.pause();
  player.removeAttribute('src');
  player.removeAttribute('poster');
  player.load();
  onScroll();
});
player.addEventListener('error',()=>{
  if(viewer.open&&player.hasAttribute('src')) viewer.querySelector('.problem').hidden=false;
});

function spring(body, key, target, speed, dt) {
  const v='v'+key;
  if(reduced.matches){body[key]=target;body[v]=0;return false}
  let x=body[key], velocity=body[v]||0;
  const steps=Math.ceil(dt/.007);
  for(let i=0;i<steps;i++){
    velocity+=((target-x)*speed*speed-1.61*speed*velocity)*dt/steps;
    x+=velocity*dt/steps;
  }
  const moving=Math.abs(x-target)>.00025||Math.abs(velocity)>.004;
  body[key]=moving?x:target;body[v]=moving?velocity:0;
  return moving;
}
function mount(deck,side) {
  const hand=deck.parentElement;
  const info=hand.querySelector('.detail');
  let w=0,h=0,frame=0,prev=0,surface=null;
  let picked=-1,mode='',finger=null,swiped=false,near=false,front=side?0:3;
  const aim={x:0,y:0},motion={spread:0,tx:0,ty:0};
  const cards=[...deck.querySelectorAll('.card')].map((link,i)=>{
    const [x,y,roll]=side?
      [[.263,.258,-13],[.418,.208,-4],[.581,.216,7],[.735,.268,17]][i]:
      [[.265,.267,-17],[.42,.216,-6.5],[.58,.207,4],[.737,.255,14]][i];
    const img=link.querySelector('img');
    return {link,deck,i,img,pan:Number(img.dataset.pan)||0,refresh,x,y,roll,pose:{x,y},
      rank:side?3-i:i,lift:0,push:0,wave:0,mix:0,frame:0,video:null};
  });
  const api={deck,choose,cards,front,active:()=>picked,mode:()=>mode};
  hands.push(api);
  function refresh(){if(!frame&&!document.hidden) frame=requestAnimationFrame(paint)}
  function measure(){
    const box=deck.getBoundingClientRect();
    w=box.width;h=box.height;
    refresh();
  }
  function choose(index,input=''){
    if(viewer.open&&index!==-1) return;
    if(picked===index&&mode===input) return;
    if(index!==-1&&current&&current!==api) current.choose(-1);
    if(index!==-1&&picked!==-1&&!reduced.matches){
      const direction=Math.sign(index-picked);
      for(const c of cards) c.vwave=(c.vwave||0)*.24+direction*1.65/(1+Math.abs(c.i-index));
    }
    picked=index;mode=input;
    if(index<0){
      if(current===api){current=null;pointAt(null);stopPreview()}
      near=false;
    }else{
      current=api;
      const c=cards[index];
      info.firstElementChild.textContent=c.link.dataset.short;
      info.lastElementChild.textContent=c.link.dataset.meta;
      pointAt(c);
      playPreview(c);
    }
    hand.classList.toggle('picking',index!==-1);
    if(input!=='mouse') aim.x=aim.y=0;
    refresh();
  }
  function paint(now) {
    frame=0;
    if(!w||!h||document.hidden) return;
    const dt=prev?clamp((now-prev)/1000,.001,.043):.0167;
    prev=now;
    let moving=false;
    function move(b,k,n,speed){
      if(spring(b,k,n,speed,dt)) moving=true;
    }
    move(motion,'spread',near||picked>=0?1:0,15);
    move(motion,'tx',aim.x,20);
    move(motion,'ty',aim.y,20);
    for(const c of cards){
      const selected=c.i===picked,dist=c.i-picked;
      move(c,'lift',selected?1:0,selected?18:14.5);
      move(c,'push',picked<0||selected?0:Math.sign(dist)/(1+.45*(Math.abs(dist)-1)),16);
      move(c,'wave',0,13);
      const t=c.lift,spread=motion.spread,outer=c.i-1.5;
      const atRest=c.x+outer*.014*spread;
      if(selected) c.centered=mode==='touch';
      const toX=c.centered ? .5 : .5+outer*.133;
      const shift=c.push*(.048-.019*Math.abs(outer));
      const rx=rad*((-5.5+c.rank*1.7)*(1-t)-motion.ty*8*t);
      const ry=rad*(outer*3.5*(1-t)+motion.tx*9*t);
      const rz=rad*((c.roll+outer*1.55*spread+2*c.push)*(1-t)+t*(outer*.75+motion.tx*1.18)+c.wave*28);
      const x=atRest+(toX-atRest)*t+shift+c.wave*.13;
      const arc=t*(1-t);
      const y=c.y+(.128-c.y)*t-.084*arc+Math.abs(c.push)*.050*(1-t)-.008*spread*(1-t)-c.wave*.16;
      const z=.003*c.rank+.282*t;
      const curl=.015*(1-t)+clamp(-c.vlift*.019+c.wave*.36+.055*motion.tx*t,-.146,.146);
      c.pose={x,y,z,rx,ry,rz,curl,lift:t};
      c.layer=c.rank+(t>.45?5+t*5:0);
      if(c.pan) c.link.style.setProperty('--crop',100*(1-t)*c.pan+'%');
      c.outline=selected&&mode==='key';
      c.link.style.transform='translate(-50%,-50%) translate('+((x-.5)*w)+'px,'+(y*w-h/2)+'px) perspective('+(w*1.55)+'px) translateZ('+(z*w)+'px) rotateZ('+rz+'rad) rotateX('+rx+'rad) rotateY('+ry+'rad)';
      if(c.mix>0&&preview!==c){
        c.mix=Math.max(0,c.mix-dt*7.5);
        moving=true;
      }else if(c.video?.readyState>=2&&!c.video.paused){
        c.mix=Math.min(1,c.mix+dt*5.4);
        if(c.mix<1) moving=true;
        if(!c.video.requestVideoFrameCallback){moving=true;c.frame++}
      }
    }
    const ordered=cards.slice().sort((a,b)=>a.layer-b.layer);
    ordered.forEach((c,i)=>c.link.style.zIndex=i+1);
    surface?.(ordered,w,h);
    if(moving) refresh();else prev=0;
  }

  // Hit-test against the resting fan instead of feeding the spring's changing
  // bounds back into hover. Keep the upper part of the lifted card interactive.
  function hit(x,y,retained=false) {
    if(retained&&picked>=0){
      const {pose}=cards[picked];
      const dx=Math.abs(x-pose.x);
      // The lifted preview owns the upper strip. Below it, always use
      // the same four exposed regions, even during an interrupted spring.
      if(y<.186&&dx<.303) return picked;
    }
    let best=-1;
    for(const c of cards){
      const a=c.roll*rad,dx=x-c.x,dy=clamp(y,.184,.31)-c.y;
      if(Math.abs(dx*Math.cos(a)+dy*Math.sin(a))>.248) continue;
      if(Math.abs(dy*Math.cos(a)-dx*Math.sin(a))>.144) continue;
      if(best<0||c.rank>cards[best].rank) best=c.i;
    }
    return best<0?Math.round(clamp((x-.26)/.16,0,3)):best;
  }
  function coords(e){
    const box=deck.getBoundingClientRect();
    return [(e.clientX-box.left)/box.width,(e.clientY-box.top)/box.width];
  }
  deck.addEventListener('pointerenter',e=>{
    if(e.pointerType!=='touch'){near=true;refresh()}
  });
  deck.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'){
      if(!finger||finger.id!==e.pointerId) return;
      const diff=finger.x-e.clientX;
      if(!swiped&&Math.abs(diff)>Math.max(22,Math.abs(e.clientY-finger.y)*1.2)){
        swiped=true;
        choose((finger.start+Math.sign(diff)+4)%4,'touch');
      }
      return;
    }
    if(e.buttons||viewer.open) return;
    const [x,y]=coords(e);
    if((y<.067&&picked===-1)||y>.445||x<-.02||x>1.02) return;
    let next=hit(x,y,true);
    if(picked!==-1&&next!==picked){
      const bias=Math.sign(picked-next)*.012;
      if(hit(x+bias,y,true)===picked) next=picked;
    }
    choose(next,'mouse');
    const {pose}=cards[next];
    aim.x=clamp((x-pose.x)*3.8,-1,1);
    aim.y=clamp((y-pose.y)*6.4,-1,1);
    refresh();
  });
  deck.addEventListener('pointerleave',e=>{
    if(e.pointerType==='touch') return;
    near=false;
    if(mode==='mouse') choose(-1);
    refresh();
  });
  deck.addEventListener('pointerdown',e=>{
    swiped=false;
    if(e.pointerType!=='touch'||!e.isPrimary) return;
    finger={id:e.pointerId,x:e.clientX,y:e.clientY,start:picked<0?front:picked};
    deck.setPointerCapture(e.pointerId);
  });
  deck.addEventListener('pointercancel',()=>{finger=null;swiped=false});
  deck.addEventListener('pointerup',e=>{
    if(!finger||e.pointerId!==finger.id) return;
    finger=null;
    if(swiped) return;
    const [x,y]=coords(e);
    const active=picked<0?null:cards[picked];
    if(active&&Math.abs(x-active.pose.x)<.3&&Math.abs(y-active.pose.y)<.17){
      active.link.click();
    }else{
      const next=hit(x,y);
      choose(next,'touch');
    }
    swiped=true;
  });
  deck.addEventListener('click',e=>{
    if(swiped&&e.detail){e.preventDefault();swiped=false;return}
    if(e.button!==0||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey) return;
    const link=e.target.closest('.card');
    const c=e.detail&&mode==='mouse'?cards[picked]:cards.find(c=>c.link===link);
    if(!c) return;
    if(link!==c.link){e.preventDefault();c.link.click();return}
    if(c.link.hasAttribute('aria-haspopup')&&viewer.showModal){e.preventDefault();openFilm(c)}
  });
  for(const c of cards){
    c.link.addEventListener('focus',()=>{
      if(c.link.matches(':focus-visible')&&!viewer.open) choose(c.i,'key');
    });
    c.link.addEventListener('blur',()=>{if(mode==='key') choose(-1)});
    c.link.addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();cards[(c.i+(e.key==='ArrowRight'?1:3))%4].link.focus();
      }
      if(e.key==='Escape') {choose(-1);c.link.blur()}
    });
  }
  deck.classList.add('enhanced');
  measure();
  if(window.ResizeObserver) new ResizeObserver(measure).observe(deck);
  else window.addEventListener('resize',measure);
  if(window.cardSurface) window.cardSurface(deck,cards,refresh).then(result=>{
    surface=result;refresh();
  }).catch(()=>{ /* CSS uses the same poses and decoder. */ });
}

function onScroll(){
  if(scrollFrame||document.hidden||viewer.open) return;
  scrollFrame=requestAnimationFrame(()=>{
    scrollFrame=0;
    let closest=null,best=Infinity;
    for(const api of hands){
      const box=api.deck.getBoundingClientRect();
      const middle=(box.top+box.bottom)/2;
      if(middle<0||middle>innerHeight) continue;
      const dist=Math.abs(middle-innerHeight*.5);
      if(dist<best){closest=api;best=dist}
    }
    if(current){
      const r=current.deck.getBoundingClientRect();
      if(r.bottom<0||r.top>innerHeight) clearSelection();
      else {pointAt(current.cards[current.active()]);return}
    }
    if(touch.matches) playPreview(closest?.cards[closest.front]);
  });
}
document.querySelectorAll('.deck').forEach(mount);
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',onScroll);
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('.deck')&&!viewer.open) clearSelection();
});
window.addEventListener('blur',clearSelection);
window.addEventListener('focus',onScroll);
document.addEventListener('visibilitychange',()=>{
  if(document.hidden) clearSelection();
  else {hands.forEach(hand=>hand.cards[0].refresh());onScroll()}
});
reduced.addEventListener?.('change',()=>{clearSelection();onScroll()});
onScroll();
})();
