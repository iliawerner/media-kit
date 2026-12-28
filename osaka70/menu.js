// Expo ’70 - working menu and reproducible mouse trajectories, based on our first study
export function attach(header,open){
const ctl=new AbortController()
const on=(target,act,cb,options={})=>target.addEventListener(act,cb,{...options,signal:ctl.signal})
const el=id=>document.getElementById(id)
const root=header.querySelector('.os-dir')
root.id='directory'
root.firstElementChild.id='pavbutton'
root.insertAdjacentHTML('beforeend','<div id="map" hidden><div class="menu" id="mainlist" aria-label="Pavilion groups"></div><div class="menu" id="submenu" aria-label="Destinations" hidden></div><a href="#pav" class="os-all">All pavilions <span>↗</span></a></div>')
const groups=[
 ['By country',['Japan','Switzerland','Soviet Union','United States']],
 ['Industry',['Fuji','Hitachi','Toshiba-IHI','Kodak']],
 ['Symbol Zone',['Tower of the Sun','Festival Plaza','Expo grounds']]
].map(([t,list])=>[t,list.map(id=>[id,id])])
let playing=false, frame;
const dir=el('directory'), trigger=el('pavbutton'), map=el('map'), col=el('mainlist'), sub=el('submenu'), guide=el('guide'), story=el('os-overlay');
const glyph='<svg aria-hidden="true" viewBox="0 0 14 9"><path d="m1 1 6 6 6-6" stroke="currentColor" stroke-width="2" fill="none"/></svg>';
col.innerHTML=groups.map(([name],i)=>'<button data-group="'+i+'" aria-expanded="false" aria-controls="submenu">'+name+glyph+'</button>').join('');
let active=-1, last=null, anchor=null, edge=null, pending=-1, hold, closeTimer, pinned=false;
let safe=true, drawing=false, frozen=false;
function draw(){
  if(!drawing||!safe||!anchor||!edge||map.hidden){guide.setAttribute('hidden','');return}
  const x=anchor.x,y=anchor.y, bx=edge.left, ty=edge.top, by=edge.bottom;
  el('shape').setAttribute('d','M '+(x-3)+' '+(y+1)+' Q '+((x+bx)/2)+' '+((y+ty)/2-1)+' '+bx+' '+ty+' L '+(bx+1)+' '+by+' Q '+((x+bx)/2)+' '+((y+by)/2+1)+' '+(x-3)+' '+(y-1)+' L '+(x+5)+' '+(y-2));
  guide.removeAttribute('hidden');
}
function release(){clearTimeout(hold);pending=-1}
function select(i,point){
  release();active=i;anchor=point;last=point;frozen=false;
  [...col.children].forEach((button,k)=>{button.classList.toggle('selected',k===i);button.setAttribute('aria-expanded',String(i===k))});
  sub.hidden=i<0;edge=null;
  if(i>=0){
    sub.innerHTML=groups[i][1].map(([name,id])=>'<button data-entry="'+id+'">'+name+'</button>').join('');
    const top=col.children[i].getBoundingClientRect().top-map.getBoundingClientRect().top-(col.children[0].getBoundingClientRect().top-col.getBoundingClientRect().top);
    sub.style.top=top+'px';
    const overflow=sub.getBoundingClientRect().bottom-innerHeight+8;
    if(overflow>0) sub.style.top=Math.max(col.offsetTop,top-overflow)+'px';
    edge=sub.getBoundingClientRect()
  }
  draw();
}
function openMenu(){
  clearTimeout(closeTimer);
  if(!map.hidden)return;
  map.hidden=false;
  map.style.left='0px'
  const {left,width}=map.getBoundingClientRect()
  map.style.left=Math.min(0,innerWidth-left-width*2.11-8)+'px'
  trigger.setAttribute('aria-expanded','true');select(-1,null)
}
function closeMenu(){
  clearTimeout(closeTimer);pinned=false;map.hidden=true;trigger.setAttribute('aria-expanded','false');select(-1,null)
}
function pos(e){return {x:e.clientX,y:e.clientY}}
function inside(p){
  if(!anchor||!edge||p.x<=anchor.x||p.x>edge.left+1)return false;
  const fraction=(p.x-anchor.x)/Math.max(1,edge.left-anchor.x);
  return p.y>=anchor.y+(edge.top-anchor.y)*fraction-2 && p.y<=anchor.y+(edge.bottom-anchor.y)*fraction+2
}
trigger.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')openMenu()});
trigger.addEventListener('click',e=>{
  if(pinned&&!map.hidden){closeMenu();return}
  openMenu();pinned=true;
  if(e.detail===0){select(0,null);col.children[0].focus()}
});
dir.addEventListener('pointerenter',()=>clearTimeout(closeTimer));
dir.addEventListener('pointerleave',e=>{if(!playing&&e.pointerType==='mouse')closeTimer=setTimeout(closeMenu,110)});
on(document,'pointerdown',e=>{if(!dir.contains(e.target))closeMenu()});
on(document,'focusin',e=>{if(!dir.contains(e.target)&&!map.hidden)closeMenu()});
col.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  select(+b.dataset.group,e.detail?pos(e):null);
  if(!e.detail)sub.children[0].focus()
});
col.addEventListener('pointermove',e=>{
  const b=e.target.closest('button');if(!b||e.pointerType!=='mouse'||(playing&&e.isTrusted))return;
  const i=+b.dataset.group, p=pos(e);
  if(active<0){select(i,p);return}
  if(i===active){
    release();
    if(!anchor||!last||p.x<last.x-2||p.x<anchor.x||!inside(p)||Math.abs(p.y-last.y)<.1&&!frozen){anchor=p;frozen=false}
    else if(p.x>last.x && Math.abs(p.y-last.y)>.1)frozen=true;
    last=p;draw();return
  }
  if(safe&&inside(p)&&last&&p.x>=last.x-1){
    pending=i;last=p;clearTimeout(hold);
    hold=setTimeout(()=>{if(pending===i)select(i,p)},320);
    return
  }
  select(i,p)
});
sub.addEventListener('pointerenter',()=>{release();last=null});
dir.addEventListener('keydown',e=>{
 if(e.key==='Escape'){closeMenu();trigger.focus();e.preventDefault();return}
 if(!['ArrowDown','ArrowUp','ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
 e.preventDefault();openMenu();pinned=true;
 const right=sub.contains(e.target),list=right?sub:col;
 if(e.key==='ArrowRight'){if(active<0)select(0,null);sub.children[0].focus();return}
 if(e.key==='ArrowLeft'){if(right)col.children[active].focus();else{closeMenu();trigger.focus()}return}
 let idx=[...list.children].indexOf(e.target),n=list.children.length;
 if(e.key==='Home')idx=0;else if(e.key==='End')idx=n-1;
 else if(e.key==='ArrowDown')idx=(idx+1)%n;else idx=idx<0?n-1:(idx-1+n)%n;
 if(!right)select(idx,null);
 list.children[idx].focus()
});
on(window,'resize',closeMenu);
on(window,'scroll',()=>{if(!playing&&!map.hidden)closeMenu()},{passive:true});

on(sub,'click',e=>{const n=e.target.closest('[data-entry]');if(n){closeMenu();open(n.dataset.entry)}})
on(document,'keydown',e=>{
 if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.repeat||document.querySelector('dialog[open]')||document.body.matches('.in-lab'))return;
 if(e.key==='Escape')closeMenu();
 if(e.code==='KeyG'){drawing=!drawing;if(drawing)safe=true;draw()}
 if(e.code==='KeyM'){safe=!safe;if(!safe&&pending>=0)select(pending,last);draw()}
 if(e.code==='KeyR'){safe=true;drawing=false;closeMenu()}
});

// Filming shortcuts. Both takes go through the same live hit testing as the mouse.
const pointer=el('arrowCursor');
function endTake(){
  if(!playing)return;
  playing=false;cancelAnimationFrame(frame);
  pointer.setAttribute('hidden','');document.body.classList.remove('take');
  closeMenu();safe=true;drawing=false
}
function runTake(n){
  endTake();if(story.open)story.close();
  playing=true;document.body.classList.add('take');
  window.scrollTo({top:0,behavior:'instant'});
  closeMenu();safe=n!==1;drawing=n===3;
  openMenu();
  const row=col.children[0].getBoundingClientRect();
  const p={x:row.left+row.width*.439,y:row.top+row.height*.54};
  select(0,p);
  const goal=sub.lastElementChild.getBoundingClientRect();
  const q={x:goal.left+goal.width*.28,y:goal.top+goal.height*.5};
  pointer.removeAttribute('hidden');
  const start=performance.now();
  function play(t){
    const u=Math.max(0,Math.min(1,(t-start-900)/(n===3?1450:750)));
    const f=(1-Math.cos(Math.PI*u))/2;
    const x=p.x+(q.x-p.x)*f,y=p.y+(q.y-p.y)*f;
    pointer.style.transform='translate3d('+x+'px,'+y+'px,0)';
    const hover=document.elementFromPoint(x,y);
    if(hover&&col.contains(hover)){
      hover.dispatchEvent(new PointerEvent('pointermove',{bubbles:true,pointerType:'mouse',clientX:x,clientY:y}));
    }
    if(hover&&sub.contains(hover)){
      release();
      for(const b of sub.children)b.classList.toggle('aimed',b===hover.closest('button'))
    }
    if(u<1)frame=requestAnimationFrame(play)
  }
  play(start)
}
on(document,'keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||e.repeat||document.querySelector('dialog[open]')||document.body.matches('.in-lab'))return;
  if(['1','2','3'].includes(e.key)){e.preventDefault();runTake(Number(e.key))}
  else if(playing)endTake();
},{capture:true});
on(document,'pointerdown',endTake,{capture:true});
on(window,'resize',endTake);

return ()=>{endTake();closeMenu();ctl.abort()}
}