document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }

  const themeButton = document.querySelector('.theme-toggle');
  if (themeButton) {
    if (localStorage.getItem('polimade-theme') === 'light') document.body.classList.add('light-mode');
    themeButton.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      localStorage.setItem('polimade-theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
    });
  }

  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  const filterButtons = document.querySelectorAll('.filter-button');
  const projects = document.querySelectorAll('.project-card');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
    });
    projects.forEach(project => {
      project.hidden = filter !== 'all' && project.dataset.category !== filter;
    });
  }));

  const form = document.querySelector('#contactForm');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = encodeURIComponent('Správa z webu Polimade: ' + data.get('subject'));
    const body = encodeURIComponent(
      'Meno: ' + data.get('name') + '\\n' +
      'E-mail: ' + data.get('email') + '\\n' +
      'Oblasť: ' + data.get('subject') + '\\n\\n' +
      data.get('message')
    );
    window.location.href = 'mailto:info@polimade.sk?subject=' + subject + '&body=' + body;
    document.querySelector('#formHint').textContent = 'Otvára sa váš e-mailový program. Pred zverejnením nahraďte adresu info@polimade.sk vlastnou adresou.';
  });
});