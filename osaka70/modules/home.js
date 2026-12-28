export const J=n=>'https://www.free-edge.jp/pdfs/Japanese_poster_collection.pdf#page='+n
export const nasa='https://www.nasa.gov/history/50-years-ago-moon-sample-rocks-osaka-expo-70/'
export const pg='https://peoplesgdarchive.org/item/'
export const worlds='https://www.worldsfairphotos.com/osaka70/'
export const path=(name)=>'assets/'+(name.includes('/')?name:'home/'+name)+'.webp'
export const ph=(name,alt='',c='')=>`<img class="${c}" src="${path(name)}" alt="${alt}" decoding="async">`
export const logo=`<i class="os-mark" aria-hidden="true"></i>`
export const v=(name,ref,url,study,html)=>({name,ref,url,study,html})
export const box=(id,title,brief,...variants)=>({id,title,brief,variants})
const k='https://jmapps.ne.jp/osytrmds/det.html?data_id=48386'
const guide='https://museumcollection.tokyo/en/works/6861678/'
const stamp='https://istampgallery.com/japan-world-exposition-1970/'
const season='15 March – 13 September 1970'
const arrow=`<svg class="hx-arr" aria-hidden="true" viewBox="0 0 48 48"><path d="M6 42 42 6M6 6h36v36" fill="none" stroke="currentColor" stroke-width="4"/></svg>`
const go=`<a class="hx-go" href="#pav">Take a tour ${arrow}</a>`
const ticker=Array.from({length:3},()=>`<span>March 15 — September 13, 1970 ${logo} Senri Hills, Osaka, Japan ${logo} 日本万国博覧会 ${logo} Progress and Harmony for Mankind ${logo} Expo ’70 ${logo}</span>`).join('')
const navMarkup=i=>`<header class="os-head os-head${i}">${i==0?'<div class="os-scroll"><div>'+ticker+'</div></div>':''}
${i==1?'<div class="os-date">日本万国博覧会　 ·　OSAKA　JAPAN　1970 <b>15 III — 13 IX</b></div>':''}
<nav aria-label="Exposition"><a class="os-logo" href="#home" aria-label="Expo ’70 home">${logo}<strong>EXPO’70</strong></a>
<div class="os-dir"><button class="os-nav" aria-haspopup="true" aria-expanded="false">Pavilions <span class="os-down"></span></button></div>
<a class="os-nav" href="#events">Events</a><a class="os-nav" href="#films">Cinema</a><a class="os-nav" href="#visit">Visit</a><a class="os-nav" href="#visit-ticket">My ticket ↗</a></nav>
</header>`
export const header=box('mast','Навигация','Как за секунду опознать выставку, понять время действия и найти нужную страну? В каждой версии проверяйте один маршрут мыши из Pavilions через By country к United States.',
v('Полоса приветствий','Expo ’70 · Official souvenir map',guide,'У сложенной карты короткая плашка с названием работает как опознавательный знак ещё до раскрытия. Здесь узкая зелёная полоса несёт дату и девиз, под ней крупные овалы напоминают обводки пунктов на бумажном плане. Жёлтый подхватывает солнце на открытке.',navMarkup(0)),
v('Швейцарская строка','Tokyo 1964 · Yusaku Kamekura','https://olympic-museum.de/poster/olympic-games-poster-1964.php','В первой афише вертикальная ось связывает красный круг и две короткие строки. Оставили бумажные поля, киноварь и резкий контраст кеглей. Мелкие даты стоят на общей линейке над тяжёлым словесным знаком.',navMarkup(1)),
v('Код ворот','Ikko Tanaka · Window Five, 1969',J(21),'У Танаки соседние полосы чистого цвета разделяют поле без контуров. Каждому направлению назначена своя краска. Сегменты примыкают встык, как секции указателя у входа на ярмарку.',navMarkup(2)),
v('Вечерняя касса','Yusaku Kamekura · Expo ’70, 1967',k,'На экспортной афише свет выходит из тонких штрихов на чёрном поле. В тёмной шапке маленький красный цветок работает как горящая лампа, а белые рубрики отделены тонкой линией. Билет читается первым за счёт инверсии.',navMarkup(3)),
v('Корешок путеводителя','Expo ’70 · Booklets and pamphlets',worlds+'booklets/index.htm','У карманных путеводителей заголовок часто занимает всю доступную ширину. Сверстали единую большую строку антиквой. Контрастная красная краска и разделители дают ей ритм газетного указателя.',navMarkup(4)))
const rays=Array.from({length:248},(_,i)=>`<path transform="rotate(${i*360/248})" stroke="hsl(${(i%49)*.9+3} 98% ${48+i%8*3}%)" stroke-width="${1.25+(i%3)*.28}" d="M0 -74V-${262-Math.cos(i*10*Math.PI/248)*38}"/>`).join('')
const crown=`<svg viewBox="-310 -310 620 620" class="hx-fire" aria-hidden="true">${rays}</svg>`
const hero=box('arrival','Афиша выставки','У Осаки 1970 года не было сайта. Каким был бы его первый экран, если бы за него отвечали авторы униформы, вокзальной рекламы и экспортных плакатов? Во всех версиях из афиши можно войти в павильоны.',
v('Hello, Osaka!','Shiseido · Beloved by the Sun, 1966',pg+'7302/beloved-by-the-sun-shiseido-beauty-cake-1966-tai-yang-niai-sareyou','Крупный солнечный портрет переносит на зрителя настроение летней кампании. Наш портрет гида срезан с двух сторон. Взгляд ведёт по диагонали к заголовку, а прорезь в крыше открывает башню. Диск солнца, воротник и овальная кнопка рифмуются. Фотоколлаж создан для проекта.',`<section class="hx-hello">${ph('Hero','Illustrated Expo guide and the Tower of the Sun').replace('decoding="async"','fetchpriority="high"')}<div><p class="hx-k">Japan World Exposition　✿　日本万国博覧会</p><h1>Hello,<br><i>Osaka!</i></h1>${go}</div></section>`),
v('248 лучей','Yusaku Kamekura · Expo ’70, 1967',pg+'9354/expo-70-1','В плакате Камэкуры 248 лучей расходятся от эмблемы. Оригинал связывал этот мотив с коммуникацией. Здесь радиус каждой из 248 линий вычисляется по пятичастному ритму. Цветок раскрывается рядом с неподвижной наборной колонкой.',`<section class="hx-night">${crown}${logo}<p class="hx-k">1970　/　OSAKA　/　日本万国博覧会</p><h1>Meet the<br><i>world.</i></h1><p>Japan World Exposition<br>${season}</p>${go}</section>`),
v('Экспресс на восток','Tadanori Yokoo · Chinsetsu Yumiharizuki, 1970',J(59),'У Ёкоо театр собирается из цветных кулис, волн, фигур на разных планах. В нашем печатном коллаже поезд в резком перспективном сокращении выезжает из той же пестроты. Для живого заголовка оставлено пустое поле жёлтой краски. Авторская иллюстрация.',`<section class="hx-train">${ph('jet','A bullet train, Mount Fuji and the Tower of the Sun, in a travel illustration')}<div><p class="hx-k">大阪へ行こう　✿　1970</p><h1>Next stop,<br><i>Osaka!</i></h1>${go}</div></section>`),
v('Семь и ноль','Ikko Tanaka · Imagination from Letter',J(21),'В типографических работах Танаки буква прочитывается даже по обрезанным фрагментам. Взяли цифры года как окна. Две фотографии с разной температурой цвета удерживаются общим силуэтом. Издали читается дата, вблизи видны архитектурные детали.',`<section class="hx-type"><div class="hx-year" aria-hidden="true"><b>7</b><b>0</b></div><div><p class="hx-k">日本万国博覧会</p><h1>Osaka<br><i>Japan</i></h1><p>World Exposition<br>${season}</p>${go}</div></section>`),
v('Вторая сторона открытки','Expo ’70 · Postcards',worlds+'postcards.htm','Видовые открытки выделяли один объект и контрастное чистое небо за ним. Поместили башню на наклонённую открытку поверх предыдущей, а круглую печать вынесли за край кадра. Место для адреса заняло приглашение на выставку.',`<section class="hx-card"><figure>${ph('pav/fuji','Fuji Pavilion')}</figure><figure>${ph('pav/sun','Illustration of the Tower of the Sun')}<figcaption>太陽の塔　 ·　Tower of the Sun, Osaka</figcaption></figure><b>OSAKA<br>✿ 1970 ✿<br>JAPAN</b><div><p class="hx-k">遠い国から　/　AIR MAIL</p><h1>From Osaka<br><i>with love.</i></h1>${go}</div></section>`))
const shortcuts=[['U.S. Pavilion','アメリカ館','A rock from the Moon','moon','pav/earthrise'],['Festival Plaza','お祭り広場','National Days','events-days','events/plaza'],['Getting around','会場内の交通','Ride the monorail','visit-map','visit/mr']]
const trips=k=>`<section class="hx-trips hx-t${k}">${shortcuts.map(([where,jp,name,to,p],i)=>`<a href="#${to}" class="hx-trip" style="--cut:${i*50}%;--turn:${[8,15,-10][i]}deg"><span>${where}<small>${jp}</small></span><strong>${name}</strong>${k===2||k===4?ph(p,'','hx-view'):'<b class="hx-cut"></b>'}${arrow}<em>0${i+1}</em></a>`).join('')}</section>`
// Lettering, ink and masks share the same square so each poster scales as a unit.
const cutout=(n,transform)=>`<g transform="${transform}"><svg width="724" height="724" overflow="hidden"><image x="${-n*724}" width="2172" height="724" href="${path('Cutouts')}"/></svg></g>`
const sparkle=(x,y,r)=>`<path transform="translate(${x} ${y}) scale(${r})" d="M0 -1Q.04 -.05 .8 0Q.04 .05 0 1Q-.04 .05 -.8 0Q-.04 -.05 0 -1"/>`
const posters=[
 `<text x="22" y="56" class="hx-script" font-size="58">A rock from the</text>
 <text class="hx-block" x="14" y="171" font-size="142" letter-spacing="-8" textLength="366" lengthAdjust="spacingAndGlyphs">MOON</text>
 <g fill="#ffda2b">${sparkle(341,42,16)}${sparkle(366,58,6)}${sparkle(57,236,24)}${sparkle(91,225,9)}${sparkle(347,314,19)}</g>
 <ellipse transform="rotate(-24 202 282)" cx="202" cy="282" rx="190" ry="64" stroke-width="1.2" fill="none" stroke="currentColor"/>
 ${cutout(0,'translate(48 132) scale(.492) rotate(7 362 362)')}`,
 `<g transform="translate(201 246) rotate(36.5) scale(.344) translate(-477 -553)">${cutout(1,'translate(0)')}</g>
 <g class="hx-block" font-size="65" text-anchor="middle" transform="translate(200 253)">
  ${[-46,-31.2,-18.1,-8,3.5,18.7,33.9,47.3].map((angle,i)=>`<text transform="rotate(${angle})" y="-182" textLength="${[47,42,41,22,49,47,44,39][i]}" lengthAdjust="spacingAndGlyphs">${'NATIONAL'[i]}</text>`).join('')}
 </g>
 <text class="hx-script" x="196" y="351" text-anchor="middle" font-size="170" letter-spacing="-8" stroke="#fff2cf" stroke-width="8" paint-order="stroke">Days</text>`,
 `<g transform="translate(0 101) skewY(-11)">
 <text x="22" y="6" class="hx-script" font-size="70">Ride the</text>
 <path d="M230 -15H415 M225 -6H415 M220 3H415" stroke="#ffdb33" stroke-width="4"/>
 <text x="14" y="96" class="hx-block" font-size="103" letter-spacing="-6" textLength="369" lengthAdjust="spacingAndGlyphs">MONORAIL</text>
 <path d="M-10 205H420V324H-10Z" fill="#1737a1"/><path d="M0 192H410M0 333H410M0 344H410" stroke="#ffdb33" stroke-width="6"/>
 </g>${cutout(2,'translate(17 103) scale(.58) rotate(-8 362 362)')}`
]
const kiosk=`<section class="hx-kiosk" aria-label="At the exposition">${shortcuts.map(([where,jp,name,to],i)=>`<a class="hx-print" href="#${to}" aria-label="${name} — ${where}">
 <svg aria-hidden="true" viewBox="0 0 400 400" class="hx-poster" fill="currentColor">${posters[i]}</svg>
 <div><span>${where}<small lang="ja">${jp}</small></span>${arrow}</div></a>`).join('')}</section>`

const picks=box('highlights','Три маршрута','У посетителя есть всего день. Выбираем между поездкой по кольцу, праздником на площади и образцом с Луны. Важно сохранить различие трёх масштабов — от маленького камня до целого города.',
v('Рекламные полосы','Expo ’70 · Souvenir booklets',worlds+'booklets/index.htm','Красочные обложки, сложенные в стопку, образуют полосы с разными названиями. Каждый наш корешок разделён на место, обещание и действие. Вырезка упирается в края печатной полосы как на узкой вывеске.',trips(0)),
v('Киоск','Shigeo Fukuda · Expo ’70, 1967',J(47),'На плакате Фукуды цветные полосы поворачиваются вокруг общей точки. Повторили это движение в буквах над веером. У астронавта шлем заходит на заголовок, а на соседней афише шрифт наклонён под тем же углом, что и рельс.',kiosk),
v('Почтовая серия','Japan World Exposition · Commemorative issues',stamp,'Почтовая серия держится на постоянной рамке, внутри которой меняется весь сюжет. Номер маршрута занял место номинала. Зубчатая кромка, поля разной ширины и реальные фрагменты кадров дают ощущение коллекции.',trips(2)),
v('На корешке билета','Expo ’70 · Official souvenir map',guide,'Карта превращала разнотипные объекты в индекс. Мы свели его к трём строкам, оставили крупный номер и пункт назначения. У каждой строки своя цветная отрывная часть и круглая выемка на сгибе.',trips(3)),
v('Три круглых окна','Kazumasa Nagai · The Mind, 1966',J(37),'Круг у Нагаи задаёт границу отдельного мира. Три фотографии кадрированы кругами одинакового диаметра. Разная крупность предметов и короткие названия вокруг них превращают одинаковые окна в три масштаба путешествия.',trips(4)))

const text='On 20 November 1969, Alan Bean picked up this piece of basalt at the rim of Head Crater. Now you can see it under glass in the United States Pavilion.'
const visit=`<a class="hx-skip" href="#pav-world" data-house="United States">Visit the U.S. Pavilion ${arrow}</a>`
const moon=box('moon','Экспонат №12055','Почему в огромном павильоне очередь выстроилась к небольшому камню? В разных версиях меняем масштаб рассказа от лунного ландшафта до подписи в музейной витрине. Фотографии NASA позволяют показать именно тот образец.',
v('Из Океана Бурь','Kazumasa Nagai · Growth, 1966',J(37),'В центре листа Нагаи цветные круги растут из яркого ядра. В нашем варианте у концентрических орбит общий центр за горизонтом. Рядом с архивным снимком Луны появляется резкая красная окружность, а в ней витрина с самим экспонатом.',`<section class="hx-lunar hx-la">${ph('n13','The lunar surface, Apollo 12, AS12-49-7197')}<div class="hx-orbit">${ph('n14','The real sample in its display case')}</div><article><small>U.S. PAVILION　 /　月の石</small><h2>A piece of<br><i>the Moon.</i></h2><p>${text}</p>${visit}</article></section>`),
v('Образец в каталоге','Yusaku Kamekura · Exhibition Herbert Bayer',J(7),'У Камэкуры на афише выставки Байера крупный набор спорит с предметом на светлом поле. Увеличили инвентарный номер до размера заголовка, рядом поставили вертикальный снимок NASA. Снизу отделили характеристики тонкими линиями каталога.',`<section class="hx-lunar hx-lb"><article><small>U.S. PAVILION　 /　LUNAR SAMPLE</small><h2>12055</h2><p>${text}</p><div>Origin <b>Ocean of Storms</b></div><div>Mission <b>Apollo 12</b></div><div>Age <b>3.2 billion years</b></div>${visit}</article>${ph('n14','Lunar basalt 12055 in a glass case')}</section>`),
v('Репортаж по кадрам','Expo ’70 · NASA photo essay', nasa,'В архивном очерке камера переходит от общего плана экспозиции к крупному плану образца. На полосе тот же переход разложен по фазам. Сквозная нумерация и чередование белого и чёрного превращают изображения в последовательность.',`<section class="hx-lunar hx-lc"><small>U.S. PAVILION　 /　アメリカ館</small><h2>From the Moon to Osaka</h2><div>${['Head Crater','Under glass','Space gallery','Apollo 12 crew'].map((t,i)=>`<figure>${ph(['n13','n14','n9','n6'][i],t)}<figcaption>0${1+i}　${t}</figcaption></figure>`).join('')}</div><p>${text}</p>${visit}</section>`),
v('Двойная орбита','Shigeo Fukuda · Expo ’70, 1967',J(47),'Фукуда собирает разные знаки из повторов одной формы. Два одинаковых иллюминатора показывают лунную поверхность и музейную витрину. Ниже у них одна подпись, которая сводит два снимка к одному предмету.',`<section class="hx-lunar hx-ld"><div>${ph('n13','On the Moon')}${ph('n14','In Osaka')}</div><article><small>APOLLO 12　 ●　月の石</small><h2>A long way<br>from home.</h2><p>${text}</p>${visit}</article></section>`),
v('Номер с обложки','Graphic Design 20, 1965','https://designreviewed.com/artefacts/graphic-design-20-1965/','Идея журнальной обложки с самостоятельным номером выпуска и свободным отношением между шрифтом и фотографией. Каталожная цифра помещена в угол крупной фотографии. Узкая цветная колонка содержит всю информацию для визита.',`<section class="hx-lunar hx-le">${ph('n9','Space exhibit, United States Pavilion')}<b>12</b><article><small>月の石　  /　 U.S.A.</small><h2>The <br>Apollo <br>story.</h2><p>${text}</p>${visit}</article></section>`))
const bot=i=>`<footer class="os-foot os-ft${i}"><a href="#home">${logo} EXPO’70</a><p>Osaka, Japan <small>日本万国博覧会</small></p><button data-sources>Images & credits</button><a href="#top">Back to top ↑</a></footer>`
export const footer=box('imprint','Выходные данные','Ритмическая точка после длинной страницы. Здесь можно вернуться ко входу, посмотреть источники или подняться наверх.',
v('Почтовый штемпель','Japan World Exposition · Japanese postal issues',stamp,'В почтовой миниатюре силуэт выставки соседствует с мелкой строкой страны. Перевели их в одну линию на тёплой бумаге и оставили цветок как оттиск в начале строки.',bot(0)),
v('Чёрный лак','Expo ’70 · Cooper Hewitt','https://collections.si.edu/search/detail/edanmdm%3Achndm_2009-20-44','Тёмный лист с оранжевой эмблемой работает благодаря ограниченной палитре. Растягиваем слово в тяжёлый нижний регистр и оставляем цветок светиться в тёмной полосе.',bot(1)),
v('Журнальная линейка','Graphic Design 03, 1960','https://designreviewed.com/artefacts/graphic-design-3-1960/','Ритм обложечной строки превращён в строгую типографическую сетку. Жирная горизонталь и короткие информационные столбцы уравновешивают большие изображения над ней.',bot(2)),
v('Сигнальный край','Shigeo Fukuda · Expo ’70, 1967',J(47),'Повтор одного пёстрого модуля, как в геометрической афише Фукуды. Ряд узких наклонных штрихов задаёт край печатной формы, а выходные данные спокойно стоят под ним.',bot(3)),
v('Вкладыш в конверт','Expo ’70 · Souvenir postcards',worlds+'postcards.htm','Композиция взята с оборота открытки. Слева крупная рукописная по интонации подпись города, справа адресная строка и отделённое полем место для марки. Функцию марки выполняет кнопка возврата.',bot(4)))
export const blocks=[hero,picks,moon]
export const sources=[
{name:'Japan World Exposition · Osaka 1970',url:'https://www.expo70-park.jp/languages/english/expo70/',note:'Архив мемориального парка. Сроки и тема выставки.'},
{name:'Emblem · Takeshi Otaka',url:'https://commons.wikimedia.org/wiki/File:Expo70-logo.svg',note:'Исторический знак выставки. Монохромная версия.'},
{name:'NASA · John Uri, Moon Sample Rocks Osaka Expo ’70',url:nasa,note:'Фотографии экспозиции и миссии, в том числе AS12-49-7197 и S70-29255. Образец 12055, Apollo 12. Изображения уменьшены и переведены в WebP.'},
{name:'Osaka Style · ホステスの制服',url:'https://osaka.style/news/4095/2-222/',note:'Визуальный источник униформы гидов. Портрет на главной, панорама с поездом и три вырезки созданы с помощью ИИ. Это авторские иллюстрации.'},
{name:'Japanese graphic designers · poster collection',url:J(1),note:'Печатный каталог Free Edge. В каждой заметке указан соответствующий лист.'},
{name:'Instrument Serif, Archivo, Archivo Black, Bodoni Moda, Noto Sans JP',url:'https://openfontlicense.org/',note:'Локальные шрифты. SIL Open Font License.'}]
