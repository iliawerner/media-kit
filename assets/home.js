(() => {
'use strict';
if(location.hash==='#packages') location.replace('/media-kit'+location.search+'#packages');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const portrait=matchMedia('(max-aspect-ratio: 6/5)');
const viewer=document.getElementById('watch'), player=viewer.querySelector('video');
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const rad=Math.PI/180;
const gallery=document.querySelector('.gallery');
const keys=[...document.querySelectorAll('.key')];
let current=null,preview=null,timer=0,mode='',group=-1;
let surface=null,w=0,h=0,frame=0,prev=0;

function pointAt(card) {
  let detail=null;
  if(card){
    const r=card.link.getBoundingClientRect();
    detail={x:r.left+r.width/2,y:r.top+r.height/2};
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
    c.print.append(video);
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
  if(current) select(null);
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
  refresh();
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
// Use the layout of the links themselves as the resting geometry. The CSS
// fallback and the WebGL pass share each print's transform and hit target.
const cards=[...gallery.querySelectorAll('.card')].map((link,i)=>({
  link,i,group:Math.floor(i/4),print:link.querySelector('.print'),img:link.querySelector('img'),
  lift:0,show:0,dim:0,tx:0,ty:0,aimX:0,aimY:0,mix:0,frame:0,video:null,refresh
}));
function refresh(){
  if(!frame&&!document.hidden) frame=requestAnimationFrame(draw);
}
function measure(){
  const r=gallery.getBoundingClientRect();
  w=r.width;h=r.height;
  if(!w||!h) return;
  for(const c of cards){
    const s=getComputedStyle(c.link);
    c.size=parseFloat(s.width)/w;
    c.x=parseFloat(s.getPropertyValue('--x'))/100;
    c.y=parseFloat(s.getPropertyValue('--y'))*h/w/100;
    c.turn=parseFloat(s.getPropertyValue('--turn'));
  }
  refresh();
}
function highlight(n){
  if(n===group) return;
  group=n;
  refresh();
}
function select(card,from=''){
  if(viewer.open&&card) return;
  if(current===card&&from===mode) return;
  if(current){
    current.link.classList.remove('selected');
    current.aimX=current.aimY=0;
    keys[current.group].classList.remove('related');
  }
  current=card;
  mode=from;
  if(card){
    group=-1;
    card.link.classList.add('selected');
    keys[card.group].classList.add('related');
  }
  playPreview(card);
  pointAt(card);
  refresh();
}
function draw(now){
  frame=0;
  if(!w||!h||document.hidden) return;
  const dt=prev?clamp((now-prev)/1000,.001,.043):.0167;
  prev=now;
  let moving=false;
  function move(body,key,to,speed){
    if(spring(body,key,to,speed,dt)) moving=true;
  }
  const ratio=h/w;
  const narrow=portrait.matches;
  for(const c of cards){
    const active=c===current;
    const related=group===c.group;
    const dim=group>=0&&!related;
    move(c,'lift',active?1:0,active?17.6:15);
    move(c,'show',related?1:0,17.5-c.i%4*1.35);
    move(c,'dim',dim?1:0,14);
    move(c,'tx',c.aimX,19);
    move(c,'ty',c.aimY,19);
    const t=c.lift, g=c.show*(1-t);
    const reach=narrow?Math.min(.785,.43*ratio):Math.min(.265,.441*ratio);
    // In portrait keep the preview on the same side of the keys as its pin.
    // In landscape leave the centre clear so either key remains clickable.
    let destX=clamp(c.x,.52*reach+.015,1-.52*reach-.015);
    let destY=clamp(c.y,.316*reach+.012,ratio-.316*reach-.012);
    if(narrow){
      destX=ratio>1.4?.5:destX;
      destY=ratio*(c.group===0?.16:.84);
    }else if(c.i%4===0||c.i%4===3){
      destX+=c.group ? .018 : -.018;
      const inset=Math.max(.311*reach+.012,.13*ratio);
      destY=c.i%4===0 ? inset : ratio-inset;
    }
    const x=c.x+(destX-c.x)*t;
    const y=c.y+(destY-c.y)*t+(c.y>ratio*.5 ? .004 : -.004)*g;
    const z=.23*t+.08*g-.032*c.dim;
    const size=c.size+(reach*(1-.23/1.55)-c.size)*t;
    const rx=rad*((c.i%2?4:-4)*(1-t)-c.ty*8*t);
    const ry=rad*((c.x-.5)*12*(1-t)+c.tx*9*t);
    const rz=rad*(c.turn*(1-t-.46*g)+t*(c.tx+Math.sign(c.turn)*.75));
    const curl=.01*(1-t)+clamp(-c.vlift*.014+c.tx*.044*t,-.118,.118);
    c.pose={x,y,z,rx,ry,rz,curl,lift:t+.45*g,size,lightLevel:1-.30*c.dim+.054*g};
    c.outline=active&&mode==='key';
    c.layer=active?40:c.lift>.1?20+c.i:2+c.i;
    c.link.style.zIndex=c.layer;
    c.print.style.transform='translate('+((x-c.x)*w)+'px,'+((y-c.y)*w)+'px) perspective('+(w*1.55)+'px) translateZ('+(z*w)+'px) rotateZ('+rz+'rad) rotateX('+rx+'rad) rotateY('+ry+'rad) scale('+(size/c.size)+')';
    if(c.mix>0&&preview!==c){
      c.mix=Math.max(0,c.mix-dt*7.5);
      moving=true;
    }else if(c.video?.readyState>=2&&!c.video.paused){
      c.mix=Math.min(1,c.mix+dt*5.4);
      if(c.mix<1) moving=true;
      if(!c.video.requestVideoFrameCallback){moving=true;c.frame++}
    }
  }
  surface?.(cards.slice().sort((a,b)=>a.layer-b.layer),w,h);
  if(moving) refresh();else prev=0;
}
function aim(c,e){
  const r=c.print.getBoundingClientRect();
  c.aimX=clamp(2*(e.clientX-r.left)/r.width-1,-1,1);
  c.aimY=clamp(2*(e.clientY-r.top)/r.height-1,-1,1);
  refresh();
}

for(const [i,key] of keys.entries()){
  function on(){
    clearSelection();
    highlight(i);
  }
  function off(){if(group===i) highlight(-1)}
  key.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch') on()});
  key.addEventListener('pointerleave',off);
  key.addEventListener('focus',()=>{if(key.matches(':focus-visible')) on()});
  key.addEventListener('blur',off);
}
function neighbour(c,direction){
  return cards[4*c.group+(c.i%4+direction+4)%4];
}
let finger=null,swallowed=false;
for(const c of cards){
  const link=c.link;
  link.addEventListener('pointerenter',e=>{
    if(e.pointerType==='touch'||e.buttons||viewer.open) return;
    select(c,'mouse');
    aim(c,e);
  });
  link.addEventListener('pointerleave',e=>{
    if(e.pointerType!=='touch'&&current===c&&mode==='mouse') select(null);
  });
  link.addEventListener('pointermove',e=>{
    if(e.pointerType!=='touch'){
      if(!e.buttons&&mode==='mouse'&&current===c) aim(c,e);
      return;
    }
    if(!finger||finger.id!==e.pointerId||swallowed) return;
    const diff=finger.x-e.clientX;
    if(Math.abs(diff)>Math.max(24,Math.abs(e.clientY-finger.y)*1.25)){
      swallowed=true;
      select(neighbour(finger.card,Math.sign(diff)),'touch');
    }
  });
  link.addEventListener('pointerdown',e=>{
    swallowed=false;
    if(e.pointerType!=='touch'||!e.isPrimary) return;
    finger={id:e.pointerId,x:e.clientX,y:e.clientY,card:c};
    link.setPointerCapture(e.pointerId);
  });
  link.addEventListener('pointerup',e=>{
    if(finger?.id!==e.pointerId) return;
    finger=null;
    if(swallowed) return;
    if(current!==c||mode!=='touch'){
      select(c,'touch');
      swallowed=true;
    }
  });
  link.addEventListener('pointercancel',()=>{finger=null;swallowed=false});
  link.addEventListener('click',e=>{
    if(swallowed&&e.detail){e.preventDefault();swallowed=false;return}
    if(e.button!==0||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey) return;
    if(link.hasAttribute('aria-haspopup')&&viewer.showModal){e.preventDefault();openFilm(c)}
  });
  link.addEventListener('focus',()=>{
    if(link.matches(':focus-visible')&&!viewer.open&&!finger) select(c,'key');
  });
  link.addEventListener('blur',()=>{if(current===c&&mode==='key') select(null)});
  link.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      neighbour(c,e.key==='ArrowRight'?1:-1).link.focus();
    }
    if(e.key==='Escape'){clearSelection();link.blur()}
  });
}
function reset(){
  finger=null;
  highlight(-1);
  clearSelection();
}
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('.card')&&!viewer.open) clearSelection();
});
window.addEventListener('blur',reset);
window.addEventListener('resize',measure,{passive:true});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden) reset();else measure();
});
reduced.addEventListener?.('change',reset);
if(window.ResizeObserver) new ResizeObserver(measure).observe(gallery);
gallery.classList.add('enhanced');
measure();
if(window.cardSurface) window.cardSurface(gallery,cards,refresh).then(result=>{
  surface=result;
  refresh();
}).catch(()=>{ /* The CSS fallback uses the same poses and decoder. */ });
})();
