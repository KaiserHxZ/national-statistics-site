// Routing and controls for Angka Nusantara. Hash routes, one job each:
//   #/                     overview
//   #/population            population
//   #/economy              economy
//   #/people               health and schooling
//   #/provinces            ranked, searchable provinces (query kept in the hash)
//   #/province/<slug>       one province
//   #/explorer             data explorer, indicator in the hash
//   #/explorer/<key>       one indicator
//   #/sources              sources and method
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture. Forms re-render
// through the router so the address bar always says where you are.

import { PROVINCES, SERIES } from './data.js';
import { explorerPage, missingPage, overview, peoplePage, economyPage, populationPage, provincePage, provincesPage, sourcesPage } from './views.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-nav]')];

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, query] = raw.split('?');
  const parts = path.split('/').filter(Boolean);
  return { parts, params: new URLSearchParams(query || '') };
}

function setActiveNav(parts) {
  const section = parts[0] || '';
  const key = section === 'province' ? 'provinces' : section;
  navLinks.forEach((a) => {
    const on = a.dataset.nav === key || (key === '' && a.dataset.nav === 'home');
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

function render() {
  window.__shotReady = false;
  const { parts, params } = parseHash();
  setActiveNav(parts);
  let html;
  let title = 'Angka Nusantara — Indonesia in numbers';
  if (parts.length === 0) {
    html = overview();
    title = 'Angka Nusantara — Indonesia in numbers';
  } else if (parts[0] === 'population') {
    html = populationPage();
    title = 'Population | Angka Nusantara';
  } else if (parts[0] === 'economy') {
    html = economyPage();
    title = 'Economy | Angka Nusantara';
  } else if (parts[0] === 'people') {
    html = peoplePage();
    title = 'People: health and schooling | Angka Nusantara';
  } else if (parts[0] === 'provinces') {
    html = provincesPage(params.get('q') || '', params.get('island') || 'All');
    title = 'Provinces | Angka Nusantara';
  } else if (parts[0] === 'province' && parts[1]) {
    const found = PROVINCES.find((p) => p.slug === decodeURIComponent(parts[1]));
    html = found ? provincePage(found) : missingPage();
    title = found ? `${found.name} | Angka Nusantara` : 'Not found | Angka Nusantara';
  } else if (parts[0] === 'explorer') {
    const key = parts[1] && SERIES[parts[1]] ? parts[1] : 'population';
    html = explorerPage(key);
    title = `${SERIES[key].label} | Data explorer | Angka Nusantara`;
  } else if (parts[0] === 'sources') {
    html = sourcesPage();
    title = 'Sources and method | Angka Nusantara';
  } else {
    html = missingPage();
    title = 'Not found | Angka Nusantara';
  }
  document.title = title;
  app.innerHTML = html;
  wireControls();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireControls() {
  const provinceForm = document.getElementById('province-controls');
  if (provinceForm) {
    provinceForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const q = document.getElementById('province-search').value.trim();
      const island = document.getElementById('province-island').value;
      const query = new URLSearchParams();
      if (q) query.set('q', q);
      if (island && island !== 'All') query.set('island', island);
      const suffix = query.toString() ? `?${query.toString()}` : '';
      location.hash = `#/provinces${suffix}`;
    });
  }
  const explorerForm = document.getElementById('explorer-controls');
  if (explorerForm) {
    explorerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const key = document.getElementById('explorer-select').value;
      location.hash = `#/explorer/${key}`;
    });
  }
}

window.addEventListener('hashchange', render);
render();
