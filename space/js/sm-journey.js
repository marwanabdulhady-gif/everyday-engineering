/* Space Memory journey scroll FX */
(function(){if(window.__SM_JOURNEY_LOADED__)return;window.__SM_JOURNEY_LOADED__=true;

const craft = document.getElementById('sm-craft');
const breakupScene = document.getElementById('sm-breakupScene');

/* v6.2 · the scene is display:none until its page is routed in, so the
   load-time rect is all zeros, the old check failed, and the eight pieces
   stayed collapsed until the visitor happened to scroll — which on a phone
   they never do, because the scene already fills the screen. Watch the
   element itself instead: it also covers opening #journey as a deep link. */
function reveal() { if (breakupScene) breakupScene.classList.add('breakup-active'); }
function checkBreakup() {
  if (!breakupScene) return;
  const rect = breakupScene.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.75 && rect.bottom > 0) reveal();
}

if (breakupScene) {
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { reveal(); io.disconnect(); } });
    }, { threshold: 0.15 });
    io.observe(breakupScene);
  }
  window.addEventListener('hashchange', () => setTimeout(checkBreakup, 120));
}

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (craft) craft.style.transform = `translateY(${Math.cos(y * 0.004) * 20}px) rotate(${Math.sin(y * 0.005) * 12}deg)`;
  checkBreakup();
}, { passive: true });
checkBreakup();

})();
