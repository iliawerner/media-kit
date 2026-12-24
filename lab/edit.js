{
  const {heading,logo,card,films}=window.DL;
  const main=document.querySelector('main');
  const groups=[[0,1,2,3],[4,7,5,6]];
  const clipNames=['Busicom','FM-1','Winamp','Faces of Japan','Clean Design','Obsolete Tech','Liquid Glass','Twenty Pixels'];
  const lengths=[20,30,42,21,32,25,30,26];
  const track=n=>`
  <section class="track">
    ${heading(n)}
    <div class="timeline" role="group" aria-label="${n?'Popular episodes':'Studio films'}">
      ${groups[n].map(i=>`<div class="cut" style="--duration:${lengths[i]}">
        ${card(i).replace('</a>',`<span class="label" aria-hidden="true"><b>${clipNames[i]}</b><em>${films[i].stat.split(' ·')[0]}</em></span></a>`)}
      </div>`).join('')}
    </div>
  </section>`;
  main.innerHTML=`<div class="bench">
    <div class="viewfinder">${logo}<canvas class="output" width="960" height="540" aria-hidden="true"></canvas></div>
    <div class="sequence">
      <div class="clock" aria-hidden="true"><output>00:00:00:00</output>
        <div class="ruler">${Array.from({length:11},(_,i)=>`<span style="left:${i*10}%">00:${String(i*2).padStart(2,'0')}</span>`).join('')}</div>
      </div>
      ${track(0)}${track(1)}
      <div class="playhead"></div>
    </div>
  </div>`;
  const seq=main.querySelector('.sequence'), screen=main.querySelector('.output');
  const ctx=screen.getContext('2d',{alpha:false});
  const counter=main.querySelector('output');
  const ruler=main.querySelector('.ruler'), pin=main.querySelector('.playhead');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const clamp=x=>Math.min(1,Math.max(0,x));
  const pad=n=>String(n).padStart(2,'0');
  let current=null,painting=0,lastTime,seekAt=0,rest;
  function move(pos) {
    const frame=Math.floor(pos*500);
    counter.textContent='00:00:'+pad(Math.floor(frame/25))+':'+pad(frame%25);
    pin.style.left=ruler.offsetLeft+pos*ruler.offsetWidth+'px';
    pin.style.setProperty('--on',pos);
  }
  function draw(frame){
    if(!current)return;
    if(frame>lastTime+32||!lastTime){
      const video=current.querySelector('video');
      const img=current.querySelector('img');
      const media=video.readyState>=2 && current.classList.contains('playing')?video:img;
      if(media===video||img.naturalWidth){
        ctx.drawImage(media,0,0,960,540);
        if(!reduced.matches)main.classList.add('monitoring');
      }
      lastTime=frame;
    }
    if(!reduced.matches)painting=requestAnimationFrame(draw);
  }
  function switchMonitor(){
    const link=main.querySelector('.is-previewing');
    if(current===link)return;
    clearTimeout(rest);cancelAnimationFrame(painting);current=link;
    if(link){
      const b=link.parentElement.getBoundingClientRect(), row=link.parentElement.parentElement.getBoundingClientRect();
      if(!seq.matches(':hover')||matchMedia('(pointer:coarse)').matches)move((b.x-row.x+b.width/2)/row.width);
      lastTime=0;
      draw(performance.now());
    }else rest=setTimeout(()=>main.classList.remove('monitoring'),130);
  }
  // The cursor skims within each local preview. Pausing the pointer lets playback continue.
  seq.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'||e.buttons)return;
    const r=ruler.getBoundingClientRect();
    if(e.clientX<r.x)return;
    move(clamp((e.clientX-r.x)/r.width));
    const a=e.target.closest('.clip');
    if(!a||!a.classList.contains('playing')||reduced.matches)return;
    const video=a.querySelector('video'), box=a.parentElement.getBoundingClientRect();
    if(video.seeking||!video.duration||performance.now()-seekAt<72)return;
    seekAt=performance.now();
    const seek=clamp((e.clientX-box.left)/box.width)*(video.duration-.09);
    if(Math.abs(video.currentTime-seek)>.16)video.currentTime=seek;
  });
  new MutationObserver(switchMonitor).observe(seq,{attributes:true,subtree:true,attributeFilter:['class']});
  const reset=()=>move(.37);
  window.addEventListener('resize',reset);
  reset();
}
