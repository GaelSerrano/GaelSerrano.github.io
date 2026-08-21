const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());

const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('nav-menu');

function setMenu(open) {
  if (!toggle || !menu) return;
  menu.classList.toggle('is-open', open);
  document.body.classList.toggle('nav-open', open);
  toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    setMenu(!menu.classList.contains('is-open'));
  });
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });
}
