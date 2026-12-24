{
  const {logo,heading,card}=window.DL;
  const stage=document.querySelector('main');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const content=(n)=>`
    <section class="chapter">
      ${heading(n)}
      <div class="frames" role="group" aria-label="${n?'Popular videos':'Studio films'}">
        ${(n?[4,7,5,6]:[0,1,2,3]).map(card).join('')}
      </div>
    </section>`;
  stage.innerHTML=`
    <div class="reveal">
      <div class="photo">
        <img alt="" fetchpriority="high" src="/lab/host.webp">
        <video muted playsinline loop preload="none" aria-hidden="true" src="/lab/product-host.mp4"></video>
        <img class="miniature" alt="" fetchpriority="high" src="/lab/miniature.webp">
      </div>
      <div class="split"></div>
      <input type="range" min="0" max="100" value="50" aria-label="Reveal the animation studio" aria-valuetext="Half sculpture, half live footage">
    </div>
    ${logo}
    <div class="chapters">${content(0)}${content(1)}</div>`;
  const room=stage.querySelector('.reveal'), handle=room.querySelector('input');
  const video=room.querySelector('video');
  const topics=stage.querySelectorAll('.chapter');
  let idle, cleanup, auto, finger;
  // Keep the two portraits aligned until the cut has passed the face.
  function reveal(value, source=false){
    const pct=Math.max(0,Math.min(100,value));
    room.style.setProperty('--cut',pct+'%');
    if(!source)handle.value=pct;
    handle.setAttribute('aria-valuetext',Math.round(pct)+'% animation');
    if(pct<17 && !reduced.matches && !navigator.connection?.saveData){
      if(!auto){
        auto=true;
        clearTimeout(cleanup);
        idle=setTimeout(()=>{video.play().then(()=>{if(auto)video.classList.add('on')}).catch(()=>{})},340);
      }
    }else if(auto){
      auto=false; clearTimeout(idle);
      video.classList.remove('on');
      cleanup=setTimeout(()=>{video.pause();video.currentTime=0},140);
    }
  }
  topics.forEach((item,i)=>{
    const choose=()=>reveal(i?0:100);
    item.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')choose()});
    item.addEventListener('focusin',choose);
    item.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')choose()});
    item.addEventListener('focusout',()=>reveal(50.8));
  });
  stage.addEventListener('pointermove',e=>{
    if(finger||e.buttons||e.pointerType==='touch'||e.target.closest('.chapter'))return;
    const x=e.clientX/innerWidth;
    reveal(50.8-(x-.5)*125);
  });
  stage.addEventListener('pointerleave',e=>{if(!finger&&e.pointerType!=='touch')reveal(50.8)});
  handle.addEventListener('input',()=>reveal(+handle.value,true));
  handle.addEventListener('pointerdown',()=>{finger=true;room.classList.add('hold')});
  function release(){finger=false;room.classList.remove('hold')}
  for(const type of ['pointerup','pointercancel'])window.addEventListener(type,release);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reveal(50.8)});
  window.addEventListener('blur',()=>reveal(50.8));
}
