{
  const {logo, heading, card, films} = window.DL;
  const main = document.querySelector('main');
  const reel = i => `
    <section class="reel reel-${i ? 'b' : 'a'}" aria-label="${i ? 'Channel' : 'Studio'}">
      <span class="stock" aria-hidden="true"></span><span class="pin"></span>
      ${heading(i)}
      <div class="gates">
        ${Array.from({length:4}, (_,k) => {
          const n = i*4+k;
          return `<div class="gate" data-n="${i?'B':'A'}0${k+1}" data-print="${films[n].stat}">${card(n)}</div>`;
        }).join('')}
      </div>
      <span class="stamp" aria-hidden="true">DL 35 &nbsp; ${i?'250D':'500T'} • ${i?'B':'A'} ▸</span>
    </section>`;
  main.innerHTML = `<div class="cinema">
    <svg class="leader" aria-hidden="true">
      <defs>
        ${[
          ['#614230','#ffe7cc','#6e3821','#2c1512','#ac6039','#3c2118','#602e15'],
          ['#2a3751','#d7e2f5','#28466b','#131a30','#528fd6','#21334f','#513739']
        ].map((colors,i)=>`
        <linearGradient id="emulsion${i}" x1="${i}" x2="${1-i}" y1="0" y2=".3">
          ${colors.map((color,j)=>`<stop stop-color="${color}" offset="${[0,.051,.145,.28,.5,.69,1][j]}"/>`).join('')}
        </linearGradient>`).join('')}
      </defs>
      <g class="tape-A"></g><g class="tape-B"></g>
    </svg>
    <div class="lens">${logo}<div class="socket"></div>
      <canvas class="ball" aria-hidden="true" width="180" height="189"></canvas><div class="glimmer"></div>
    </div>
    <div class="rays"></div><div class="screen"><canvas width="800" height="450" aria-hidden="true"></canvas></div>
    ${reel(0)}${reel(1)}
  </div>`;

  const q = s=>main.querySelector(s);
  const cinema=q('.cinema'), lens=q('.lens'), ball=q('.ball'), beam=q('.rays');
  const reels=[...main.querySelectorAll('.reel')], leaders=[q('.tape-A'),q('.tape-B')];
  const screen=q('.screen'), output=screen.querySelector('canvas').getContext('2d');
  const still=q('.living-type img'), live=q('.living-type canvas');
  const ballCtx=ball.getContext('2d');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(x,a,b)=>Math.min(b,Math.max(x,a));
  const gaze=detail=>window.dispatchEvent(new CustomEvent('designlovers:look',{detail}));

  /* Project a ribbon with two cubic bends and a varying twist. Cut both
     rows of perforations from the acetate, including the sharp return. */
  function leader(i,r,x,y) {
    const reel=reels[i], p=reel.querySelector('.pin').getBoundingClientRect();
    const w=r.width,h=r.height;
    const side=i?-1:1;
    const u=i?r.right-p.x:p.x-r.left, v=p.y-r.y;
    const sx=i?r.right-x:x-r.x, sy=y-r.y;
    const isTall=h>w;
    const depth=reel.offsetHeight;
    const wing=isTall ? .057 : .087;
    const bend=(i ? .23 : .255)*h;
    const c=[
      [u+.009*w,v], [-.014*w,v+.005*h],[-.003*w,bend+.105*h],[wing*w,bend],
      [(wing+.13)*w, bend-.14*h], [sx*.64,sy+.06*h],[sx,sy]
    ];
    function point(t,z){
      const a=t<.5?0:3, b=2*t-(a?1:0), g=1-b;
      const f=j=>g**3*c[a][j]+3*b*g**2*c[a+1][j]+3*b*b*g*c[a+2][j]+b**3*c[a+3][j];
      const X=f(0),Y=f(1);
      const d=isTall ? .175 : .57;
      const radius=depth*.5*((1-t)**9 + d*4*t*(1-t) + t**6*.16);
      const skew=-side*Math.min(1,4*t)*Math.sin(t*5.4)*.55;
      return [(i?w-X:X)+z*radius*skew,Y+z*radius];
    }
    const span=(lo,hi,z)=>{
      const n=Math.ceil(62*Math.abs(hi-lo));
      return Array.from({length:n+1},(_,k)=>point(lo+(hi-lo)*k/n,z));
    };
    const polygon=pts=>'M'+pts.map(([x,y])=>x.toFixed(1)+' '+y.toFixed(1)).join('L')+'Z';
    const band=(a,b)=>polygon([...span(0,1,a),...span(1,0,b)]);
    const ink=i?'#b5ddff':'#ffbc6a';
    let stock=band(-1,1), gates='';
    for(let k=0;k<50;k++){
      const t=(k+.22)/50, end=t+.0097;
      for(const s of [-1,1]){
        stock+=polygon([point(t,.79*s),point(end,.79*s),point(end,.934*s),point(t,.934*s)]);
      }
      if(k%7===0 && k<48) {
        const b=Math.min(1,t+.13);
        gates+=polygon([...span(t,b,-.64),...span(b,t,.64)]);
      }
    }
    leaders[i].innerHTML=`<path d="${stock}" fill-rule="evenodd" fill="url(#emulsion${i})" stroke="${ink}" stroke-opacity=".52" stroke-width=".46"/>
      <path d="${gates}" fill="#0a080f" fill-opacity=".42"/>
      <path d="${band(-.75,-.72)}" opacity=".36" fill="${ink}"/>`;
  }

  let hand=null, selected=null, motionId=0, until=0, projectionId=0, lastPaint=-100;
  let poppedUntil=0, releaseTimer, clickGuard=0, drift=0, swing=0, rise=0, drop=0;
  const readEye=()=>{
    if(!still.complete || !still.naturalWidth) return;
    const active=live.parentNode.classList.contains('active');
    const src=active ? live : still;
    const k=active ? live.width/861.36 : 1;
    ballCtx.clearRect(0,0,180,189);
    ballCtx.drawImage(src,(118.5+(active?11:0))*k,(280.9+(active?27.5:0))*k,160*k,168*k,0,0,180,189);
  };
  function draw(t){
    motionId=0;
    const r=cinema.getBoundingClientRect(), b=lens.getBoundingClientRect();
    if(!r.width) return;
    const x=b.x+b.width*.2432, y=b.y+b.height*.7665;
    const goal=hand?.lost || t<poppedUntil ? 1 : 0;
    if(goal||rise>.001||Math.abs(drop)>.001) {
      drop+=(goal-rise)*.094;
      rise+=drop*=.72;
      const a=rise*b.width;
      drift+=(swing-drift)*.16;
      ball.style.transform=`translate(${drift*a*.09}px,${a*.16}px) rotate(${drift*82}deg)`;
      readEye();
    } else {rise=drop=0}
    lens.classList.toggle('popped',rise>.006);
    leader(0,r,x+drift*b.width*rise*.09,y+b.width*rise*.16);
    leader(1,r,x+drift*b.width*rise*.09,y+b.width*rise*.16);
    if(selected) {
      const s=screen.getBoundingClientRect();
      beam.style.clipPath=`polygon(${x-r.x}px ${y-r.y}px,${s.left-r.x+8}px ${s.top-r.y+8}px,${s.left-r.x+8}px ${s.bottom-r.y-8}px)`;
      gaze({x:s.left+s.width*.5,y:s.top+s.height*.5});
    }
    if(t<until || goal||rise>.001||Math.abs(drop)>.001) motionId=requestAnimationFrame(draw);
  }
  function wake(duration=0){
    until=Math.max(until,performance.now()+duration);
    if(!motionId) motionId=requestAnimationFrame(draw);
  }
  addEventListener('resize',()=>wake(70));
  wake();

  /* Reuse the same decoder the preview already owns. */
  function project(t){
    if(!selected || document.hidden || reduced.matches) {projectionId=0;return}
    if(t-lastPaint>=32) {
      const v=selected.querySelector('video'), poster=selected.querySelector('img');
      const src=v && v.readyState>=2 ? v : poster;
      if(src && (src===v || src.naturalWidth)) output.drawImage(src,0,0,800,450);
      lastPaint=t;
    }
    projectionId=requestAnimationFrame(project);
  }
  function focus(clip) {
    clearTimeout(releaseTimer);
    if(hand?.moved||reduced.matches || selected===clip) return;
    poppedUntil=0;
    selected=clip;
    cinema.classList.add('on');
    if(!projectionId) projectionId=requestAnimationFrame(project);
    wake(720);
  }
  function off(){
    clearTimeout(releaseTimer);
    if(!selected)return;
    selected=null; cinema.classList.remove('on'); gaze(null); wake(700);
  }
  function leave(){clearTimeout(releaseTimer);releaseTimer=setTimeout(off,115)}
  // The shared preview controller handles mouse, keyboard and first tap.
  const clips=[...main.querySelectorAll('.clip')];
  const previews=new MutationObserver(()=>{
    const clip=clips.find(c=>c.classList.contains('is-previewing'));
    if(clip)focus(clip);else leave();
  });
  for(const clip of clips)previews.observe(clip,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)off()});
  addEventListener('blur',off);
  main.addEventListener('dragstart',e=>e.preventDefault());

  for(const reel of reels) {
    reel.addEventListener('pointerdown',e=>{
      if(e.button!==0 || !e.isPrimary || reduced.matches)return;
      hand={x:e.clientX,y:e.clientY,start:performance.now(),id:e.pointerId,reel,moved:false,lost:false};
      clickGuard=0;
    });
  }
  addEventListener('pointermove',e=>{
    if(!hand|| hand.id!==e.pointerId)return;
    const dx=e.clientX-hand.x,dy=e.clientY-hand.y,len=Math.hypot(dx,dy);
    if(!hand.moved && len<8)return;
    const {reel}=hand;
    if(!hand.moved) {
      hand.moved=true; reel.setPointerCapture(e.pointerId);
      reel.classList.add('pulling');
      off();
    }
    const distance=cinema.clientWidth*.085, age=performance.now()-hand.start;
    if(len>distance || (len>distance*.45&&len/age>.8)) hand.lost=true;
    swing=clamp(dx/distance,-1,1);
    reel.style.setProperty('--x',distance*.74*Math.tanh(dx/distance)+'px');
    reel.style.setProperty('--y',distance*.38*Math.tanh(dy/distance)+'px');
    wake();
  });
  function release(e) {
    if(!hand || (e.pointerId!==undefined && hand.id!==e.pointerId))return;
    const {reel,moved,lost}=hand;
    hand=null;
    if(!moved)return;
    clickGuard=performance.now()+420;
    if(lost)poppedUntil=performance.now()+480;
    swing=0;
    reel.classList.remove('pulling');
    reel.style.removeProperty('--x');reel.style.removeProperty('--y');
    wake(1140);
  }
  for(const event of ['pointerup','pointercancel','blur'])addEventListener(event,release);
  main.addEventListener('click',e=>{
    if(e.detail&&performance.now()<clickGuard){e.preventDefault();e.stopImmediatePropagation()}
  },true);
}
