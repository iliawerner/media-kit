{
  const {logo,heading,card}=window.DL;
  const stage=document.querySelector('main');
  const still=matchMedia('(prefers-reduced-motion:reduce)');
  const collection=(i)=>`
    <section class="entry">
      ${heading(i)}
      <div class="examples" role="group" aria-label="${i?'Popular episodes':'Studio films'}">
        ${(i?[4,7,5,6]:[0,1,2,3]).map((id,j)=>`
          <div class="mount" style="--i:${j}">${card(id)}</div>`).join('')}
      </div>
    </section>`;
  stage.innerHTML=`<div class="brand">${logo}</div><div class="type">${collection(0)}${collection(1)}</div>`;
  stage.querySelectorAll('h2').forEach(h=>{
    const title=h.textContent;
    h.setAttribute('aria-label',title);
    h.innerHTML=Array.from(title,(c,i)=>`<span aria-hidden="true" style="--n:${i}">${c===' '?'&nbsp;':c}</span>`).join('');
  });
  stage.querySelectorAll('.mount').forEach(slot=>{
    slot.addEventListener('pointermove',e=>{
      if(e.pointerType==='touch' || still.matches)return;
      const b=slot.getBoundingClientRect();
      const x=Math.min(1,Math.max(0,(e.clientX-b.left)/b.width)),
            y=Math.min(1,Math.max(0,(e.clientY-b.top)/b.height));
      slot.style.setProperty('--yaw',18*(x-.5)+'deg');
      slot.style.setProperty('--pitch',14*(.5-y)+'deg');
      slot.style.setProperty('--light',Math.round(x*100)+'%');
    });
  });
}
