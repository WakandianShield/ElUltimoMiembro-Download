const menu = document.getElementById('menuToggle');
const nav = document.getElementById('mainNavigation');
if (menu && nav) {
  const set = (open) => {
    menu.classList.toggle('active', open);
    nav.classList.toggle('active', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Cerrar menu' : 'Abrir menu');
  };
  menu.addEventListener('click', () => set(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => { if (event.target.closest('a')) set(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { set(false); menu.focus(); }
  });
}
