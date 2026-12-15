// Toggle the mobile navigation and expose its state to assistive technology.
const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#site-menu');
if (toggle && menu) {
  document.documentElement.classList.add('js-ready');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });
}
// Replay the blog animation without starting motion automatically.
const play = document.querySelector('#play-demo');
const square = document.querySelector('.demo-square');
if (play && square) {
  play.addEventListener('click', () => {
    square.classList.remove('playing');
    void square.offsetWidth;
    square.classList.add('playing');
  });
}
