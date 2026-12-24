const menu = document.getElementById('menu'), menuDugme = document.querySelector('.ust button');
menuDugme.addEventListener('click', () => menuDugme.setAttribute('aria-expanded', menu.classList.toggle('acik')));
