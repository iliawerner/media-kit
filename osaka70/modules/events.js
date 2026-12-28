/* Osaka, March–September 1970. Numbers and names are sourced below. */
const E='assets/events/'
const each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const media=(file,alt='',cls='')=>`<img class="${cls}" src="${E+file}.webp" alt="${alt}" loading="lazy" decoding="async">`
const wrap=(cls,children)=>`<section class="ev ev-${cls}">${children}</section>`
const item=(name,ref,url,study,html)=>({name,ref,url,study,html})
const link=(id,txt)=>`<a class="ev-go" href="#${id}">${txt} <span>↗</span></a>`
const svg=(box,content,cl='')=>`<svg class="${cl}" viewBox="0 0 ${box}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${content}</svg>`
const flower='<img src="assets/flower.svg" alt="" class="ev-flower">'
const circle=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const robot=()=>svg('600 580',`
  <defs><pattern id="ev-b" width="23" height="23" patternUnits="userSpaceOnUse"><circle r="4" cx="11" cy="11" fill="#17150e"/></pattern></defs>
  <path d="M52 562H575" stroke="#19150b" stroke-width="5"/><ellipse cx="306" cy="537" rx="251" ry="24" fill="#151514"/>
  <g stroke="#17150e" stroke-width="4" stroke-linejoin="round" fill="#fff2d7">
    <path d="M142 500v40h328v-40Z"/><path d="M122 209H483v311H122Z"/><path d="M421 209h62v311h-62Z" fill="#01a6de"/>
    <path d="M310 209v311M294 209v311M123 488h360M365 264v-31h34v31Z"/><path d="M130 221h75v251h-75ZM322 281h84v191h-84Z" fill="url(#ev-b)" stroke="none"/>
    <path d="M276 209V126H136V85H465v41H328v83Z"/><path fill="#17150e" d="M276 125h52v28h-52Zm-65 145h54v166h-54Zm234 24h40v80h-40Z"/>
    ${[149,449].map(x=>`<g>${circle(x,97,84,'#ff5428')}<path d="M${x-83} 101h166a83 83 0 0 1-166 0" fill="#f8ebcf"/>${circle(x,85,51,'#131626')}${circle(x-18,69,16,'#fff3d9')}<path d="M${x-20} 15V3" /></g>`).join('')}
    ${[1,-1].map((s)=>`<g transform="translate(300 0) scale(${s} 1)">${circle(149,277,47,'#f2501b')}<path d="M144 249h118v56H144Z"/><path d="M180 249v56m24-56v56m24-56v56"/><rect x="252" y="236" width="30" height="84" fill="#17150e"/><rect x="252" y="354" width="37" height="39"/><path d="M270 320v34"/></g>`).join('')}
  </g><text x="359" y="256" font-weight="900" font-size="20" fill="#17150e">RM</text>
  ${each(7,i=>circle(238,283+i*23,7,i%2?'#ff5020':'#f8cb26'))}
  <text x="298" y="514" font-family="Archivo" font-weight="900" font-size="29" text-anchor="middle" fill="#111">DEME</text>`)
const base='Welcome to Festival Plaza. Look up for Deme and Deku, the two giant robots that run the show.'
const pla='Deme and Deku are the plaza’s giant robots. From a control room in Deme’s eye, the director cues Deku to light the stage and play sound effects.'
const days='<span>09.30 – 11.25 &nbsp; Opening ceremony</span><span>19.00 – 20.30 &nbsp; Folk arts of Japan</span><span>Festival Plaza &nbsp;/&nbsp; 29 June 1970</span>'
const spel='In the walls, overhead and beneath your feet, 1,008 loudspeakers carry sound through the hall. Seven laser stations draw 40 patterns in red and blue.'
const pgm='<span>Tōru Takemitsu <i>Crossing</i></span><span>Iannis Xenakis <i>Hibiki-Hana-Ma</i></span><span>Yūji Takahashi <i>Egen</i></span>'
const pljp='お祭り広場', sjp='スペース・シアター'
const sun=svg('500 500',each(24,i=>`<path d="M250 250L215 -110H285Z" transform="rotate(${i*15} 250 250)"/>`),'ev-rays')
const overview=media('plaza','Visitors approach Festival Plaza in the rain, April 1970')
const ja=media('japan','Illustration of a fairgoer with a red and white fan')
const hour=media('steel','Artist’s impression of the laser performance at the Steel Pavilion')
const plink=link('events-days','National Days'),next=link('events-night','Space Theatre'),map=link('visit-map','Grounds map')
const poster=wrap('pa',`
  <div class="ev-vista">${overview}<span class="ev-hino"></span>
  <h1>Festival<br><i>Plaza</i></h1><b lang="ja">${pljp}</b></div>
  <div class="ev-pafoot"><strong>Eyes on <br>the robots!</strong><p>${pla}</p>${plink}</div>`)
const robo=wrap('pb',`<div class="ev-toy">${robot()}</div>
  <div class="ev-pbcap">FESTIVAL PLAZA &nbsp;/&nbsp; ${pljp}</div><div><h1>Meet <br><i>Deme.</i></h1>
  <p>${pla} Watch for both of Arata Isozaki’s machines beneath the roof of Festival Plaza.</p>${plink}</div>`)
const collage=wrap('pc',`<div class="ev-gallery">${media('m2','At Osaka Expo, 1970')}${media('m5','Kingei Marui’s view of Expo ’70 in April')}${media('m1','Queuing under umbrellas')}${media('m0','Fairgoers on a rainy day')}${overview}</div>
   <div class="ev-dg">Osaka &nbsp; ● &nbsp; 日本万国博覧会 &nbsp; ● &nbsp; Osaka &nbsp; ● &nbsp; 日本万国博覧会</div><h1>Festival<br>Plaza</h1>
   <div class="ev-pcinfo"><p>${pla}</p>${plink}</div>`)
const postcard=wrap('pd',`<div class="ev-pscen">${sun}${media('m2','Umbrellas in Osaka')}${flower}</div>
  <div class="ev-pdletters"><i>Everyone to</i><h1>Festival <br>Plaza!</h1>
  <p>${base}</p>${plink}</div><b lang="ja">${pljp}</b>`)
const type=wrap('pe',`<div class="ev-pecap">${flower}<b>日本万国博覧会 &nbsp; / &nbsp; EXPO ’70</b><b>Senri Hills, Osaka</b></div><h1>FESTIVAL</h1>
  <div class="ev-pebody"><strong>PLAZA</strong><div><b>${pljp}</b><p>${pla}</p></div></div>
  <div class="ev-pelinks">${plink}${link('events-night','Space Theatre')}${map}</div>`)
const plvariants=[
item('Над крышей','Japanese Government Railways · Japan','https://ids.si.edu/ids/deliveryService?id=NMAH-AC0433-0000439&max=800','Красный диск занимает почти всю ширину туристического плаката. Сквозь него проступают лепестки, а внизу остаётся узкий пейзаж. Взял архивный дождливый кадр площади и наложил солнце на бледное небо. Фермы кровли и силуэт башни просвечивают сквозь диск, как при печати второй краской.',poster),
item('Оператор в глазу','Arata Isozaki · Deme & Deku · 1970','https://cyberneticzoo.com/wp-content/uploads/2011/11/img019_convert_20150821230437-x640.jpg','У робота Исодзаки необыкновенное лицо. Две сферические кабины с тёмным остеклением подняты высоко над корпусом. Фасад разбит на прямоугольники и ряды светильников. Перерисовали его в виде крупной игрушки из каталога. Номер RM и лампы оставляют связь с реальной сценической машиной.',robo),
item('Перекрёсток','Tadanori Yokoo · Asahi Beer · 1966','https://www.moma.org/media/W1siZiIsIjUxOTQxNSJdLFsicCIsImNvbnZlcnQiLCItcXVhbGl0eSA5MCAtcmVzaXplIDIwMDB4MjAwMFx1MDAzZSJdXQ.jpg?sha=d7a95a210045a1ae','Йокоо склеил несколько шумных картинок и провёл по ним светлую полосу с текстом из левого нижнего угла к правому верхнему. Глаз проходит по ней через весь коллаж. Здесь такой лентой соединены кадры четырёх участков выставки и площадь. Снимки двух фотографов различаются зерном и тоном.',collage),
item('Все на площадь','Tadanori Yokoo · Made in Japan · 1965','https://www.mplus.org.hk/en/collection/objects/poster-made-in-japan-tadanori-yokoo-having-reached-a-climax-at-29-i-was-dead-2020197/','Вокруг центрального диска Йокоо расходятся лучи, а поверх цветного поля наклеены вырезки разного масштаба. Сохраняем столкновение плоской краски с полутоновой фотографией. Под аркой из лучей идёт настоящая процессия посетителей с зонтами. Вертикальная полоса с названием служит краем афиши.',postcard),
item('Фотоалфавит','Ikkō Tanaka · Poster Nippon · 1972','https://www.moma.org/media/W1siZiIsIjUyMDkwMyJdLFsicCIsImNvbnZlcnQiLCItcXVhbGl0eSA5MCAtcmVzaXplIDIwMDB4MjAwMFx1MDAzZSJdXQ.jpg?sha=a6a3750512c4cbdb','На чёрном поле Танака собрал слово NIPPON из разноцветных букв. У каждой внутри собственный рисунок. Здесь сквозь слово FESTIVAL видны люди, зонты и фотографическая панорама павильона. Крупным буквам оставлена полная ширина окна, а содержание вынесено в нижний регистр.',type)
]
const mon='Monday, 29 June 1970'
const face=svg('480 500',`
 <path fill="#16131c" d="M0 0H480V355L240 474L0 332Z"/>
 <circle cx="243" cy="211" r="165" fill="#fae9d3"/>
 <path fill="#16131c" d="M470 169H60L137 19H300ZM90 169V298L31 259L54 169ZM390 169V295L453 207L441 169Z"/>
 <path d="M143 235Q172 202 197 235ZM273 235Q295 202 328 235Z" fill="#ce281b"/>
 <path d="M139 229Q157 256 195 239M279 239Q304 254 332 227" fill="none" stroke="#171620" stroke-width="9"/>
 <path d="M242 234V282H217Z" fill="#e5917c"/>
 <path fill="#dd2019" d="M196 305Q220 319 255 300Q246 352 196 305"/>
 <path d="M0 500V328L240 443L480 326V500Z" fill="#f44627"/><path d="M80 500L480 293V354L204 500Z" fill="#ffd024"/><path d="M0 306L239 419L176 451L0 363Z" fill="#009eba"/>
 <g transform="translate(367 123) scale(.65)">${each(7,i=>`<ellipse cy="-58" rx="32" ry="59" transform="rotate(${i*360/7})" fill="#ec3114"/>`)}${circle(0,0,31,'#f6ce13')}</g>
 ${circle(54,54,32,'#00789c')}`)
const d1=wrap('da',`<div class="ev-sur">${ja}<strong lang="ja">日本の日</strong></div><div class="ev-dd">
  <b>National Days &nbsp;/&nbsp; Festival Plaza</b><h2>Japan <br><i>Day!</i></h2><div class="ev-date"><b>29</b><span>June<br>Monday</span></div>
  <p class="ev-list">${days}</p>${next}</div>`)
const d2=wrap('db',`<div class="ev-dot">29</div><div><b>National Days &nbsp; / &nbsp; 日本の日</b><h2>Japan <br>Day</h2><div class="ev-short">Monday, 29 June</div><p class="ev-list">${days}</p></div>`)
const d3=wrap('dc',`<div class="ev-dccap"><strong>National Days</strong><b>日本万国博覧会 &nbsp;/&nbsp; 大阪 &nbsp; 1970</b></div>
  <div class="ev-book">${[['Japan Day','ja','日本の日','29 June'],['Festival Plaza','pp',pljp,'Osaka'],['National Days','rr','祝祭','73 days']].map(([tit,stub,j,big],i)=>`<div class="ev-stamp ev-${stub}"><b>${j}</b><div>${[ja,overview,face][i]}</div><span>${big}</span><b>${tit}</b></div>`).join('')}</div><div class="ev-capd"><p class="ev-list">${days}</p>${next}</div>`)
const d4=wrap('dd',`<div class="ev-letters" aria-hidden="true">${each(88,i=>`<span style="font-size:${(1.7+3.5*(Math.sin(975.04*i)+1)/2).toFixed(2)}cqw;left:${((i%11)*9.3-2+Math.sin(i)*1.9).toFixed(2)}%;top:${(Math.floor(i/11)*12.5+Math.cos(i*2)*2).toFixed(2)}%">${i%3===0?'日':'本'}</span>`)}</div>
  <div class="ev-mid"><b>Festival Plaza</b><h2>Japan <br>Day</h2><b>${mon}</b></div>
  <div class="ev-dfoot"><span>National Days &nbsp; / &nbsp; 日本の日</span><p class="ev-list">${days}</p></div>`)
const d5=wrap('de',`${face}<div><b>National Days &nbsp; / &nbsp; 日本の日</b><h2>Japan Day</h2><p class="ev-list">${days}</p><div class="ev-alm"><strong>June 1970</strong><div>${'MTWTFSS'.split('').map(day=>`<b>${day}</b>`).join('')}${each(30,i=>`<span>${i+1}</span>`)}</div></div></div>`)
const dayvariants=[
 item('День Японии','Shiseido · Beloved by the Sun · 1966','https://natalie.mu/eiga/gallery/news/462540/1746915','В летней рекламе Shiseido крупный портрет и яркое небо занимают почти весь лист. Нижний край срезает руку модели, а белая шапочка очерчивает овал лица. Для афиши взяли низкую точку съёмки и направили взгляд в сторону заголовка. Вместо берега внизу проходит дуга веера. Портрет создан для макета.',d1),
 item('Число в солнце','Yūsaku Kamekura · Tokyo 1964 · First poster','https://images.footballfanatics.com/olympic-games/the-heritage-collection-tokyo-1964-poster_ss4_p-13329400%2Bu-1ciq7cr4gv3cguucv9uf%2Bv-f286dff86fb945eeac830513955e9f91.jpg?_hv=2&w=1018','Первая олимпийская афиша Токио держится на размере красного солнца и расстоянии между ним и плотными литерами Tokyo 1964. В горизонтальном формате диск почти касается двух краёв. Внутри него вырезана дата, а справа сохранили тёплый металлический оттенок наборной части оригинала.',d2),
 item('Лист памятных марок','Japan Post · Expo ’70, second issue · 1970','https://www.kitteya-marumate.com/view/item/000000001634','У второй серии японских марок к выставке совершенно разные сюжеты. На красной — фонари, а на голубой — панорама в круге. Наша серия использует тот же приём с круглой виньеткой. День, место и число праздников занимают привычное место номинала. Лист сувенирный, оригинал марок приведён по ссылке.',d3),
 item('Толпа из двух знаков','Ryūichi Yamashiro · Forest · 1954','https://www.moma.org/media/W1siZiIsIjUxOTUwOCJdLFsicCIsImNvbnZlcnQiLCItcXVhbGl0eSA5MCAtcmVzaXplIDIwMDB4MjAwMFx1MDAzZSJdXQ.jpg?sha=7f113f7aa09da05e','Ямасиро собрал лес из иероглифов. Крупные знаки кажутся деревьями переднего плана, а мелкие уходят в глубину почти сплошным растром. Вокруг имени праздника вместо деревьев возникает толпа. Меняем кегль и плотность двух знаков 日本, оставляя в центре пустой круг площади.',d4),
 item('Лицо календаря','Ikkō Tanaka · Nihon Buyo · 1981','https://www.moma.org/media/W1siZiIsIjIxMTc0OSJdLFsicCIsImNvbnZlcnQiLCItcXVhbGl0eSA5MCAtcmVzaXplIDIwMDB4MjAwMFx1MDAzZSJdXQ.jpg?sha=2ed987fe50ac30b3','В более поздней афише Танаки глаза, рот, пряди волос и края кимоно построены из простых элементов сетки. Мы взяли модульный принцип и нарисовали своё лицо с цветком на виске. Справа из тех же модулей собран июньский календарь. На понедельник, 29 июня, приходится красная метка.',d5)
]
const palette=['#e2372d','#ec7021','#f4c629','#e3dfca','#00a784','#0b79cb','#7257bb','#d8357e']
const dots=svg('720 560',each(36*28,i=>{
 const x=i%36,y=Math.floor(i/36),wave=Math.sin(Math.hypot(x-17.5,y-14)*.86+2),r=8.15-1.1*wave
 return `<ellipse cx="${10+x*20}" cy="${10+y*20}" rx="${r}" ry="${(r*(.57+.43*wave)).toFixed(2)}" fill="#fff8d7"/>`
}))
const beams=svg('600 600',each(248,i=>`<path d="M300 52V242" transform="rotate(${(i*360/248).toFixed(3)} 300 300)" stroke="${palette[Math.floor(i/31)]}" stroke-width="${i%2?1.7:2.8}"/>`)+circle(300,300,42,'#f8ead4')+circle(300,300,20,'#111')+circle(292,293,6,'#fff'))
const loops=svg('850 500',each(41,i=>`<path d="M192 205 Q198 96 332 143 Q461 56 502 178 C713 113 706 350 557 323 Q474 431 350 353 Q229 385 224 299 Q130 270 192 205Z" stroke-linejoin="round" stroke-width="${420-i*10}" stroke="${palette[(i+Math.floor(i/5))%8]}" fill="#191629"/>`))
const lines=svg('900 400',each(87,i=>{
 const y=i*5-12,rad=Math.sin(i/9)
 return `<path d="M-12 ${y}q 136 ${rad*57} 204 ${rad*45} t 176 ${-rad*21} q 100 ${-32*rad} 270 ${rad*45} T 920 ${y}" stroke-width="4.3" stroke="${palette[Math.floor(i*.54)%8]}" fill="none"/>`
}))
const n1=wrap('na',`<div class="ev-scene">${hour}<div><b>Steel Pavilion &nbsp; / &nbsp; 鉄鋼館</b><h2>Space <br><i>Theatre</i></h2></div></div><div class="ev-nacap"><strong>1,008</strong><b>SPEAKERS<br>IN CONCERT</b><p>${spel}</p></div>`)
const n2=wrap('nb',`${dots}<div><b>Steel Pavilion &nbsp; / &nbsp; 鉄鋼館</b><h2>Space <br>Theatre</h2><p>${spel}</p><b>1 dot for each speaker</b></div>`)
const n3=wrap('nc',`${beams}<div><b>STEEL PAVILION &nbsp; / &nbsp; ${sjp}</b><h2>Space <br>Theatre</h2><p>${spel}</p><div class="ev-prog">${pgm}</div></div>`)
const n4=wrap('nd',`${loops}<div><b>STEEL PAVILION</b><h2>Space <br>Theatre</h2><b>${sjp}</b></div><p>${spel}</p>`)
const n5=wrap('ne',`<div class="ev-nel"><div><h2>Space Theatre</h2><span>鉄鋼館</span></div>${lines}<div class="ev-prog">${pgm}</div></div><div class="ev-ner">${hour}${media('m1','The queue outside in the rain')}${hour}</div><div class="ev-nefoot"><b>Steel Pavilion</b><p>${spel}</p></div>`)
const nvariants=[
 item('Свет в темноте','Yūsaku Kamekura · Tokyo 1964, sprinters · 1962','https://www.moma.org/media/W1siZiIsIjUzMDMyNyJdLFsicCIsImNvbnZlcnQiLCItcXVhbGl0eSA5MCAtcmVzaXplIDIwMDB4MTQ0MFx1MDAzZSJdXQ.jpg?sha=c30a03425536ed2c','В афише бегунов лица и руки выходят из чёрного фона, образуя одну диагональ. Внизу — светлая полоса с цифрами. Взяли это построение для театра. Глаз следует по лазерному лучу к сценическому оборудованию. Набор внизу сообщает число динамиков. Иллюстрация зала специально создана для афиши.',n1),
 item('1 008 точек','Kazumasa Nagai · Imabashi Gallery · 1969','https://www.moma.org/media/W1siZiIsIjUzMDM2MyJdLFsicCIsImNvbnZlcnQiLCItcXVhbGl0eSA5MCAtcmVzaXplIDIwMDB4MjAwMFx1MDAzZSJdXQ.jpg?sha=045ee1539f388855','Нагаи меняет пропорции белых пятен на красной сетке. По рядам как будто проходит волна. У нас 36 столбцов по 28 пятен, столько же, сколько динамиков в театре. Сетка передаёт их число, а сам зал был устроен иначе. Динамики располагались также под полом и на стенах.',n2),
 item('Световое кольцо','Yūsaku Kamekura · EXPO ’70 · 1967','https://peoplesgdarchive.org/item/9354/expo-70-1','В плакате для зарубежной аудитории из цветка выставки выходят 248 цветных лучей. Мы сохранили их количество, разбили круг на цветовые секторы и заменили центр мембраной динамика. Линии на тёмном фоне передают работу лазеров. Сбоку — короткая программа концертов.',n3),
 item('Пульсирующий контур','Kiyoshi Awazu · Poster Nippon · 1972','https://collections.lacma.org/object/190249','В основе афиши Авадзу контур островов. Его повторяют параллельные линии, так что весь лист вибрирует от цвета. Здесь изолинии расходятся от тёмного пятна с названием театра. Нерегулярные изгибы напоминают звуковое поле. Буквам отдан спокойный центр.',n4),
 item('Партитура света','Kiyoshi Awazu × Juraku · A New Spirit of Japan','https://www.cooperhewitt.org/2016/04/01/sensing-a-new-spirit-of-japan/','У Авадзу широкое поле расплавленных цветных полос соседствует с узкой вертикальной лентой миниатюр. Афиша появилась позже выставки, в ней собраны работы 1976 и 1981 годов. Переводим этот ритм на язык программы концертов. Цветовые волны идут вдоль трёх произведений, кадры справа связывают очередь у павильонов и воображаемый интерьер.',n5)
]
export const blocks=[
 {id:'events-plaza',title:'Фестивальная площадь',brief:'Две машины Исодзаки помогают поставить представление. Режиссёр даёт команды из глаза робота. Можно показать саму машину или начать с толпы под крышей Кэндзо Тангэ.',variants:plvariants},
 {id:'events-days',title:'Национальные дни',brief:'Из 73 национальных дней выбран один. В понедельник 29 июня Япония сама принимает гостей на главной площади. Для афиши нашли подлинное расписание в архиве Nomura.',variants:dayvariants},
 {id:'events-night',title:'Космический театр',brief:'В павильоне стали музыка идёт со всех сторон. Попробуем передать масштаб зала через число динамиков, лазерные линии и оптический эффект печати.',variants:nvariants}
]
export const sources=[
 {name:'Expo ’70 Commemorative Park · National Days',url:'https://www.expo70-park.jp/cause/expo/',note:'Всего 73 национальных дня. Японский праздник состоялся 29 июня.'},
 {name:'Nomura · Japan Day, 午前',url:'https://www.nomurakougei.co.jp/expo/material/detail?goods_id=12421',note:'Буклет утренней церемонии Дня Японии, 29 июня 1970 года. Начало в 9.30, окончание в 11.25.'},
 {name:'Nomura · Japan Day, 日本ばやし',url:'https://www.nomurakougei.co.jp/expo/material/detail?goods_id=12420',note:'Сценарий вечерней программы народного искусства на площади. Время выступлений с 19.00 до 20.30.'},
 {name:'Expo ’70 Commemorative Park · Festival Plaza',url:'https://www.expo70-park.jp/languages/english/facilities/',note:'Дэмэ и Дэку. Режиссёрская кабина, свет и звук.'},
 {name:'Expo ’70 Commemorative Park · Steel Pavilion',url:'https://www.expo70-park.jp/cause/expo/steel/',note:'1 008 динамиков, два типа лазеров, 7 источников света, 40 рисунков. Программа театра.'},
 {name:'Festival Plaza · takato marui · CC BY-SA 2.0',url:'https://commons.wikimedia.org/wiki/File:Osaka_Expo%2770_Festival_Plaza.jpg',note:'10 апреля 1970 года. Веб-копия и кадрирование под формат страницы. Условия CC BY-SA 2.0 сохранены.'},
 {name:'EXPO ’70 · Kingei Marui / m-louis .® · CC BY-SA 2.0',url:'https://commons.wikimedia.org/wiki/File:EXPO%2770_(April_1970_by_Kingei_Marui).jpg',note:'Апрель 1970. Веб-копия и кадрирование под формат страницы. Условия CC BY-SA 2.0 сохранены.'},
 {name:'CC BY-SA 2.0 · Creative Commons',url:'https://creativecommons.org/licenses/by-sa/2.0/',note:'Лицензия фотографий семьи Маруи распространяется также на их обработанные версии.'},
 ...[5,8,9].map(i=>({name:'1970 in Japan №'+i+' · Szilas · CC0',url:'https://commons.wikimedia.org/wiki/File:1970_in_Japan-'+i+'.jpg',note:'На территории выставки под дождём. Фотография из Wikimedia Commons.'})),
 {name:'Design Lovers · Japan Day / Space Theatre',url:'',note:'Портрет зрительницы с веером и интерьер с лазерами — сгенерированные рекламные иллюстрации. Робот, портрет для календаря, афиши и сувенирные марки — авторская графика сайта.'}
]
