/* Osaka 1970 — pavilion tours and fifteen campaign layouts. */
const venues=[
  ['Japan','日本館','Five petals','Five round halls stand on pillars, each 58 metres across. Seen from above they form the cherry blossom of Expo ’70.','Start with the history of Japan in Hall 1 and follow the flower clockwise. In Hall 4, look for a train driven by a linear motor.','japan','Japan Pavilion, aerial survey of 1975','japan'],
  ['Switzerland','スイス館','A tree of light','Come at dusk to see 32,036 bulbs turn the branches of a steel tree into a forest of Alpine ice.','There’s no prescribed route around the square. Stand beneath the lowest boughs to feel a current of cool air on your face.','swiss','The Tree of Light, April 1970','switzerland'],
  ['Soviet Union','ソ連館','A red sail','Follow the curve of the red steel wall to its peak, 109.5 metres above the ground.','Inside, look straight up. The space exhibition fills an 80-metre void beneath the tower. The entire hall stands free of interior columns.','soviet','The steel facade of the Soviet pavilion','ussr'],
  ['United States','アメリカ館','A rock from the Moon','Step below ground to see a lunar rock and the actual command module that carried the crew of Apollo 8 around the Moon.','Look up before you leave. Four main fans keep the entire roof of the pavilion aloft with air pressure.','buzz','Buzz Aldrin on the Moon, Apollo 11, July 1969','america'],
  ['Fuji','富士グループ館','A roof full of air','Sixteen inflated beams span the pavilion. Each one is 78 metres long and four metres in diameter.','A moving walkway carries you past giant screens and through the entire show in about twenty minutes. Look down to see the projectors at work.','fuji','The inflated roof of the Fuji Group Pavilion','fuji_group'],
  ['Hitachi','日立グループ館','Flight school','Ride a 40-metre escalator into a flying saucer, then take the controls of a flight simulator.','Each of the 16 cockpits seats eight pilots. On the lower level, see a television that uses lasers to project colour pictures.','hitachi','The Hitachi Group Pavilion, April 1970','hitachigroup'],
  ['Toshiba-IHI','東芝 IHI 館','A theatre in orbit','A forest of 1,476 steel units cradles the red globe of a cinema. The audience rises into it on a rotating platform.','Take your seat in one of eight rings. The platform lifts 500 spectators in a minute for a film projected on nine screens.','toshiba','The red globe of the Toshiba-IHI Pavilion','toshibaihi'],
  ['Kodak','コダック館','The golden tower','Bring your camera to a tower of gold-coated glass. The fair outside becomes part of the exhibition as it moves across the windows.','Take the lift to the third floor and walk down the spiral ramp. You’ll have a different view of the fair at every turn.','kodak','Kodak and Ricoh, with the Takara Beautilion to the left','kodak']
]
const asset = n => 'assets/pav/'+n+'.webp'
const img = (n,alt='',cl='')=>`<img class="${cl}" src="${asset(n)}" alt="${alt}" decoding="async" loading="lazy">`
const btn=(i,body,cl='')=>`<button type="button" class="${cl}" data-pav-open="${i}" aria-haspopup="dialog" aria-label="Visit ${venues[i][0]} Pavilion">${body}</button>`
const each=(start,fn)=>venues.slice(start,start+4).map((v,i)=>fn(v,i+start)).join('')
const rail=(start)=>`<div class="pav-rail">${each(start,([name],i)=>btn(i,`<span>0${i+1}</span> ${name} <i>↗</i>`))}</div>`
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const svg=(width,height,body,cl='')=>`<svg class="${cl}" aria-hidden="true" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`
const print=(sel,titleText,ref,page,study,markup)=>({name:titleText,ref,url:Number.isInteger(page)?'https://www.free-edge.jp/pdfs/Japanese_poster_collection.pdf#page='+page:page,study,html:`<section class="pav-poster pav-${sel}">${markup}</section>`})
const title=(en,jp)=>`<p class="pav-kicker">${en} <span lang="ja">${jp}</span></p>`
const commons = file=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file.replaceAll(' ','_'))
const stamp='The Soviet Union 1970 CPA 3860 stamp (USSR Expo 70 Pavilion).png'
const symbol='https://www.expo70-park.jp/cause/expo/tower-of-sun/'
const by='https://creativecommons.org/licenses/by/2.0/'
const sa='https://creativecommons.org/licenses/by-sa/2.0/'
const mlit='Copyright © National Land Image Information (Color Aerial Photographs), Ministry of Land, Infrastructure, Transport and Tourism'
export const sources=[
 ...venues.map(([name,jp,t,d,b,im,alt,url])=>({name:`${name} · ${jp}`,url:'https://www.expo70-park.jp/cause/expo/'+url+'/',note:'EXPO’70 Commemorative Park. Архивное описание павильона, его конструкции и экспонатов.'})),
 {name:'Tower of the Sun · 太陽の塔',url:symbol,note:'Архив EXPO’70. Три лица, маршрут через башню, модели живых организмов и размеры крыши.'},
 ...[
  ['Switzerland Pavilion.jpg','takato marui','CC BY-SA 2.0'],
  ["Sovjet Pavilion, Osaka Expo'70.jpg",'kouij OOTA','CC BY 2.0'],
  ["Fuji-Pavilion, Osaka Expo'70.jpg",'kouij OOTA','CC BY 2.0'],
  ['Hitachi Pavilion.jpg','takato marui','CC BY-SA 2.0'],
  ['Toshiba-IHI Pavilion.jpg','takato marui','CC BY-SA 2.0'],
  ["Osaka Expo'70 Kodak+Ricoh Pavilion.jpg",'takato marui','CC BY-SA 2.0'],
  ["Osaka Expo'70 Festival Plaza.jpg",'takato marui','CC BY-SA 2.0'],
  ["EXPO'70 (April 1970 by Kingei Marui).jpg",'Kingei Marui, m-louis .®','CC BY-SA 2.0'],
  ['Aldrin Apollo 11 original.jpg','Neil Armstrong, NASA','Public domain'],
  ['NASA-Apollo8-Dec24-Earthrise.jpg','William Anders, NASA','Public domain'],
  ['Nihonkan expo70.jpg',mlit,'1975 · CKK-74-8'],
  ['Omatsuri-hiroba stereo.jpg',mlit,'1975 · CKK-74-8'],
  [stamp,'Почта СССР, ЦФА №3860','1970 · PD-RU-exempt']
 ].map(([file,author,law])=>({name:file.replace(/\.(jpg|png)$/i,'')+' · '+law,url:commons(file),note:author+'. Уменьшение, перевод в WebP и кадрирование в макете.'+(law.includes('SA')?' Производные версии снимка также доступны по CC BY-SA 2.0.':'')})),
 {name:'Creative Commons Attribution 2.0',url:by,note:'Условия для снимков kouij OOTA.'},
 {name:'Creative Commons Attribution-ShareAlike 2.0',url:sa,note:'Условия для снимков из коллекции takato marui.'},
 {name:'Почтовая серия · Design Lovers',url:'',note:'Япония, Швейцария и США показаны на придуманных для сайта марках с порядковыми номерами павильонов. Третий оттиск воспроизводит реальную марку СССР. Штемпель нарисован к открытию виртуальной выставки.'},
 {name:'Башня на синем фоне · Design Lovers',url:'',note:'Современная ИИ-иллюстрация по мотивам башни Таро Окамото. Портреты трёх лиц и схема дерева нарисованы для сайта.'}
]
let slide
export function openPavilion(name) {
  const key=String(name).toLowerCase().trim()
  let i=venues.findIndex(v=>[v[0].toLowerCase(),v[5],v[7]].includes(key))
  if(i<0) i=Number.isInteger(name) ? name : ({usa:3,us:3,ussr:2,ussr70:2,'fuji group':4,'hitachi group':5,'toshiba ihi':6})[key]
  if(!venues[i]) return false
  if(!slide){
    slide=document.createElement('dialog')
    slide.className='pav-sheet'
    slide.setAttribute('aria-labelledby','pav-sheet-heading')
    document.body.append(slide)
    slide.addEventListener('click',e=>{if(e.target===slide||e.target.closest('[data-pav-close]'))slide.close()})
    window.addEventListener('hashchange',()=>slide.close())
  }
  let [n,j,t,d,b,p,alt]=venues[i]
  let next=(i+1)%8
  slide.innerHTML=`<div class="pav-sheet-grid"><figure>${img(p,alt,'pav-view-'+p).replace('loading="lazy"','loading="eager"')}<figcaption>${alt}</figcaption></figure><div><button type="button" data-pav-close aria-label="Close pavilion guide" autofocus>×</button><small>Nº 0${i+1} &nbsp; ${j}</small><h2 id="pav-sheet-heading">${n}</h2><strong>${t}</strong><p>${d}</p><p>${b}</p>${btn(next,'Next stop &nbsp; '+venues[next][0]+' &nbsp; →')}</div></div>`
  if(!slide.open) slide.showModal()
  slide.scrollTop=0
  slide.querySelector('[data-pav-close]').focus({preventScroll:true})
  return true
}
document.addEventListener('click',e=>{let el=e.target.closest('[data-pav-open]');if(el) openPavilion(+el.dataset.pavOpen)})
const postalMark = svg(370,165,`<g stroke="currentColor" fill="none" stroke-width="3">${rep(6,i=>`<path d="M129 ${27+i*18} q49 -28 92 0 t95 0 t93 0"/>`)}<circle cx="79" cy="79" r="74"/><circle cx="79" cy="79" r="68"/><path d="M13 56 H145 M14 99 H144"/></g><g fill="currentColor" text-anchor="middle" font-family="Archivo" font-weight="900"><text x="79" y="49" font-size="23">OSAKA</text><text x="79" y="89" font-size="30">15 III 70</text><text x="79" y="124" font-size="23">JAPAN</text></g>`,'pav-postmark')
const five=svg(580,640,`<g transform="translate(280 280)">${rep(5,i=>`<g transform="rotate(${i*72})"><circle r="97" cy="-175" fill="#151519" opacity=".12" transform="translate(${Math.sin(i*2*Math.PI/5)*74} ${Math.cos(i*2*Math.PI/5)*74})"/></g>`)}${rep(5,i=>`<g transform="rotate(${i*72}) translate(0 -175) rotate(${-i*72})"><circle r="98" fill="${['#d52c69','#16a5cb','#20a868','#5643a4','#e83417'][i]}"/><circle r="97" cy="52" fill="#39455b" opacity=".45"/><path d="M-97 0V52 M97 0V52" stroke="#282931" opacity=".4" stroke-width="2"/><circle r="73" fill="none" stroke="white" stroke-opacity=".6" stroke-width="2"/><text y="29" text-anchor="middle" font-family="Archivo" font-weight="800" font-size="82" fill="#fff3cc">0${(i+4)%5+1}</text></g>`)}<circle r="39" fill="#111"/>${rep(8,i=>`<path d="M0 -30 V30" stroke="#eee2c3" stroke-width="3" transform="rotate(${i*22.5})"/>`)}</g>`,'pav-five')
const star=svg(520,520,`<g fill="none" stroke="currentColor">${rep(21,i=>`<ellipse cx="260" cy="260" rx="${240-i*3}" ry="${239-i*6}" transform="rotate(${i*5} 260 260)" stroke-width="1.7"/>`)}</g>`,'pav-spin')
const world={id:'pav-world',title:'Павильоны стран',brief:'С какой страны начать экскурсию? У Японии с высоты птичьего полёта видна форма цветка, у Швейцарии к вечеру загорается дерево. Нажмите на марку или название страны, чтобы открыть путеводитель.',variants:[
 print('stamps','Альбом путешественника','Почта СССР · Осака, ЦФА №3860 · 1970',commons(stamp),
 'У марки чистый бумажный кант, контрастная рамка и резкий изгиб красной кровли. Подпись и номинал стоят рядом с самим зданием. Для каждой страны я сделал свою марку с перфорацией и номером маршрута. На третьей вклеен скан марки СССР 1970 года. Оттиск гашения с датой открытия завершает строку заголовка.',
 `${title('National pavilions','各国のパビリオン')}<h2>Where to <em>first<span>?</span></em></h2>
 <div class="pav-album">${each(0,([n,j,t,d,b,p],i)=>btn(i,`<figure>${i===2?img('stamp','Soviet postage stamp commemorating Expo ’70'):`<div>${img(p,t)}<small>0${i+1}</small><b lang="ja">${j}</b><strong>EXPO’70</strong></div>`}</figure><span>${n} ↗</span><i>${t}</i>`))}</div>${postalMark}`),
 print('stripes','Цветная адресная книга','Gan Hosoya · Persona, Matsuya · 1965',86,
 'Хосоя печатает имена участников Persona слева на цветных полосах, одно имя на один цвет. Кегль и положение края повторяются, а длина строк меняется. Здесь полоса открывает целый павильон. На дальнем конце строки стоит фотография места, где сделана остановка.',
 `${title('National pavilions','各国のパビリオン')}${each(0,([n,j,t,d,b,p],i)=>btn(i,`<small>0${i+1}</small><strong>${n}</strong><div><b lang="ja">${j}</b><p>${t}</p></div>${img(p,t)}<i>↗</i>`))}`),
 print('bloom','План цветка','Shigeo Fukuda · Expo ’70, пять дисков · 1967',47,
 'В нижнем левом плакате Фукуды над пятью серыми тенями парят цветные цилиндры. Этот рисунок удивительно близок плану Японского павильона. Лепестки здесь получили номера залов, а на круглом аэрофотоснимке можно увидеть, как тот же рисунок выглядит в натуре.',
 `<div class="pav-side">${title('Japan Pavilion','日本館')}<h2>Walk<br>through<br><em>a flower.</em></h2><p>Five exhibition halls form a cherry blossom. Begin in the east and follow the petals clockwise.</p></div>${five}${img('japan','The five halls from the air, 1975','pav-air')}${rail(0)}`),
 print('moon','С высоты лунной орбиты','William Anders · Earthrise, Apollo 8 · 1968','https://science.nasa.gov/resource/apollo-8s-iconic-earthrise/',
 'В кадре Андерса земля занимает крошечную часть неба над серой дугой лунного горизонта. Горизонт работает как цоколь всей композиции. Я продолжил чёрное поле влево под буквы, а фотографию оставил в исходной ориентации. Из четырёх павильонов главным стал американский, где выставили сам корабль Apollo 8.',
 `${img('earthrise','Earthrise photographed from Apollo 8','pav-orbit')}<div class="pav-side">${title('United States Pavilion','アメリカ館')}<h2>From<br>the Moon<br><em>to Osaka.</em></h2><p>See a lunar rock and the Apollo 8 command module. This is the view from its window.</p></div>${rail(0)}`),
 print('tree','Электрическая крона','Kazumasa Nagai · The Mind · 1966',37,
 'Нагай сжимает концентрические кольца на чёрном поле, пока плоскость не начинает напоминать воронку. Вместо нарисованной сердцевины у меня ночное фото швейцарского дерева. Золотые линии уходят за края кадра. На тёмном фоне крупно набрано число ламп на ветках.',
 `${star}${img('swiss','The Swiss Tree of Light at dusk','pav-gold')}<div class="pav-side">${title('Swiss Pavilion','スイス館')}<h2>32,036<br><em>lights.</em></h2><p>Walk beneath the branches as the Swiss turn steel and glass into a tree of Alpine ice.</p></div>${rail(0)}`)
]}
const fan=svg(700,610,`<g transform="translate(350 592)">${rep(16,i=>`<g transform="rotate(${-67.5+9*i})"><path d="M0 0 L-75 -${435+Math.sin(i*Math.PI/15)*143} l95 -20 Z" fill="${['#279d73','#f7b82e','#e63d1e','#aa2758','#391b7a','#195bc0'][i%6]}"/><path d="M0 0 L-75 -${435+Math.sin(i*Math.PI/15)*143} l16 -4Z" fill="#30111f" opacity=".22"/></g>`)}</g>`,'pav-fan')
const limit=svg(1000,515,`<g transform="translate(645 258)">${['#1f977a','#ea3622','#12499c'].map((c,i)=>`<g transform="rotate(${120*i})"><rect x="-78" y="-580" width="156" height="580" fill="${c}"/><path d="M0 -580H78V0H0Z" fill="#13071a" opacity=".24"/></g>`).join('')}</g>`,'pav-y')
const beams=svg(660,660,`<g transform="translate(330 330)">${rep(6,i=>`<g transform="rotate(${i*60})">${rep(42,j=>`<path d="M55 0 Q135 ${(j-20.5)*2.53} 355 ${(j-20.5)*8.2}" fill="none" stroke="#fac576" stroke-width=".95"/>`)}</g>`)}</g>`,'pav-beams')
const industry={id:'pav-industry',title:'Промышленные павильоны',brief:'На входе можно угадать, что ждёт внутри. В летающей тарелке учат пилотировать, в красной сфере показывают круговое кино, а на золотой башне Kodak гостей приглашают снимать.',variants:[
 print('air','Шестнадцать рёбер','Shigeo Fukuda · Expo ’70, веер · 1967',47,
 'На первом плакате Фукуды цветные пластины сходятся в точку и частично перекрывают друг друга. На странице их ровно шестнадцать, по числу полых балок павильона. Разворот веера повторяет изгиб крыши на фотографии Ооты. Воздушное устройство здания можно прочитать и в тексте, и по контуру.',
 `<div class="pav-spread">${fan}${img('fuji','The curved yellow air beams of the Fuji Group Pavilion','pav-oval')}<div class="pav-side">${title('Fuji Group Pavilion','富士グループ館')}<h2>Made<br>of <em>air.</em></h2><p>Sixteen beams filled with compressed air make a roof as tall as a ten-storey building.</p>${btn(4,'Step inside &nbsp; ↗','pav-link')}</div></div>${rail(4)}`),
 print('cinema','Подвешенная сфера','Shigeo Fukuda · Expo ’70, тройная развилка · 1967',47,
 'У второго плаката три двухцветные балки сходятся в узел под углами 120 градусов. Тёмная половина каждой ленты образует ложное ребро. Здесь цветной каркас удерживает снимок сферического кинотеатра Toshiba-IHI, а зритель мысленно поднимается по белому полю к центру.',
 `<div class="pav-spread">${limit}${img('toshiba','Toshiba-IHI’s Global Vision','pav-global')}<div class="pav-side">${title('Toshiba-IHI','東芝 IHI 館')}<h2>Cinema<br>in the<br><em>round.</em></h2><p>Take a seat. The entire audience rises into a globe suspended in a forest of steel.</p></div></div>${rail(4)}`),
 print('prints','Лаборатория Kodak','Kodak · Instamatic 25 · 1970','https://collections.museumsvictoria.com.au/items/2124680',
 'Буклет Instamatic соединяет три небольших кадра одной операции с большим рекламным снимком камеры и отпечатков. Для путеводителя я выложил на жёлтой бумаге три подписанных отпечатка и крупный вид Kodak. На каждой белой кромке есть номер, по нему можно открыть тот же объект отдельно.',
 `<div class="pav-spread">${title('Kodak Pavilion','コダック館')}<h2>Take a <em>picture.</em></h2><p>Climb the golden tower for a new view of the fair. Which building will you put in the frame?</p><div class="pav-positive">${[7,4,5,6].map(i=>btn(i,`${img(venues[i][5],venues[i][6])}<span>0${i+1} &nbsp; ${venues[i][0]}<i>↗</i></span>`)).join('')}</div></div>`),
 print('edit','Четыре журнальные полосы','Yusaku Kamekura · Information Poster Exhibition · 1988',7,
 'В листе Камэкуры ряд вертикалей соединяет фрагменты фотографий и повёрнутую печатную полосу. Одна граница листа становится началом соседнего. Здесь архивные кадры переходят из верхней половины разворота в нижнюю через колонку. У каждого снимка свой выносной факт, набранный как заголовок газетной заметки.',
 `${title('Industry around the fair','企業パビリオン')}<div class="pav-fold">${each(4,([n,j,t,d,b,p],i)=>btn(i,`${img(p,t)}<span><small>0${i+1} &nbsp; ${j}</small><strong>${n}</strong><p>${['A 20-minute ride on a walkway beneath a roof of air.','Eight trainee pilots to a cockpit. Sixteen cockpits to a saucer.','One minute to lift a crowd of 500 into a cinema.','Three towers and a spiral for photographers.'][i-4]}</p><i>↗</i></span>`))}</div>`),
 print('night','Летающая тарелка','Yusaku Kamekura · Expo ’70, золотой растр · 1967',3,
 'На официальном плакате мелкие светлые линии расходятся на тёмной бумаге лепестками. В центре стоит красная эмблема. Здесь тот же оптический эффект даёт плотный пучок тонких лучей вокруг красной тарелки Hitachi. Контур фотографии похож на иллюминатор. Широкий блок цифр внизу служит пультом выбора павильона.',
 `<div class="pav-spread">${beams}${img('hitachi','The saucer-shaped Hitachi Pavilion','pav-saucer')}<div class="pav-side">${title('Hitachi Group','日立グループ館')}<h2>Learn<br>to <em>fly.</em></h2><p>Board the red saucer at Hitachi. Your first flying lesson begins at the top of a 40-metre escalator.</p>${btn(5,'Board here &nbsp; ↗','pav-link')}</div></div>${rail(4)}`)
]}
const faces=[
 svg(300,300,`<g transform="translate(150 150)">${rep(12,i=>`<path transform="rotate(${i*30})" d="M-14 -73 C-22 -96 16 -115 -10 -148 C26 -126 1 -103 14 -73Z" fill="currentColor"/>`)}<circle r="66" fill="currentColor"/><path fill="#f7c82b" d="M-54 -7 Q-22 -17 -8 4Z M54 -7 Q22 -17 8 4Z"/><path fill="#383038" d="M0 -51V26H-10Z"/></g>`),
 svg(300,300,`<circle cx="150" cy="150" r="125" fill="#fff6d9"/><path d="M156 25A125 125 0 0 1 161 275l-8 -45 25 -11 -30 -10 33 -11 -40 -14 31 -14 -72 -36 45 -34Z" fill="#eabf92"/><path d="M155 32 Q142 130 164 122 Q187 114 196 161 L149 153 Q132 162 134 173 L112 165 Q115 146 138 142 Q147 137 123 125 L132 84Z" fill="#1a1616"/>${rep(2,i=>`<g transform="translate(${74+100*i} 122) rotate(${i===0?15:-15} 26 13)"><path d="M0 26 Q24 -22 52 26Z" fill="#b06743"/><path d="M0 26 Q30 -7 52 26 Q21 35 0 26" fill="#ffeed1"/></g>`)}<path d="M113 210L158 191L192 211L159 206Z M138 221L178 221L166 226Z" fill="#171212"/>`),
 svg(300,300,`<path d="M150 0V64M124 6Q150 66 176 6Q150 45 124 6" stroke="#121212" stroke-width="5" fill="#121212"/><circle cx="150" cy="169" r="116" fill="#efb623"/><path d="M150 53 A116 116 0 0 1 150 285L191 174Z" fill="#ffdb52"/>${rep(32,i=>`<path d="M150 169L147 55L153 55Z" fill="#ffef96" opacity=".55" transform="rotate(${i*11.25} 150 169)"/>`)}<path d="M150 57L120 155L153 285Z" fill="#fff3ab"/><path d="M150 57L181 155L153 285Z" fill="#9b611c"/><path d="M120 155L151 141L181 155L152 168Z" fill="#141212"/><circle cx="101" cy="166" r="17"/><circle cx="199" cy="166" r="17"/>`)
]
const levels=[['Above','The roof','Step out into the exhibition suspended above Festival Plaza.'],['Within','The tree','Follow the Tree of Life from single cells to human beings.'],['Below','The past','Begin underground in the exhibition on the origins of life.']]
const anatomy=svg(550,560,`<g stroke="#ffb52d" fill="none">
 ${rep(4,i=>`<ellipse cx="275" cy="428" rx="${265-i*19}" ry="${91-i*10}" opacity=".65"/>`)}
 <path d="M0 204L550 204M0 235H550" stroke-width="2"/>${rep(16,i=>`<path d="M${i*35} 204l35 31h-35l35-31z"/>`)}</g>
 <path d="M271 32 Q259 123 226 182 L65 145 Q116 206 200 238 L148 478 H402 L348 238 Q428 215 485 145 L323 182 Q297 96 279 32Z" fill="#e7d8b9"/>
 <path d="M275 105L223 218 188 477H364L327 220Z" fill="#142839" stroke="#142839" stroke-width="3"/>
 <path d="M275 489 L275 143" stroke="#fa4128" stroke-width="12"/>
 ${rep(13,i=>`<g transform="translate(275 ${454-i*23}) scale(${(i%2===0?1:-1)*(1-i*.044)} 1)"><path d="M0 8Q40 4 ${76-i} -28" fill="none" stroke="#fa4128" stroke-width="7"/><path d="M25 1Q44 -17 ${32+i} -46" stroke="#fa4128" stroke-width="3" fill="none"/><circle cx="${33+i}" cy="-46" r="${6+i%4}" fill="#48aa78"/><ellipse cx="${76-i}" cy="-28" rx="11" ry="8" fill="#ffd04d"/><path d="M43 -13L68 -16L61 0Z" fill="#fff2d8"/></g>`)}
 <circle cx="275" cy="57" r="35" fill="#f8af1c"/><path d="M275 0V25M257 2Q275 33 293 2" fill="none" stroke="#ffd04d" stroke-width="3"/><path d="M275 22L288 54L275 93Z" fill="#ffe6af"/><circle cx="260" cy="57" r="5"/><circle cx="289" cy="57" r="5"/>
 <g fill="#fff2d8" font-size="16" font-weight="700" font-family="Archivo"><text x="12" y="194">03</text><text x="12" y="303">02</text><text x="12" y="411">01</text></g>
 ${rep(3,i=>`<path d="M36 ${189+i*108}H270" stroke="#fff3d0" stroke-dasharray="4 5" stroke-width="1.5"/>`)}`,'pav-section')
const sunMark=svg(720,720,`<g transform="translate(360 360)">${rep(44,i=>`<path d="M-5 -22 L-18 -510L18 -510L5 -22Z" fill="${i%2===0?'#ec4325':'#f7b937'}" transform="rotate(${360*i/44})"/>`)}<circle r="315" fill="none" stroke="#fff5dc" stroke-width="3"/><circle r="310" fill="#ffecc9"/></g>`,'pav-rays')
const zone={id:'pav-symbol',title:'Башня Солнца',brief:'У башни несколько лиц. Обойти её можно снаружи, а подняться из подземного зала к крыше можно внутри, вдоль Дерева жизни. Пять афиш предлагают разные точки обзора.',variants:[
 print('sun','Поворот на девяносто градусов','Japanese National Railways · Discover Japan · 1970','https://www.ritsumei.ac.jp/acd/re/k-rsc/hss/book/pdf/vol02_10.pdf#page=6',
 'В газетном объявлении от 8 октября слово Discover спускается вдоль снимка, а Japan продолжает его по нижней кромке. Здесь угол образует имя башни. Рядом с этой массивной литерой оставлено место для вертикального японского названия. Синяя иллюстрация сделана специально для страницы.',
 `<div class="pav-frame">${img('sun','Poster illustration of the Tower of the Sun')}<h2><span>TOWER</span> OF THE SUN</h2></div><div class="pav-floor"><b lang="ja">太陽の塔</b>${title('Symbol Zone','テーマ館')}<p>Tarō Okamoto’s tower stands 70 metres tall. It rises through an opening in the Grand Roof at Festival Plaza.</p><p>Enter from below and follow the Tree of Life all the way up to the exhibition in the air.</p><a class="pav-link" href="#events-plaza">Festival Plaza ↗</a></div>`),
 print('faces','Три взгляда','Zenji Funabashi · Chaplin, Sogetsu Cinematic · 1968',96,
 'На портрете Чаплина художник оставил несколько черт, одного взгляда на усы и брови хватает для узнавания. В каждой из трёх масок башни оставлены две или три опорные черты. Разрез глаз, молния носа и шип на золотом диске помогают различить три времени, даже если закрыть подписи.',
 `${title('Tower of the Sun','太陽の塔')}<h2>A face <em>for every age.</em></h2><div class="pav-masks">${['The past','The present','The future'].map((n,i)=>`<div>${faces[i]}<h3>${n}</h3><p>${['Walk around to the back and find the Black Sun.','Meet the white face looking out over Festival Plaza.','Follow the tower to the top to see the Golden Face.'][i]}</p></div>`).join('')}</div><p class="pav-note">One more face waits underground, the Subterranean Sun. &nbsp; <span lang="ja">地底の太陽</span></p>`),
 print('plates','Двойной снимок','MLIT Japan · Omatsuri-hiroba, стереопара · 1975',commons('Omatsuri-hiroba stereo.jpg'),
 'На аэрофотосъёмке одной крыши с двух соседних точек немного меняется положение тени и сквозного отверстия. Снимки оставлены рядом. Рядом приведён вид той же площади с земли в апреле 1970 года. У каждой подписи есть дата и точка съёмки.',
 `<div>${title('Festival Plaza','お祭り広場')}<h2>Through<br>the roof.</h2><p>Find the shadow of the tower in the two aerial views. The 292-metre roof has an opening just for the Sun.</p></div><figure>${img('plaza2','Stereo views of Festival Plaza in 1975')}<figcaption>02 / 03 &nbsp; Aerial survey &nbsp; · &nbsp; 7 January 1975</figcaption></figure><figure>${img('plaza','View of the tower over the steel truss on Festival Plaza')}<figcaption>01 &nbsp; Ground level &nbsp; · &nbsp; 10 April 1970</figcaption></figure>`),
 print('life','Путеводитель в разрезе','Tarō Okamoto · Tower of the Sun, аксонометрия · 1970','https://kg.ikb.kit.edu/jehle/downloads/hinterwaldner_ws_18_19/07_art_n_tech_osaka_02_online.pdf#page=3',
 'В аксонометрии выставки у башни снята стенка, а подписи привязаны к трём высотам. Я открыл фасад на условной фронтальной схеме и нарисовал яркие ветви Дерева жизни. Маршрут начинается у нижней строки. Одинаковые номера на схеме и в указателе помогают проследить подъём.',
 `${anatomy}<div>${title('Tower of the Sun','太陽の塔')}<h2>Inside<br><em>the Sun.</em></h2><p>A 41-metre tree carries 292 models of living things. Start below ground and climb through time.</p>${levels.map(([n,t,d],i)=>`<div class="pav-step"><b>0${3-i}</b><strong>${t}</strong><p>${d}</p></div>`).join('')}</div>`),
 print('rays','Осака в лучах солнца','Tadanori Yokoo · Japan Advertising Artists Club Exhibition','https://peoplesgdarchive.org/item/20076/ri-xuan-mei-zhan-japan-advertising-artists-club-exhibition',
 'В афише Ёкоо симметричные синие украшения и белые цветы обрамляют название на жёлтом поле. Я перевёл эту композицию в формат горизонтального театрального занавеса. Два веера лучей собирают взгляд на центре, а крошечным деталям печатной афиши отвечает архивная лента фотографий внизу.',
 `<div class="pav-sunburst">${sunMark}${sunMark}<div>${title('Symbol Zone','シンボルゾーン')}<h2>Tower of<br><em>the Sun</em></h2><p>Look for the golden face above Festival Plaza. Enter the tower underground for the climb up to the roof.</p></div>${faces[2]}${faces[0]}</div><div class="pav-band">${img('plaza','Approach to Festival Plaza')}${img('overview','Photographic display at the fair, April 1970')}${img('kodak','Kodak and Ricoh at Expo ’70')}<a href="#films">See the <br>films ↗</a></div>`)
]}
export const blocks=[world,industry,zone]
