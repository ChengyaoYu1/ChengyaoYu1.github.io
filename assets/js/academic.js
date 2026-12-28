(() => {
  'use strict';
  const root = document.documentElement;
  const menu = document.getElementById('menu');
  const nav = document.getElementById('navigation');
  const theme = document.getElementById('theme');
  const progress = document.getElementById('progress');
  const themeOrder = ['system', 'light', 'dark'];

  function labelTheme() {
    const current = root.dataset.theme || 'system';
    const next = themeOrder[(themeOrder.indexOf(current) + 1) % themeOrder.length];
    theme.title = `Theme is ${current}. Switch to ${next} theme`;
    theme.setAttribute('aria-label', theme.title);
    return next;
  }
  labelTheme();
  theme.addEventListener('click', () => {
    const next = labelTheme();
    if (next === 'system') delete root.dataset.theme;
    else root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    labelTheme();
  });

  const isOpen = () => menu.getAttribute('aria-expanded') === 'true';
  const closeMenu = () => menu.setAttribute('aria-expanded', 'false');
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(!isOpen())));
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('click', e => { if (!e.target.closest('nav')) closeMenu(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen()) { closeMenu(); menu.focus(); }
  });
  window.matchMedia('(min-width: 576px)').addEventListener('change', closeMenu);

  function updateProgress() {
    const length = root.scrollHeight - root.clientHeight;
    const ratio = length > 0 ? Math.min(1, Math.max(0, window.scrollY / length)) : 0;
    progress.style.transform = `scaleX(${ratio})`;
  }
  window.addEventListener('scroll', updateProgress, {passive: true});
  window.addEventListener('resize', updateProgress);
  if (window.ResizeObserver) new ResizeObserver(updateProgress).observe(document.body);
  updateProgress();

  // Start with the complete server-rendered list for reading without JavaScript.
  const foldouts = new Map();
  for (const row of document.querySelectorAll('.bibliography li')) {
    const authors = row.querySelector('.authors');
    const names = Array.from(authors.querySelectorAll('span'), el => el.textContent);
    const visibleCount = Math.max(5, names.findIndex(n => n.includes('Chengyao Yu')) + 1);
    if (names.length <= visibleCount) continue;
    const remaining = names.slice(visibleCount);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'more-authors';
    const label = `${remaining.length} more author${remaining.length === 1 ? '' : 's'}`;
    const extra = remaining.length > 1
      ? remaining.slice(0, -1).join(', ') + (remaining.length > 2 ? ', and ' : ' and ') + remaining[remaining.length - 1]
      : remaining[0];
    const separator = document.createTextNode(', and ');
    function showAll(expanded) {
      separator.data = expanded && remaining.length > 1 ? ', ' : ', and ';
      button.textContent = expanded ? extra : label;
      button.setAttribute('aria-expanded', String(expanded));
      button.title = expanded ? 'Collapse author list' : 'Show all authors';
    }
    button.addEventListener('click', () => showAll(button.getAttribute('aria-expanded') !== 'true'));
    const last = authors.children[visibleCount - 1];
    while (last.nextSibling) last.nextSibling.remove();
    authors.append(separator, button);
    showAll(false);
    foldouts.set(row, { extra, showAll });
  }

  const input = document.getElementById('bibsearch');
  if (!input) return;
  const status = document.getElementById('results');
  const years = Array.from(document.querySelectorAll('.year'));
  const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
  const rows = Array.from(document.querySelectorAll('.year li'), el => {
    const fields = ['h3', '.authors', '.venue'].map(s => el.querySelector(s).textContent);
    const fold = foldouts.get(el);
    if (fold) fields.push(fold.extra);
    fields.push(el.querySelector('.paper').dataset.year);
    return { el, text: normalize(fields.join(' ')), fold };
  });

  function filter() {
    const query = normalize(input.value);
    const terms = query.split(' ');
    const ranges = [];
    let count = 0;
    for (const {el, text, fold} of rows) {
      el.hidden = !terms.every(term => text.includes(term));
      if (fold) fold.showAll(Boolean(query && terms.some(term => normalize(fold.extra).includes(term))));
      if (el.hidden) continue;
      count++;
      if (!query || !window.CSS?.highlights) continue;
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        const line = node.data.toLowerCase();
        for (const term of terms) {
          for (let i = line.indexOf(term); i !== -1; i = line.indexOf(term, i + term.length)) {
            const range = new Range();
            range.setStart(node, i);
            range.setEnd(node, i + term.length);
            ranges.push(range);
          }
        }
      }
    }
    for (const year of years) year.hidden = !year.querySelector('li:not([hidden])');
    status.classList.toggle('visually-hidden', count !== 0);
    status.textContent = count ? `${count} publication${count === 1 ? '' : 's'}` : 'No publications found. Try another author, title, venue, or year.';
    if (window.CSS?.highlights) CSS.highlights.set('search-results', new Highlight(...ranges));
    updateProgress();
  }
  function readHash() {
    const hash = location.hash.slice(1);
    if (hash === 'main') return;
    try { input.value = decodeURIComponent(hash); } catch { input.value = hash; }
    filter();
  }
  input.addEventListener('input', filter);
  window.addEventListener('hashchange', readHash);
  readHash();
})();
