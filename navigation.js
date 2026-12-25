// Navigation uses ordinary links. JavaScript enhances the mobile menu.
(() => {
  const menu = document.querySelector('#toggle');
  const links = document.querySelector('#links');
  const main = document.querySelector('main');
  const narrow = matchMedia('(max-width: 840px)');
  const labels = {home:'Theoretical Physics',research:'Research',program:'Research Program',papers:'Selected Publications',cv:'Academic Background'};
  const setMenu = open => {
    menu.setAttribute('aria-expanded', String(open));
    links.classList.toggle('open',open);
  };
  menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && links.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  for (const evt of ['click','focusin']) document.addEventListener(evt, e => {
    if (!e.target.closest('nav')) setMenu(false);
  });
  narrow.addEventListener('change', () => setMenu(false));

  links.addEventListener('click', () => setMenu(false));
  document.documentElement.classList.add('js');
  const legacy = {research:'research.html', program:'research-program.html', papers:'publications.html', cv:'about.html', contact:'contact.html'};
  const papers = [...document.querySelectorAll('.paper')];
  const filters = document.querySelector('.filters');
  function filterBy(key) {
    if (!filters) return;
    for (const btn of filters.querySelectorAll('button')) btn.setAttribute('aria-pressed', String(btn.dataset.key === key));
    papers.forEach(item => item.hidden = key !== 'all' && !item.dataset.groups.split(' ').includes(key));
    document.querySelector('.result').textContent = papers.filter(item => !item.hidden).length + ' papers';
  }
  if (filters) {
    filters.hidden = false;
    filters.addEventListener('click', e => {
      if (e.target.dataset.key) filterBy(e.target.dataset.key);
    });
  }
  function sync() {
    const key = location.hash.slice(1);
    const paper = /^paper(2021|[0-6])$/.test(key);
    if (document.body.hasAttribute('data-index')) {
      if (Object.hasOwn(legacy,key)) return location.replace(legacy[key]);
      if (paper) return location.replace('publications.html#'+key);
    }
    const target = document.getElementById(key);
    if (key === 'papers') filterBy('all');
    if (paper && target) {
      filterBy('all');
      target.querySelector('details').open = true;
      target.focus({preventScroll:true});
      target.scrollIntoView();
    }
    if (document.body.hasAttribute('data-preview')) {
      const current = target?.closest('.view')?.id || 'home';
      for (const a of links.children) {
        if (a.hash === '#'+current) a.setAttribute('aria-current','page');
        else a.removeAttribute('aria-current');
      }
      document.title = 'Rommel Guerrero — ' + (labels[current] || 'Contact');
      if (!paper && key !== 'content') {
        window.scrollTo(0,0);
        if (key) main.focus({preventScroll:true});
      }
    }
  }
  window.addEventListener('hashchange',sync);
  sync();
})();
