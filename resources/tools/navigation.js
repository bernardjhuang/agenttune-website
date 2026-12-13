(() => {
  const nav = document.querySelector('.nav');
  const toggle = nav?.querySelector('.nav-menu');
  if (!toggle) return;
  const links = nav.querySelector('.nav-links');
  const tools = nav.querySelector('.nav-tools');
  const small = matchMedia('(max-width: 960px)');
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  function menu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
    if (!open) tools.open = false;
  }
  nav.classList.add('interactive');
  toggle.addEventListener('click', () => menu(!isOpen()));
  small.addEventListener('change', () => menu(false));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (tools.open) {
      tools.open = false;
      tools.querySelector('summary').focus();
    } else if (isOpen()) {
      menu(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', e => {
    if (!tools.contains(e.target)) tools.open = false;
    if (!toggle.contains(e.target) && (!links.contains(e.target) || e.target.closest('a'))) menu(false);
  });
  document.addEventListener('focusin', e => {
    if (!tools.contains(e.target)) tools.open = false;
    if (!links.contains(e.target) && !toggle.contains(e.target)) menu(false);
  });
})();
