import * as home from './modules/home.js'
import * as pav from './modules/pav.js'
import * as events from './modules/events.js'
import * as visit from './modules/visit.js'
import * as films from './modules/films.js'
import {attach} from './menu.js'
const {header,footer,ph}=home
const pages={home,pav,events,visit,films}
const titles={home:'Главная',pav:'Павильоны',events:'События',visit:'Поездка',films:'Кино и фото',common:'Весь сайт'}
const blocks=[header,...Object.values(pages).flatMap(m=>m.blocks),footer]
const letters='ABCDE'
const num=n=>String(n+1).padStart(2,'0')
const byId=id=>blocks.find(b=>b.id===id)
const blockPage=b=>Object.keys(pages).find(k=>pages[k].blocks.includes(b))||'home'
const $=id=>document.getElementById(id)
const site=$('os-view'),lab=$('lab'),toggle=$('os-toggle'),overlay=$('os-overlay')
const q=new URLSearchParams(location.search)
const edition={mast:'A',arrival:'A',highlights:'B',moon:'A','pav-world':'A','pav-industry':'C','pav-symbol':'A','events-plaza':'E','events-days':'A','events-night':'A','visit-train':'B','visit-map':'A','visit-ticket':'A',reels:'C',frames:'B',imprint:'D'}
const approved=blocks.map(b=>edition[b.id]).join('')
let chosen={}, cleanup, timer, quiet=q.has('clean')||(!q.has('lab')&&!q.has('set')),page='home',current='arrival',cols=2,lastY=0
const storeKey='osaka.70.picks.v2'
const valid=c=>c&&new RegExp('^[A-E_]{'+blocks.length+'}$').test(c)
function applyCode(str){chosen={};Array.from(str).forEach((c,i)=>{if(c!=='_')chosen[blocks[i].id]=letters.indexOf(c)})}
let draft
if(q.has('lab'))try{draft=localStorage.getItem(storeKey)}catch{}
applyCode([q.get('set'),draft,approved].find(valid))
const code=()=>blocks.map(b=>letters[chosen[b.id]]||'_').join('')
function save(){
 try{localStorage.setItem(storeKey,code())}catch{}
}
function addr(target=location.hash){
 const u=new URL(location.href)
 u.searchParams.delete('lab');u.searchParams.delete('plate');u.searchParams.delete('clean')
 u.searchParams.set('set',code())
 u.hash=target
 return u
}
function say(text){$('toast').textContent=text;$('toast').classList.add('shown');clearTimeout(timer);timer=setTimeout(()=>$('toast').classList.remove('shown'),2300)}
function setUrl(){
 const u=addr()
 if(lab.hidden&&quiet)u.searchParams.set('clean','1')
 if(!lab.hidden)u.searchParams.set('lab',current)
 history.replaceState(null,'',u)
}
function showModal(body,cls='',name='Expo ’70'){
 overlay.className=cls
 overlay.setAttribute('aria-label',name)
 overlay.innerHTML=`<article><button class="os-x" aria-label="Close" autofocus>×</button>${body}</article>`
 if(!overlay.open)overlay.showModal()
 overlay.scrollTop=0
 overlay.querySelector('.os-x').focus({preventScroll:true})
}
overlay.addEventListener('click',e=>{if(e.target===overlay||e.target.closest('.os-x'))overlay.close()})
overlay.addEventListener('close',()=>{if(!overlay.open)overlay.replaceChildren()})
function sources(){
 showModal(`<div class="os-sources"><h2>Expo ’70 <i>in Osaka</i></h2><p>A website for a fair that took place before the web. This independent project by Design Lovers combines archival photography, film and newly created illustrations. The gallery contains historical photographs only.</p>
 <div lang="ru"><h3>Изображения и источники</h3>${Object.entries(pages).map(([k,p])=>`<details><summary>${titles[k]} <small>${p.sources.length}</small></summary>${p.sources.map(s=>`<p>${s.url?`<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name} ↗</a>`:`<b>${s.name}</b>`}<br>${s.note}</p>`).join('')}</details>`).join('')}</div>
 <p>Design Lovers Studio　·　<a href="/studio">Studio ↗</a></p></div>`,'os-info','Credits / Источники')
}
function playMovie(i){
 const [id,t,a,,,d]=films.film[i]
 showModal(`<div class="os-media"><iframe allow="fullscreen; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" title="${t}" src="https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1" allowfullscreen></iframe><div><h2>${t}</h2><p>${a}　·　<a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Watch on YouTube ↗</a></p><p>${d}</p><button data-reel="${(i+1)%films.film.length}">Next film →</button></div></div>`,'os-screen',t)
}
function openFrame(i){
 const f=films.frames, [pic,name,by]=f[i]
 showModal(`<div class="os-media" data-current="${i}">${ph(pic,name)}<div><h2>${name}</h2><p>${by}　 · 　${num(i)} / ${f.length}</p><button data-frame="${(i+f.length-1)%f.length}" aria-label="Previous photo">←</button><button data-frame="${(i+1)%f.length}" aria-label="Next photo">→</button></div></div>`,'os-screen',name)
}
function piece(b,i=chosen[b.id]??0){return `<div data-piece="${b.id}" data-variant="${letters[i]}">${b.variants[i].html}</div>`}
const anchors={'Tower of the Sun':'pav-symbol','Festival Plaza':'events-plaza','Expo grounds':'visit-map'}
function guide(id){
 if(anchors[id])return go(anchors[id])
 pav.openPavilion(id)
}
function render(id='home',keepY=false){
 const b=byId(id)
 if(id==='top')id=page
 page=Object.hasOwn(pages,id)?id:b?blockPage(b):'home'
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 cleanup?.()
 site.innerHTML=piece(header)+'<main>'+pages[page].blocks.map(b=>piece(b)).join('')+'</main>'+piece(footer)
 cleanup=attach(site,guide)
 if(keepY)return
 const destination=site.querySelector(`[data-piece="${b?.id}"]`)
 window.scrollTo(0,destination?destination.getBoundingClientRect().top+scrollY:0)
 if(b&&destination)current=b.id
}
function go(id){
 if(id==='top')id=page
 const u=new URL(location.href)
 u.hash=id
 if(u.href!==location.href)history.pushState(null,'',u)
 render(id)
}
function hideUI(b){
 quiet=b
 toggle.hidden=quiet||!lab.hidden
 document.body.classList.toggle('quiet',quiet)
}
const groupList=[['common',[header]],...Object.entries(pages).map(([id,m])=>[id,m.blocks]),['common',[footer]]]
function list(){
 return groupList.map(([k,group])=>`<section><h3>${titles[k]}</h3>${group.map(b=>`<button data-bid="${b.id}" class="${b.id===current?'active':''}"><span>${num(blocks.indexOf(b))}</span>${b.title}<b>${letters[chosen[b.id]]||'·'}</b></button>`).join('')}</section>`).join('')
}
const opt=()=>'<option value="all">Все 80 вариантов</option>'+groupList.map(([k,g])=>`<optgroup label="${titles[k]}">${g.map(b=>`<option value="${b.id}" ${b.id===current?'selected':''}>${num(blocks.indexOf(b))}　${b.title} ${letters[chosen[b.id]]||''}</option>`).join('')}</optgroup>`).join('')
function overview(){
 const resume=lab.hidden?null:current
 current='all'
 if(lab.hidden){lastY=scrollY;site.hidden=true;lab.hidden=false;toggle.hidden=true;document.body.classList.add('in-lab')}
 lab.innerHTML=`<div class="lb-top"><strong>${home.logo} Osaka ’70</strong><button data-ops="summary" class="lb-count">Мой выбор　${code().replaceAll('_','').length}/${blocks.length}</button>
 <button data-ops="copy">Скопировать ссылку</button><button data-ops="exit">Смотреть сайт ↗</button></div>
 <main class="lb-atlas"><div class="lb-caption"><h1>Все 80 вариантов</h1><p>Пять версий каждого блока. Нажми на картинку, чтобы сравнить их крупно и открыть разборы. Здесь можно сразу отметить вариант буквой под ним. Выбор хранится в этом браузере.</p></div>
 <div class="lb-index">${groupList.map(([k,g])=>`<a href="#grid-${g[0].id}" data-jump="${g[0].id}">${k==='common'?g[0].title:titles[k]}</a>`).join('')}<button data-sources>Фото и источники ↗</button></div>
 ${blocks.map((b,j)=>`<section id="grid-${b.id}"><button class="lb-title" data-bid="${b.id}"><span>${num(j)}</span>${b.title}　↗</button><div class="lb-reel">${b.variants.map((item,i)=>`<div class="lb-mini ${chosen[b.id]===i?'is-on':''}"><button class="lb-examine" aria-label="Открыть ${item.name}" data-examine="${b.id}" data-var="${i}"><img src="assets/proofs/${b.id}-${i}.webp" alt="${item.name}"></button><button data-quick="${b.id}" data-var="${i}" aria-pressed="${chosen[b.id]===i}"><b>${letters[i]}</b><span>${item.name}</span></button></div>`).join('')}</div></section>`).join('')}
 <div class="lb-bottom"><button data-ops="summary">Мой выбор</button><button data-ops="exit">Смотреть сайт ↗</button></div></main>`
 setUrl()
 if(resume&&$('grid-'+resume))$('grid-'+resume).scrollIntoView()
 else scrollTo(0,0)
}
function chooseQuick(b,i){
 if(chosen[b]===i)delete chosen[b];else chosen[b]=i
 lab.querySelectorAll(`[data-quick="${b}"]`).forEach(btn=>{
 const on=chosen[b]===+btn.dataset.var
 btn.setAttribute('aria-pressed',on);btn.parentElement.classList.toggle('is-on',on)
 })
 lab.querySelector('.lb-count').textContent='Мой выбор　'+code().replaceAll('_','').length+'/'+blocks.length
 save();setUrl()
}

function openLab(id=current){
 if(id==='all')return overview()

 if(!byId(id))id='arrival'
 current=id
 if(lab.hidden){
  lastY=scrollY
  site.hidden=true;lab.hidden=false;toggle.hidden=true;document.body.classList.add('in-lab')
 }
 const b=byId(id),n=blocks.indexOf(b)
 const link=(d)=>blocks[(n+d+blocks.length)%blocks.length].id
 lab.innerHTML=`<div class="lb-top"><strong><i class="os-mark"></i> Osaka ’70</strong>
 <button data-ops="summary" class="lb-count">Мой выбор　${code().replaceAll('_','').length}/${blocks.length}</button>
 <button data-ops="copy">Скопировать ссылку</button><button data-ops="exit">Смотреть сайт ↗</button></div>
 <div class="lb-mobile"><select aria-label="Разделы">${opt()}</select></div><div class="lb-side"><button class="lb-showall" data-bid="all">▦　Все 80 вариантов</button>${list()}<button data-sources>Фото и источники ↗</button></div>
 <main class="lb-board"><div class="lb-path"><span>${num(n)} / ${blocks.length}　 ·　 ${b===header||b===footer?'Весь сайт':titles[blockPage(b)]}</span><button data-ops="cols">${cols===2?'Крупнее':'По два'}</button><button data-bid="${link(-1)}" aria-label="Предыдущий блок">←</button><button data-bid="${link(1)}" aria-label="Следующий блок">→</button></div>
 <h1>${b.title}</h1><p>${b.brief}</p>
 <div class="lb-grid cols-${cols} ${b===header||b===footer?'flat':''}">${b.variants.map((el,i)=>`<article class="lb-item" data-item="${i}"><button class="lb-enlarge" data-big="${i}" aria-label="Увеличить ${letters[i]}"><img alt="${el.name}" src="assets/proofs/${id}-${i}.webp"><b>⤢</b></button>
 <div class="lb-meta"><h2><em>${letters[i]}</em>${el.name}</h2><button data-pick="${i}"></button></div>
 <details><summary>Референс и разбор</summary><p><a rel="noopener noreferrer" target="_blank" href="${el.url}">${el.ref} ↗</a></p><p>${el.study}</p></details></article>`).join('')}</div>
 <div class="lb-bottom"><button data-ops="summary">Мой выбор</button><button data-bid="${link(1)}">Дальше　·　${byId(link(1)).title} →</button></div>
 </main>`
 lab.querySelector('select').onchange=e=>openLab(e.target.value)
 mark()
 scrollTo(0,0)
 const panel=lab.querySelector('.lb-side'), here=panel.querySelector('.active');if(here.offsetTop>panel.clientHeight-70)panel.scrollTop=here.offsetTop-panel.clientHeight/2
 setUrl()
}
function mark(){
 lab.querySelectorAll('[data-pick]').forEach(el=>{
 const active=Number(el.dataset.pick)===chosen[current]
 el.setAttribute('aria-pressed',active)
 el.textContent=active?'✓ Выбрано':'Выбрать'
 el.closest('.lb-item').classList.toggle('selected',active)
 })
 lab.querySelector('.lb-side .active b').textContent=letters[chosen[current]]||'·'
 lab.querySelector('.lb-count').textContent='Мой выбор　'+code().replaceAll('_','').length+'/'+blocks.length
 lab.querySelector('select').innerHTML=opt()
}
function pick(i,toggle=true){
 if(chosen[current]===i&&toggle)delete chosen[current]
 else chosen[current]=i
 mark();save();setUrl()
}
function viewLabBlock(i){
 const b=byId(current),item=b.variants[i]
 showModal(`<div class="lb-detail"><div class="lb-preview" lang="en" inert>${piece(b,i)}</div><div><strong>${letters[i]}　${item.name}</strong>
 <button data-big="${(i+4)%5}" aria-label="Предыдущий вариант">←</button><button data-big="${(i+1)%5}" aria-label="Следующий вариант">→</button><button data-take="${i}">${chosen[current]===i?'✓ Выбрано':'Выбрать'}</button></div><p><a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.ref} ↗</a></p><p>${item.study}</p></div>`,'lb-focus',item.name)
}
function exitLab(){
 if(current==='all')current='arrival'
 const b=byId(current)
 lab.hidden=true;lab.replaceChildren();site.hidden=false;document.body.classList.remove('in-lab');hideUI(quiet)
 const target=(b===header||b===footer)?page:(pages[blockPage(b)].blocks[0]===b?blockPage(b):b.id)
 const u=addr('#'+target)
 if(quiet)u.searchParams.set('clean','1')
 history.replaceState(null,'',u)
 render(target)
 if(b===footer)scrollTo(0,document.body.scrollHeight)
}
function summary(){
 showModal(`<div class="os-sources" lang="ru"><h2>Мой выбор</h2><p>На сайте для блоков без отметки показывается вариант A. Твой набор хранится в этом браузере. Ссылка передаёт все выбранные буквы, включая незавершённую подборку.</p><div class="lb-list">${blocks.map((b,i)=>`<button data-bid="${b.id}"><small>${num(i)}</small>${b.title} <b>${letters[chosen[b.id]]||'—'}</b></button>`).join('')}</div><div class="lb-bottom"><code>${code()}</code><button data-ops="copy">Скопировать ссылку</button></div></div>`,'os-info','Мой выбор')
}
async function copy(){
 const u=addr('#home')
 try {await navigator.clipboard.writeText(u.href);say('Ссылка на подборку скопирована');overlay.close()}
 catch{showModal(`<div class="os-sources"><p>Ссылка на подборку</p><input aria-label="Ссылка" readonly value="${u.href}"></div>`,'os-info');overlay.querySelector('input').select()}
}
function nearest(){
 const parts=[...site.querySelectorAll('[data-piece]')]
 return (parts.find(el=>{const r=el.getBoundingClientRect();return r.top<innerHeight*.4&&r.bottom>innerHeight*.4})||parts[1]).dataset.piece
}
toggle.onclick=()=>openLab(nearest())
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a')
 if(!el)return
 const d=el.dataset
 if('sources'in d)return sources()
 if('reel'in d)return playMovie(+d.reel)
 if('frame'in d)return openFrame(+d.frame)
 if('quick'in d)return chooseQuick(d.quick,+d.var)
 if('jump'in d){e.preventDefault();return $('grid-'+d.jump).scrollIntoView()}
 if('examine'in d){openLab(d.examine);return viewLabBlock(+d.var)}
 if('bid'in d){overlay.close();return openLab(d.bid)}
 if('pick'in d)return pick(+d.pick)
 if('take'in d){pick(+d.take,false);return overlay.close()}
 if('big'in d)return viewLabBlock(+d.big)
 if(d.ops){if(d.ops==='exit')exitLab();if(d.ops==='summary')summary();if(d.ops==='copy')copy();if(d.ops==='cols'){cols=3-cols;openLab()}return}
 if(el.matches('a[href^="#"]')&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){
 e.preventDefault()
 if(d.house)return pav.openPavilion(d.house)
 go(el.getAttribute('href').slice(1))
 }
})
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.target.matches('select,input,textarea'))return
 if(overlay.open){
 const fid=overlay.querySelector('[data-current]'),dir=({'ArrowRight':1,'ArrowLeft':-1})[e.key]
 if(fid&&dir)openFrame((+fid.dataset.current+dir+films.frames.length)%films.frames.length)
 if(dir&&overlay.querySelector('[data-take]'))viewLabBlock((+overlay.querySelector('[data-take]').dataset.take+dir+5)%5)
 return
 }
 if(document.querySelector('dialog[open]'))return
 if(!lab.hidden){
 if(e.key==='Escape')exitLab()
 if(current!=='all'&&/^Key[A-E]$/.test(e.code))pick(letters.indexOf(e.code[3]))
 return
 }
 if(e.code==='KeyV')openLab(nearest())
 if(e.code==='KeyH'){hideUI(!quiet);setUrl()}
})
window.addEventListener('popstate',()=>{
 if(!lab.hidden){lab.hidden=true;site.hidden=false;document.body.classList.remove('in-lab');hideUI(quiet)}
 render(location.hash.slice(1))
})
const plate=q.get('plate')?.split('.')
if(plate&&byId(plate[0])&&/^[0-4]$/.test(plate[1])){
 site.innerHTML=piece(byId(plate[0]),+plate[1]);toggle.hidden=true;document.body.classList.add('plate')
}else{
 hideUI(quiet)
 render(location.hash.slice(1))
 if(q.has('lab'))openLab(q.get('lab'))
}
