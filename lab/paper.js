{
  const { logo, heading, card, films } = window.DL;
  const main = document.querySelector('main');
  const repeat = (n, print) => Array.from({length:n}, (_,i) => print(i)).join('');

  // Two print marks, one for motion and one for distribution.
  const marks = [
    `<g fill="currentColor">${repeat(15, i =>
      `<path d="M45 5h14L54 33l-6 5Z" transform="rotate(${24*i} 50 50)"/>`)}
     </g><circle cx="50" cy="50" r="8" fill="#f64d20"/>`,
    `<g transform="rotate(-28 50 50)" stroke="currentColor" fill="none" stroke-width="2.1">
      <circle cx="50" cy="50" r="46"/>
      <path d="M4 50h92M50 4v92M10 27q40 13 80 0M10 73q40-13 80 0M24 12q26 7 52 0M24 88q26-7 52 0"/>
      <ellipse cx="50" cy="50" rx="17" ry="46"/><ellipse cx="50" cy="50" rx="34" ry="46"/>
    </g>`
  ];

  // The long wire behind the page is occluded under the top edge.
  const wire = `<svg class="wire" aria-hidden="true" viewBox="0 0 46 116">
    <defs>
      <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#fcfcf9"/><stop offset=".05" stop-color="#616565"/>
        <stop offset=".14" stop-color="#fcffff"/><stop offset=".48" stop-color="#e5e8ec"/>
        <stop offset=".82" stop-color="#696c75"/><stop offset=".93" stop-color="white"/>
        <stop offset="1" stop-color="#6b6c72"/>
      </linearGradient>
      <path id="strand" d="M40 19a17 17 0 0 0-34 0v74c0 21 27 21 27 0V32a10 10 0 0 0-20 0v48"/>
    </defs>
    <g fill="none" stroke-linecap="round">
      <use href="#strand" stroke="#323336" stroke-width="4"/>
      <use href="#strand" stroke="url(#steel)" stroke-width="2.6" x="-.45"/>
      <use href="#strand" stroke="#fff" stroke-opacity=".57" stroke-width=".8" x="-.85"/>
    </g></svg>`;

  function page(n) {
    const frames = repeat(4, j => {
      const i = 4*n+j;
      return `<figure>${card(i)}<figcaption>${films[i].stat}</figcaption></figure>`;
    });
    return `<section class="leaf ${n ? 'vellum' : 'stock'}" aria-label="${n ? 'Popular videos' : 'Studio films'}">
        <div class="printing">
          <div class="slug" aria-hidden="true"><span>DL — 0${n+1}</span> ${n ? 'Channel' : 'Production'}</div>
          ${heading(n)}
          <svg class="press-mark" aria-hidden="true" viewBox="0 0 100 100">${marks[n]}</svg>
          <div class="proofs">${frames}</div>
        </div>
        ${n ? wire : '<i class="tab" aria-hidden="true"></i>'}
      </section>`;
  }
  main.innerHTML = `<div class="desk">${logo}${page(0)}${page(1)}</div>`;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(hover:hover) and (pointer:fine)');
  const pages = main.querySelectorAll('.leaf');
  pages.forEach(el => {
    el.addEventListener('pointermove', e => {
      if (!hover.matches || reduce.matches) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX-r.left)/r.width-.5;
      const y = (e.clientY-r.top)/r.height-.5;
      el.style.setProperty('--ry', `${-x*6}deg`);
      el.style.setProperty('--rx', `${y*5}deg`);
      el.style.setProperty('--shine', `${50+x*95}%`);
    });
    // Keep native modified clicks and browser history. The chosen sheet fills
    // the viewport in the brief interval before the destination opens.
    const link = el.querySelector('.destination');
    link.addEventListener('click', e => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || reduce.matches || !el.animate) return;
      e.preventDefault();
      if (el.classList.contains('opening')) return;
      const bounds = el.getBoundingClientRect();
      const dx = (innerWidth-bounds.width)/2 - bounds.left;
      const dy = (innerHeight-bounds.height)/2 - bounds.top;
      const scale = Math.max(innerWidth/el.offsetWidth,innerHeight/el.offsetHeight)*1.08;
      el.classList.add('opening');
      el.animate([{transform:getComputedStyle(el).transform},
        {transform:`translate(${dx}px,${dy}px) scale(${scale})`}],
        {duration:405,easing:'cubic-bezier(.58,0,.16,1)',fill:'forwards'}
      ).onfinish = () => location.assign(link.href);
    });
  });
  window.addEventListener('pageshow', () => {
    for (const page of pages) {
      if (!page.classList.contains('opening')) continue;
      page.getAnimations().forEach(a => a.cancel());
      page.classList.remove('opening');
    }
  });
}
