/* Osaka ‘70 / visitor booklet. Art generated as inline vector plates for sharp printing. */
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const img=(n,desc,cls='')=>`<img class="${cls}" src="assets/visit/${n}.webp" alt="${desc}">`
const shink=img('bullet','Illustration of the Tōkaidō Shinkansen at the foot of Mount Fuji')
const rail=img('yr','Shinkansen at Yūrakuchō, Tokyo, 5 May 1967. Roger Wollstadt')
const atlas=img('atlas','Artist’s view of Festival Plaza, the Japanese Garden and Expoland')
const monorail=img('mr','Expo monorail and the United Nations Pavilion, April 1970. Kingei Marui')
const jump=(id,txt)=>`<a class="vst-go" href="#${id}">${txt}<span aria-hidden="true">↗</span></a>`
const key='Bankokuhaku-chūōguchi'
const trip=`From Tokyo, ride the Tōkaidō Shinkansen to Shin-Osaka. Take a northbound Midōsuji train marked <b>万国博中央口</b> to the Expo Central Gate.`
const linkMap=jump('visit-map','On the grounds')
const bloom=(x=0,y=0,s=1,c='currentColor')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}">${times(5,i=>`<path transform="rotate(${i*72})" d="M-3 -49 A18.2 18 0 1 0 3 -49 A5.5 5.5 0 1 1 -3 -49"/>`)}<circle r="6.72"/></g>`
const mark=`<svg viewBox="-50 -50 100 100" aria-hidden="true">${bloom()}</svg>`
const speed=(reverse=false)=>`<svg aria-hidden="true" viewBox="0 0 1050 156" ${reverse?'style="transform:scaleX(-1)"':''}>
<path d="M0 12H818Q846 12 865 32L885 50Q954 52 984 74Q1009 95 973 116H0Z" fill="#fbf2d9" stroke="#132647" stroke-width="3"/>
<path d="M0 127H911L995 106L1006 124L942 143L0 142" fill="#132647"/>
<path d="M0 104H992L981 126H0Z" fill="#10549e"/>
<path d="M0 42H871Q917 42 915 69Q914 79 897 79H0Z" fill="#10549e"/>
<path d="M794 20H851Q867 28 887 51L850 43L825 28H790Z" fill="#121e36"/>
${times(17,i=>`<rect x="${i*43-14}" y="46" width="35" height="27" rx="6" fill="#142944" stroke="#f8ebd1" stroke-width="2"/>`)}
<path fill="#132647" d="M959 57Q987 82 951 109Q1018 101 990 75Q979 63 959 57"/>
<ellipse cx="937" cy="72" rx="10" ry="8" fill="#ffda2b" stroke="#132647" stroke-width="4"/>
<g stroke="#132647" stroke-width="2" fill="none"><path d="M715 13V126M710 13V126M782 119V32H748V119ZM833 32V118H803V32Z"/><rect x="752" y="43" width="25" height="34" rx="4" fill="#132647"/></g>
<path d="M0 147H1080" stroke="#132647" stroke-width="6"/></svg>`
const guide=`<div class="vst-line">${[['Tokyo','東京'],['Shin-Osaka','新大阪'],['Expo Central Gate','万国博中央口']].map(([en,ja])=>`<div><strong>${en}</strong><small>${ja}</small></div>`).join('')}</div>`
const trains=[
 {name:'Навстречу поезду',ref:'夢の超特急、ふたたび。 / Синкансэн серии 0',url:'https://kishapoppo.blog85.fc2.com/blog-entry-137.html',study:'У плаката о возвращении «суперэкспресса мечты» основное внимание приходится на короткий нос поезда. Дальнюю часть состава перспектива сжимает в синюю полоску. Для первого экрана я поставил зрителя у самой насыпи, оставил свободное небо слева под три строки и опустил практическую информацию ниже снимка. У подножия Фудзи нарисована новая сцена.',html:`<section class="vst vst-t1"><div>${shink}<h2>Ride<br>the<br>bullet.</h2><b lang="ja">新幹線で万博へ。</b></div><footer><strong>Tokyo → Osaka</strong><p>${trip}</p>${linkMap}</footer></section>`},
 {name:'Над путями Юракутё',ref:'新幹線 / журнальная реклама сверхэкспресса · 1963',url:'https://blog-imgs-50.fc2.com/f/u/z/fuzzyphoto/2012072713441906e.jpg',study:'Снимок идёт почти до обреза, а полоса наборного текста внизу очень узкая. Голубая краска объединяет небо и сталь вагонов. На фотографии Роджера Воллштадта острые диагонали проводов и рельсов уже задают направление. Над ними я оставил крупную полосу заголовка, под путями поставил знак и текст о пересадке.',html:`<section class="vst vst-t2"><header><h2>By Shinkansen</h2><b>東海道新幹線<br>Tokyo&nbsp; / &nbsp;Osaka</b></header>${rail}<footer>${mark}<strong>Change at<br>Shin-Osaka.</strong><p>${trip}</p>${linkMap}</footer></section>`},
 {name:'Обёртка для бэнто',ref:'Plenus / обёртка станционного обеда с экспрессом Kodama',url:'https://www.plenus.co.jp/kome-academy/en/bento_library/column/column02.html',study:'На обёртке для экбэн можно прочитать маршрут за обедом. Его тонкая линия проходит за поездом, большие станции отмечены кружками, в оформлении есть золотистые колосья. Я сохранил цвет упаковочной бумаги и собрал вдоль верхнего сгиба собственный профиль поезда. На нижнем сгибе цвет пути меняется в Син-Осаке, где нужно пересесть.',html:`<section class="vst vst-t3"><header>${mark}<b>日本万国博覧会<br>Railway guide</b><span>昭和45年</span></header><div class="vst-sun"><span>万博</span></div><h2>Tokyo <i>to</i> Expo</h2><div class="vst-express">${speed()}</div>${guide}<footer><p>${trip}</p>${linkMap}</footer></section>`},
 {name:'Экспресс на взлёте',ref:'Сигэру Комацудзаки / 走れ！夢の超特急',url:'https://cdn-ak.f.st-hatena.com/images/fotolife/n/nekosippona/20240325/20240325143131.jpg',study:'У Комацудзаки нос поезда спускается к левому краю, а хвост почти исчезает вдали. В верхней части листа его ход подхватывает самолёт. Здесь вместо самолёта в ту же диагональ включены четыре цветные полосы. Они проходят под фотографией, оставляя на виду переднюю часть состава и тонкую линию гор.',html:`<section class="vst vst-t4"><article><h2>Next stop,<br>Osaka!</h2><p>${trip}</p>${linkMap}</article><div><b>東京発</b>${shink}</div><i>東海道新幹線</i></section>`},
 {name:'Путеводитель с картой',ref:'Japan tourist map / New Tokaido Line · 1970',url:'https://www.antiquemapsandprints.com/products/japan-tourist-map-for-expo-1970-osaka-new-tokaido-shinkansen-line-1970-p-6-014687',study:'На туристической карте дальняя поездка по Японии сжата в один лист. Взгляд ищет толстую железнодорожную линию среди топонимов. В версии сайта я развернул маршрут вертикально, сохранил два написания названий и оставил по соседству крупный снимок путей из окна токийского здания.',html:`<section class="vst vst-t5"><article><b>Tōkaidō Line　／　東海道新幹線</b><h2>One change<br>for Expo.</h2>${guide}<p>At Shin-Osaka, board a northbound Midōsuji Line train for ${key}. It runs through to the fair.</p>${linkMap}</article><div>${rail}<em>東京</em></div></section>`}
]

const places=['Central Gate','Expoland','East Gate','Japanese Garden','North Gate','West Gate','Wednesday Plaza']
const stops=[[512,374],[636,302],[596,174],[417,211],[238,226],[138,419],[305,498]]
const stationList=`<ol class="vst-stations">${places.map((p,i)=>`<li><b>${i+1}</b>${p}</li>`).join('')}</ol>`
const path='M138 419L178 242Q184 211 211 218L238 226L417 211Q444 205 453 201Q475 191 500 196Q524 202 548 193L596 174L636 302Q655 313 624 323L512 374L305 498C198 544 132 498 138 419Z'
const mapSvg=(tech=false)=>`<svg viewBox="60 50 695 520" class="vst-diagram" role="img" aria-label="Schematic map of the seven Expo monorail stations">
<g stroke="${tech?'#b6dbf2':'#273527'}" stroke-width="1.5" stroke-linejoin="round" fill="${tech?'none':'#6caa8e'}">
<path d="M132 413L173 246L148 214L177 197Q211 109 308 119L600 93L687 97L700 174Q770 284 664 309L722 345Q798 474 638 556L528 489L515 404L318 503Q143 561 124 454L85 444L88 423Z"/>
<path fill="${tech?'none':'#bdd034'}" d="M180 205Q207 119 315 126L585 101Q620 104 646 133L526 189L452 185L400 207L315 208L241 218Z"/>
<path fill="${tech?'none':'#fb91b4'}" d="M181 221L242 236L300 230L407 220L496 381L306 482L151 430L147 409Z"/>
<path fill="${tech?'none':'#ff9c30'}" d="M407 220L651 147Q743 270 644 309L496 381Z M138 420L304 481L300 495Q151 560 138 420Z M180 386L296 326L338 401L306 426Z"/>
<path fill="${tech?'none':'#7777c1'}" d="M510 431L713 353Q804 476 627 552L577 462L536 483Z"/>
<path fill="${tech?'none':'#db3744'}" d="M410 211L448 199L565 407L640 550L570 491Z"/>
<path fill="${tech?'none':'#65b8ec'}" d="M315 318L442 270L428 249L342 279L300 308L312 331Z M534 205L571 187L581 224L507 261L500 246L528 234Z M263 157C286 140 302 169 334 148Q349 168 387 160L426 159Q483 121 503 153Q422 163 407 188Q358 153 288 178Z M537 134Q608 102 575 156L551 169Z"/>
<path fill="none" stroke-width="3" d="M172 388L300 439L512 342M166 282L307 314L179 396L138 420M298 480L328 392L312 339L434 290M220 453L238 418L261 353M197 394L247 232L312 309M310 226L327 269L374 225M160 309L303 347M167 278L182 284M264 364L283 370L295 352M329 363L453 309M358 401L344 361M396 382L379 341M407 431L374 347M392 425L358 444L384 443M519 281L601 251L647 298M576 231L614 272M469 211L492 236L537 208M547 350L478 224M534 322L613 277M544 438L707 368M560 399L635 541"/>
${times(9,i=>`<circle cx="${655+Math.sin(0.8*i)*41}" cy="${446+Math.cos(0.8*i)*52}" r="${i+6}" fill="none"/>`)}
<g fill="none" stroke-width="1" opacity=".88">
<path d="M188 210Q209 179 263 172Q321 194 354 186T410 191Q449 174 507 160Q539 181 589 143Q612 150 623 127M205 255L289 279L317 261M270 229L260 265L297 283M334 236L350 279M359 231L371 260M395 224L406 258M222 295L197 288L170 358L189 373L200 358L300 320M155 338L180 345M177 320L210 328M212 331L238 342M238 338L242 310M249 302L265 330M277 289L289 326M209 459L267 472L296 485M183 446L163 468M245 469L231 507M278 477L265 504M307 494L321 437M342 422L445 379L416 306M407 397L412 413M437 384L450 406M464 302L537 271L561 321M511 252L548 330L588 302M567 178L588 231L627 214M595 194L656 161L695 247M608 246L652 279M556 313L582 326M539 345L597 318M550 402L660 352M560 421L664 374M645 411L720 439L665 531M605 497L672 504" />
<path d="M530 261L522 251M238 447L238 430M268 441L245 437M527 232L561 214M303 407L320 353M233 259L317 285M227 458L293 480M192 285L222 308M236 279L325 308M601 290L596 279L573 287L579 296ZM632 277L625 267L612 273L621 282ZM391 342L397 355L410 350L407 336Z" stroke-width="2"/>
<g transform="translate(480 302) rotate(-26)">
<rect x="-18" y="-48" width="36" height="105"/>
${times(8,i=>`<path d="M${i*5-18} -48V57"/>`)}
${times(21,i=>`<path d="M-18 ${i*5-48}h36"/>`)}
<circle cx="0" cy="20" r="10" fill="${tech?'#163970':'#fbf9eb'}"/>
<path d="M-21 20H21M0 14L2 24L-2 24Z" stroke-width="2"/>
</g>
<g transform="translate(358 433) rotate(-25)"><ellipse rx="28" ry="12"/><ellipse rx="24" ry="10"/><path d="M-21 -5L21 4M-17 8L19 -8"/></g>
<g transform="translate(635 221) rotate(-25)">
${times(5,i=>`<circle rx="11" r="11" cx="0" cy="-19" transform="rotate(${i*72})"/>`)}
<circle r="5"/>
</g>
<g fill="${tech?'#e7fcfa':'#23321d'}" stroke="none" font-size="11" font-weight="800" letter-spacing=".6">
<text x="301" y="150">JAPANESE GARDEN</text>
<text transform="translate(447 256) rotate(64)" fill="#151818" stroke="#f6efdb" stroke-width="3.5" paint-order="stroke">SYMBOL ZONE</text>
<text transform="translate(622 476) rotate(-18)" fill="#151818" stroke="#f6efdb" stroke-width="3.5" paint-order="stroke">EXPOLAND</text>
</g>
</g>
<path fill="none" d="M641 405L676 517M600 473L721 434M714 388L625 511M603 423L710 484M182 540L702 320" stroke-width="3"/>
</g>
<path d="${path}" stroke="${tech?'#8fbdff':'#fff9e1'}" stroke-width="13" fill="none" />
<path d="${path}" stroke="${tech?'#fffbe8':'#201f1c'}" stroke-width="5" fill="none" stroke-dasharray="9 3"/>
${stops.map(([x,y],i)=>`<g transform="translate(${x} ${y})"><circle r="19" fill="${tech?'#ff4c28':'#111'}" stroke="white" stroke-width="2"/><text fill="white" font-size="25" font-weight="900" text-anchor="middle" y="9">${i+1}</text></g>`).join('')}
<g transform="translate(114 125) rotate(-27)" fill="${tech?'white':'#111'}"><text text-anchor="middle" y="-31" font-size="23" font-weight="700">N</text><path d="M0 -26L8 22L0 15L-8 22Z"/></g>
</svg>`
const cars=`<svg class="vst-cars" aria-hidden="true" viewBox="0 0 1090 130"><path stroke="currentColor" stroke-width="13" d="M0 105H1090"/>${times(4,i=>`<g transform="translate(${i*268+9} 8)" stroke="#182637" stroke-width="1.6">
<path fill="#fff7dc" d="M0 87V14Q0 3 20 3H247Q263 3 263 14V87Z"/>
<path d="M1 22H261V70H1Z" fill="#e44b28" stroke="none"/>
${times(10,j=>`<rect x="${7+j*25.3}" y="26" width="20" height="28" rx="4" fill="#112539" stroke="#fef5d0" stroke-width="2"/>`)}
<path d="M28 12H80V82H28ZM181 12H234V82H181ZM54 12V81M207 12V81" fill="none"/>
<path d="M9 87H255V91H9Z" fill="#14202d"/>
</g>`)}</svg>`
const routeText='Board at the Central Gate. Seven stops take you from the rides at Expoland to the ponds of the Japanese Garden and back in about 15 minutes.'
const maps=[
 {name:'Панорама с семью остановками',ref:'Japan World Exposition / Venue Guide Map · 1970',url:'https://www.abebooks.com/Japan-World-Exposition-Venue-Guide-Map/31843172066/bd',study:'Вид с высоты птичьего полёта позволяет сначала выбрать занятие по силуэту павильона. Пояснения и маленькие флаги вытеснены к полям листа. Я оставил панораму без надписей и вынес семь станций под рисунок. На первом плане проходит поезд, а взгляд снизу вверх следует за башней. Иллюстрация вымышленная, порядок станций сверён со схемой Hitachi.',html:`<section class="vst vst-m1"><header><h2>Round the fair</h2><b>場内モノレール<br>4.3 km &nbsp; / &nbsp; ≈15 min</b></header><figure>${atlas}</figure><footer><strong>Monorail</strong>${stationList}</footer><div class="vst-meta"><small>Artist’s impression &nbsp; • &nbsp; Monorail runs counterclockwise</small>${jump('pav-symbol','Tower of the Sun')}</div></section>`},
 {name:'Семь точек на плане',ref:'Expo ’70 Site / схема территории',url:'https://www.worldsfairphotos.com/osaka70/images/site-map.jpg',study:'На плане хорошо запоминается цветовое соседство зон. Зелень сада лежит над розовой и оранжевой сеткой кварталов, а фиолетовый сектор отделён дорогой. Я обвёл зоны заново и убрал номера отдельных павильонов, чтобы чёрно-белое кольцо выделяло именно семь станций. Нумерация идёт от главного входа и относится к этому путеводителю.',html:`<section class="vst vst-m2"><article><b>案内図　 /　 Monorail guide</b><h2>Fair<br>map.</h2>${stationList}<p>One circuit · 4.3 km<br>Allow about 15 minutes.</p></article><figure>${mapSvg()}<figcaption>Expo ’70　／　Schematic plan</figcaption></figure></section>`},
 {name:'Узлы и линии',ref:'Hitachi Review / 万国博モノレール · 1970',url:'https://www.hitachihyoron.com/jp/pdf/1970/ex/1970_expo_sp_08.pdf#page=2',study:'Техническая статья показывает путь со всеми изгибами и отдельными выносками станций. Чертёж оставлен под углом, который диктует ось площади. Я перенёс его на синьку, дал остановкам круглые клейма и нарисовал четыре вагона в профиль. На большом экране состав проходит по всей ширине чертежа и отделяет схему от технических данных.',html:`<section class="vst vst-m3"><article><h2>The<br>monorail</h2><p>${routeText}</p>${stationList}</article>${mapSvg(true)}${cars}<footer><b>日本万国博覧会</b><span>4 cars per train</span><span>4.3 km circuit</span></footer></section>`},
 {name:'Сквозь иллюминатор',ref:'日本万国博覧会 / официальная карта-путеводитель · 1970',url:'https://note.com/negaoji_1963/n/nd9bae1f11b3a',study:'На развороте с транспортом поезд показан в движении поверх бледных контуров строений. Машина читается как предмет на переднем плане. Я отделил архивную фотографию круглой маской окна и проложил поверх неё линию с четырьмя вагонами. Внутри окна виден настоящий монорельс над прудом у павильона ООН.',html:`<section class="vst vst-m4"><figure>${monorail}</figure><article><b>万国博モノレール</b><h2>Above<br>the fair</h2><p>${routeText}</p>${jump('pav-world','See the pavilions')}</article>${cars}${stationList}</section>`},
 {name:'На полях фотоплана',ref:'日本万国博覧会 / печатный план выставки · 1970',url:'https://toyonakatsube.sub.jp/banpaku.html',study:'Крупный логотип и стрелка севера помогают держать сложный лист правильно. Зелёная полоса по периметру собирает центр. В этом развороте зелёная рамка разделяет архивный вид и схему. Крупный знак над списком служит ориентиром, от которого глаз идёт вниз по названиям остановок.',html:`<section class="vst vst-m5"><header>${mark}<h2>Expo ’70 Monorail</h2><b>4.3 km / ≈15 min</b></header><div><figure>${monorail}<figcaption>United Nations Pavilion　 /　 April 1970</figcaption></figure>${mapSvg()}</div>${stationList}</section>`}
]

/* Five self-contained printable keepsakes. Each file is also the artwork shown at the counter. */
/* Ten smooth arcs draw each five-lobed security-print contour. */
function guilloche(){
 const point=(a,r,shift=0)=>[Math.round(r*Math.cos(a)-shift*Math.sin(a)),Math.round(r*Math.sin(a)+shift*Math.cos(a))].join(' ')
 return times(49,j=>{
   const t=j/48, outer=162-t*43, inner=162-t*122
   const curve=times(10,k=>{
      const a=(k/5-.5)*Math.PI, b=a+Math.PI/5
      const r=k%2?outer:inner, s=k%2?inner:outer
      return 'C'+point(a,r,34-11*t)+' '+point(b,s,-34+11*t)+' '+point(b,s)
   })
   return '<path stroke="hsl('+(334+Math.round(43*t))+',89%,54%)" d="M0 '+(-Math.round(inner))+curve+'Z"/>'
 })
}
/* A paper-cut crowd based on the illustrated Expo ticket wallet. */
function crowd() {
 const palette=['#fb5083','#087ed0','#ffbb00','#d5381d','#198351','#573369','#e48120','#251a38']
 return times(3,i=>`<g transform="translate(${422+i*104} 181)"><circle r="61" fill="${palette[i+1]}"/>
 ${times(4,row=>times(row===3?3:4,col=>{
    const x=(col-(row===3?1:1.5))*22+((row%2)*4)
    const y=(row-1.7)*22
    return `<path d="M-12 22V10Q-12 6 -5 3A8 8 0 1 1 5 3Q12 6 12 10V22Z" transform="translate(${x} ${y})" fill="${palette[(i*3+row*3+col*5)%8]}" stroke="#1f2017" stroke-width=".9"/>`
 }))}
 </g>`)
}
function pass(i){
 const tint=['#f53f21','#115bcf','#fff7de','#ffe000','#fc603c'][i]
 const ink=['#19171c','#16191d','#f9ece1','#171715','#101010'][i]
 const fields=['#fff4dc','#fff9e7','#131635','#ffdf27','#fff7dc']
 const label=(x,y,size,s,w=700,attr='')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" ${attr}>${s}</text>`
 const figure=[
 `<g transform="translate(529 179)" stroke-width="1.15" fill="none">${guilloche()}</g>`,
 `<path d="M365 0H711L366 250Z" fill="#0085d7"/><circle cx="525" cy="109" r="77" fill="#ffc634"/>${times(23,j=>`<path d="M366 250L${j*15+366} 0" stroke="#caf5ff" stroke-width="1"/>`)}
 <g transform="translate(425 120) scale(.235)">${speed().replace('<svg ','<svg width="1220" height="182" ')}</g>`,
 `<g transform="translate(535 180)">${times(24,j=>`<path transform="rotate(${j*15})" fill="${['#087bd6','#ff4039','#fffadc'][j%3]}" d="M0 -162L33 -140L12 -35L0 -15L-13 -30Z"/>`)}<circle r="40" fill="#121732"/>${bloom(0,0,.73,'#ff4332')}</g>`,
 `<g fill="none" stroke="#d22419" transform="translate(535 180)">${times(37,j=>`<ellipse rx="155" ry="${j*1.54+9}" stroke-width="1.3" transform="rotate(${j*5})"/>`)}</g>`,
 crowd()
 ][i]
 return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="360" viewBox="0 0 900 360" font-family="Arial, Helvetica, sans-serif" fill="${ink}" role="img" aria-label="Expo 70 souvenir, number 177">
 <rect width="900" height="360" fill="${fields[i]}"/>
 <rect x="710" width="190" height="360" fill="${tint}"/>
 <path stroke="${ink}" stroke-width="2" d="M19 20H354M19 202H354M19 288H354M19 339H354"/>
 ${figure}
 ${label(18,74,54,'EXPO ’70',900,'letter-spacing="-3"')}
 ${label(20,116,32,'日本万国博覧会')}
 ${label(20,157,25,'JAPAN WORLD EXPOSITION',700,'textLength="332" lengthAdjust="spacingAndGlyphs"')}
 ${label(20,188,25,'OSAKA, 1970')}
 ${label(20,240,27,'MAR 15 — SEPT 13')}
 ${label(20,272,20,'SOUVENIR  /  記念券')}
 ${label(20,325,22,'Nº 000177    •    OSAKA, JAPAN')}
 <g fill="${i<2?'#fff6dc':'#10101c'}">${bloom(805,92,1.35)}${label(727,203,32,'OSAKA') }${label(727,238,25,'EXPO ’70') }${label(724,325,76,'177',900,'letter-spacing="-6"')}</g>
 <path d="M710 0V360" stroke="#111" stroke-width="1.6" stroke-dasharray="4 5"/>
 </svg>`
}
const souvenirs=Array.from({length:5},(_,i)=>pass(i))
const card=i=>`<div class="vst-card">${souvenirs[i]}</div>`
const save=i=>`<a class="vst-go" href="data:image/svg+xml;charset=utf-8,${encodeURIComponent(souvenirs[i])}" download="Osaka-70-177-${i+1}.svg">Keep the ticket <span aria-hidden="true">↓</span></a>`
const fares=`<dl class="vst-fares">${[['Adult','23 and over',800],['Youth','15–22 years',600],['Child','4–14 years',400]].map(([p,age,price])=>`<div><dt>${p} <small>${age}</small></dt><dd>¥${price}</dd></div>`).join('')}</dl>`
const tickets=[
 {name:'Касса у входа',ref:'Expo ’70 / вечерний билет для взрослого',url:'https://commons.wikimedia.org/wiki/File:1970年万博入場券.jpg',study:'У настоящего билета слева плотный набор из двух языков, справа номер и цветок, между ними розовые контуры собираются в розетку. Сувенир я заново построил из 49 контуров с меняющейся глубиной лепестков и поставил номер выпуска Design Lovers. Рядом приведены обычные дневные цены. В архиве по ссылке вечерний тариф, поэтому цена там другая.',html:`<section class="vst vst-k1"><div><i>記念入場券</i>${card(0)}</div><article><b>Admission　 /　 入場料</b><h2>One day<br>at Expo.</h2>${fares}${save(0)}</article></section>`},
 {name:'Проездной к выставке',ref:'国鉄 / памятные железнодорожные билеты Expo ’70',url:'https://auctions.yahoo.co.jp/jp/auction/r1164785472',study:'Два проездных в коллекционной выкладке расходятся веером. На каждом лазурный веер лучей встречается с золотистой полосой. В сувенире я повернул линию железной дороги к точке схода и на её фоне повторил силуэт синкансэна. Билет лежит поверх фотографии того же поезда.',html:`<section class="vst vst-k2"><figure>${rail}${card(1)}</figure><article><h2>Day tickets</h2>${fares}${save(1)}</article></section>`},
 {name:'Звезда на почтовой бумаге',ref:'Britain Expo ’70 / буклет британского павильона',url:'https://archives.pref.yamaguchi.lg.jp/user_data/upload/File/ags/6-1-6-010.pdf#page=1',study:'Внизу справа на архивной странице обложка Britain Expo ’70. Её красно-синие полосы развёрнуты по окружности, а центр удерживает маленькая эмблема. Я разложил знак на 24 радиальных сектора и повторил их за пределами билета крупным планом. Полоска тарифов внизу служит границей между рисунком и текстом.',html:`<section class="vst vst-k3"><header><h2>Admission</h2>${save(2)}</header><div>${card(2)}</div>${fares}</section>`},
 {name:'Три корешка',ref:'Nomura / коллекция входных билетов Expo ’70',url:'https://www.nomurakougei.co.jp/expo/material/detail?goods_id=11581',study:'В музейной выкладке девять билетов образуют сетку. Боковые полосы синие, красные, зелёные и жёлтые. Даже при маленьком размере разница заметна по цветному срезу. Я превратил таблицу в стопку с тремя видимыми корешками, передний экземпляр можно забрать с собой.',html:`<section class="vst vst-k4"><article><b>入場券</b><h2>Tickets.</h2>${fares}${save(3)}</article><div>${card(1)}${card(0)}${card(3)}</div></section>`},
 {name:'Билет на память',ref:'大阪万博の入場券 / футляр для билета · 1970',url:'https://ameblo.jp/ygm185/entry-12761610676.html',study:'На лицевой стороне картонного футляра три круга заполнены толпой из разноцветных силуэтов. Внутри напечатана небольшая карта. Оба рисунка видны в раскрытом сувенире сайта. На билет я перенёс три круга и сделал для них 45 фигурок, а под него подложил иллюстрированную панораму.',html:`<section class="vst vst-k5"><figure>${atlas}${card(4)}</figure><article><h2>At the gate</h2>${fares}${save(4)}</article></section>`}
]
export const blocks=[
 {id:'visit-train',title:'Дорога из Токио',brief:'Показать, где пересесть и как узнать нужный поезд по надписи на японском. У поездки есть узнаваемый герой, синкансэн серии 0 с круглым носом.',variants:trains},
 {id:'visit-map',title:'Семь станций монорельса',brief:'На выставке можно сделать круг за четверть часа. Нужны ориентиры, по которым посетитель без знания японского сможет выбрать остановку.',variants:maps},
 {id:'visit-ticket',title:'Входной билет № 177',brief:'Показать дневные тарифы 1970 года и дать посетителю на память новый сувенир с номером выпуска. Во всех вариантах билет скачивается в векторе.',variants:tickets}
]
export const sources=[
 {name:'Roger Wollstadt · Yūrakuchō, 5 May 1967 · CC BY-SA 2.0',url:'https://commons.wikimedia.org/wiki/File:0_series_Yurakucho_19670505.jpg',note:'Синкансэн серии 0 на эстакаде в Токио. Конвертация в WebP и кадрирование в макете, CC BY-SA 2.0.'},
 {name:'Kingei Marui · United Nations Pavilion, April 1970 · CC BY-SA 2.0',url:'https://commons.wikimedia.org/wiki/File:United_Nations_Pavilion,_Osaka_Expo%2770_(April_1970_by_Kingei_Marui)_(2).jpg',note:'Павильон ООН и монорельс. Конвертация в WebP и кадрирование в макете, CC BY-SA 2.0.'},
 {name:'Creative Commons Attribution–ShareAlike 2.0',url:'https://creativecommons.org/licenses/by-sa/2.0/',note:'Лицензия для двух фотографий и их версий в макетах.'},
 {name:'Dobotetsu · Expo ’70 Monorail',url:'https://dobohaku.com/dobotetsu/2026/03/07/175/',note:'Порядок станций и движение против часовой стрелки.'},
 {name:'Hitachi Review · 1970',url:'https://www.hitachihyoron.com/jp/pdf/1970/ex/1970_expo_sp_08.pdf#page=2',note:'Схема и названия станций монорельса.'},
 {name:'Hitachi Review · February 1970',url:'https://www.hitachihyoron.com/jp/pdf/1970/02/1970_02_00_sinseihin.pdf#page=7',note:'Длина пути, время поездки и составы.'},
 {name:'University of Osaka · Osaka Expo 1970',url:'https://ir.library.osaka-u.ac.jp/repo/ouka/all/93011/33784_Dissertation.pdf#page=20',note:'Возрастные группы и дневные цены.'},
 {name:'北大阪急行 / 万国博中央口',url:'https://ttr.b.la9.jp/lib64/expo70_4.htm',note:'Маршрут к главному входу по временной ветке.'},
 {name:'Design Lovers · Expo ’70, № 177',url:'',note:'Сцена у Фудзи и рисованная панорама созданы с помощью ИИ. Панорама передаёт атмосферу выставки, расположение отдельных сооружений условное. Карта, поезда и пять сувенирных билетов нарисованы заново в SVG.'}
]
