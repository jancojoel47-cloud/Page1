const hamburguer = document.querySelector('.hamburguer');
const menu = document.querySelector('.menu-navegation');

hamburguer.addEventListener('click', () => {
  menu.classList.toggle('spread');
});

window.addEventListener('click', e => {
  if (
    menu.classList.contains('spread') &&
    !menu.contains(e.target) &&
    e.target !== hamburguer
  ) {
    menu.classList.remove('spread');
  }
});