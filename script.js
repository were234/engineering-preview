const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    if (open) closeMenu();
    else { toggle.setAttribute('aria-expanded', 'true'); nav.classList.add('is-open'); }
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
}

const floatTop = document.querySelector('.float-top');
const floatContact = document.querySelector('.float-contact');
const quickPanel = document.querySelector('.quick-panel');
const floatActions = document.querySelector('.floating-actions');
if (floatTop) {
  const updateTop = () => {
    const hero = document.querySelector('.hero, .case-hero');
    const threshold = hero ? Math.min(hero.offsetHeight, window.innerHeight * 0.85) : window.innerHeight * 0.75;
    floatTop.hidden = window.scrollY < threshold;
  };
  window.addEventListener('scroll', updateTop, {passive:true});
  window.addEventListener('resize', updateTop);
  updateTop();
  floatTop.addEventListener('click', () => window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
}
if (floatContact && quickPanel && floatActions) {
  const closeQuick = () => {quickPanel.hidden = true; floatContact.setAttribute('aria-expanded','false');};
  floatContact.addEventListener('click', () => {
    if (!quickPanel.hidden) closeQuick();
    else {quickPanel.hidden=false; floatContact.setAttribute('aria-expanded','true');}
  });
  document.addEventListener('click', e => {if (!floatActions.contains(e.target)) closeQuick();});
  document.addEventListener('keydown', e => {if (e.key==='Escape' && !quickPanel.hidden) {closeQuick();floatContact.focus();}});
  quickPanel.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeQuick));
}
