/* Space Memory journey scroll FX */
(function(){if(window.__SM_JOURNEY_LOADED__)return;window.__SM_JOURNEY_LOADED__=true;

const craft = document.getElementById('sm-craft');
const breakupScene = document.getElementById('sm-breakupScene');

function checkBreakup() {
  const rect = breakupScene.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.75 && rect.bottom > 0) breakupScene.classList.add('breakup-active');
}
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  craft.style.transform = `translateY(${Math.cos(y * 0.004) * 20}px) rotate(${Math.sin(y * 0.005) * 12}deg)`;
  checkBreakup();
});
checkBreakup();

})();
