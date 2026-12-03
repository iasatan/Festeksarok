(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('js');

  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  const links = [...nav.querySelectorAll('a')];
  const toTop = document.querySelector('.to-top');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Mobile menu
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menü bezárása' : 'Menü megnyitása');
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  links.forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', () => setMenu(false));

  // Smooth scroll (respects reduced motion)
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const target = id.length > 1 ? document.querySelector(id) : null;
      if (id === '#top') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      } else if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
        history.replaceState(null, '', id);
      }
    });
  });

  // Active menu item
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const updateActive = () => {
    const y = window.scrollY + header.offsetHeight + 120;
    let current = null;
    sections.forEach((s) => { if (s.offsetTop <= y) current = s; });
    links.forEach((a) => {
      const on = current && a.getAttribute('href') === '#' + current.id;
      a.classList.toggle('active', Boolean(on));
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  };

  // Back to top visibility
  const onScroll = () => {
    updateActive();
    toTop.classList.toggle('show', window.scrollY > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scroll reveal
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('visible'));
  }

  // Swatches
  const palette = [
    ['Napfény', '#F5C542'], ['Korall', '#E96F51'], ['Türkiz', '#347C78'], ['Sötétzöld', '#344B40'],
    ['Vanília', '#F2D9A0'], ['Barack', '#F2A98F'], ['Menta', '#9CCFB8'], ['Zsálya', '#8FA89A'],
    ['Rózsa', '#E8B4C0'], ['Égkék', '#6B8FD1'], ['Homok', '#C9BFB0'], ['Krém', '#F8F5EC']
  ];
  const wrap = document.getElementById('swatches');
  const label = document.getElementById('swatch-name');
  const panel = wrap && wrap.closest('.swatch-panel');
  palette.forEach(([name, hex], i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'swatch';
    b.style.background = hex;
    b.setAttribute('aria-label', name);
    b.setAttribute('aria-pressed', String(i === 0));
    b.addEventListener('click', () => {
      wrap.querySelectorAll('.swatch').forEach((s) => s.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      label.textContent = name;
      panel.style.borderTop = `10px solid ${hex}`;
    });
    wrap.appendChild(b);
  });
  panel.style.borderTop = `10px solid ${palette[0][1]}`;

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
