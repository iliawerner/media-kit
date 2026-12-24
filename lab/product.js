{
  const {logo, heading, card} = window.DL;
  const main = document.querySelector('main');
  const image = (part, cls='') =>
    `<img class="${cls}" alt="" width="1200" height="960" draggable="false" src="/lab/product-${part}.webp">`;

  function choice(id) {
    const line = id ? '<em>Your product</em> in our films.' : 'A film about <em>your product.</em>';
    const text = heading(id).replace('</h2>', `</h2><p class="promise">${line}</p>`);
    return `<section class="offer" data-side="${id ? 'channel':'studio'}" aria-label="${id ? 'Channel partnerships' : 'Animation production'}">
      ${text}
      <div class="examples">${[0,1,2,3].map(i=>card(i+4*id)).join('')}</div>
    </section>`;
  }

  main.innerHTML = `
    <div class="showcase" data-scene="rest">
      ${logo}
      ${choice(0)}
      <button class="product" type="button" aria-label="Take apart the FM-1">
        <span class="screen" aria-hidden="true">
          <video muted playsinline loop preload="none" disablepictureinpicture poster="/lab/host.webp" src="/lab/product-host.mp4"></video>
        </span>
        <span class="caster"></span>
        <span class="rig" aria-hidden="true">
          <span class="pieces">
            ${[0,1,2,3].map(n=>image(n,'layer')).join('')}
            ${image('fm','hero')}
          </span>
          ${image('desk','desk-unit')}
        </span>
      </button>
      ${choice(1)}
    </div>`;

  const scene = main.querySelector('.showcase');
  const product = main.querySelector('.product');
  const shot = product.querySelector('video');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const next = {rest:'studio',studio:'channel',channel:'rest'};
  const label = {
    rest:'Take apart the FM-1',
    studio:'Put the FM-1 in a Design Lovers video',
    channel:'Return to the FM-1 product view'
  };
  let endTimer;
  function show(state) {
    clearTimeout(endTimer);
    if (scene.dataset.scene===state) return;
    scene.dataset.scene=state;
    product.setAttribute('aria-label', label[state]);
    if (state==='channel' && !reduced.matches && !navigator.connection?.saveData) {
      shot.muted=true;
      shot.play().catch(()=>{});
    } else shot.pause();
  }
  function release() {
    clearTimeout(endTimer);
    endTimer=setTimeout(()=>show('rest'),115);
  }
  for(const side of scene.querySelectorAll('.offer')){
    side.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch') show(side.dataset.side)});
    side.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch') release()});
    side.addEventListener('pointerdown',()=>show(side.dataset.side));
    side.addEventListener('focusin',()=>show(side.dataset.side));
    side.addEventListener('focusout',release);
  }
  product.addEventListener('click',()=>show(next[scene.dataset.scene]));
  product.addEventListener('pointermove',e=>{
    if(reduced.matches || e.pointerType==='touch')return;
    const rect=product.getBoundingClientRect();
    const x=(e.clientX-rect.left)/rect.width-.5;
    const y=(e.clientY-rect.top)/rect.height-.5;
    product.style.setProperty('--pitch',(-y*13)+'deg');
    product.style.setProperty('--yaw',(x*15)+'deg');
  });
  product.addEventListener('pointerleave',()=>{
    product.style.removeProperty('--pitch');
    product.style.removeProperty('--yaw');
  });
  window.addEventListener('keydown',e=>{if(e.key==='Escape')show('rest')});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)show('rest')});
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('.product,.offer'))show('rest')});
}
