
// =====================================
// MENU MOBILE
// =====================================

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');

if (menuButton && navigation) {

  menuButton.addEventListener('click', () => {

    const isOpen = navigation.classList.toggle('open');

    menuButton.setAttribute(
      'aria-expanded',
      String(isOpen)
    );

    menuButton.querySelector('span').textContent =
      isOpen ? '×' : '☰';

  });

  // Fermeture du menu après un clic sur un lien

  navigation.querySelectorAll('a').forEach((link) => {

    link.addEventListener('click', () => {

      navigation.classList.remove('open');

      menuButton.setAttribute(
        'aria-expanded',
        'false'
      );

      menuButton.querySelector('span').textContent = '☰';

    });

  });

}

// =====================================
// ANNÉE AUTOMATIQUE DU FOOTER
// =====================================

document.querySelector('#year').textContent =
  new Date().getFullYear();
