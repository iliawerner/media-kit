// Old sponsor links used a fragment on the main page.
if (location.hash === '#packages') location.replace('/media-kit' + location.search + '#packages');
const studio = document.querySelector('.choice');
const preview = studio.querySelector('video');
const canPreview = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
function stop() {
  preview.classList.remove('playing');
  preview.pause();
}
studio.addEventListener('pointerenter', event => {
  if (event.pointerType !== 'mouse' || !canPreview.matches || navigator.connection?.saveData) return;
  preview.play().catch(() => {});
});
preview.addEventListener('playing', () => {
  if (document.hidden || !studio.matches(':hover') || !canPreview.matches) return stop();
  preview.classList.add('playing');
});
studio.addEventListener('pointerleave', stop);
studio.addEventListener('pointercancel', stop);
window.addEventListener('blur', stop);
document.addEventListener('visibilitychange', stop);
canPreview.addEventListener?.('change', stop);
