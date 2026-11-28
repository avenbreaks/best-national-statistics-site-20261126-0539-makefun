// NusaStat router: hash routes, one page per section, no network.
//
//   #/              dashboard
//   #/population    population
//   #/economy       economy
//   #/prices        prices
//   #/labour        jobs and poverty
//   #/about         about the site
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { SERIES } from './data.js';
import { barChart } from './charts.js';
import { about, economy, home, labour, missing, population, prices } from './views.js';

const app = document.getElementById('app');
const TITLES = {
  '': 'NusaStat — Indonesia in numbers',
  population: 'Population | NusaStat',
  economy: 'Economy | NusaStat',
  prices: 'Prices | NusaStat',
  labour: 'Jobs & poverty | NusaStat',
  about: 'About | NusaStat',
};

const PAGES = { '': home, population, economy, prices, labour, about };

// The dashboard's chart switcher: growth or inflation, both real series.
function wireHome() {
  const box = document.getElementById('home-chart');
  if (!box) return;
  document.querySelectorAll('.chart-switch button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chart-switch button').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const series = SERIES[btn.dataset.chart];
      box.innerHTML = barChart({ ...series, color: btn.dataset.chart === 'growth' ? '#0f766e' : '#b45309' });
    });
  });
}

// The provinces table: live search and sorting by column.
function wirePopulation() {
  const search = document.getElementById('prov-search');
  const table = document.getElementById('prov-table');
  if (!search || !table) return;
  const body = table.querySelector('tbody');
  const rows = [...body.querySelectorAll('tr')];
  const original = rows.map((r) => r.outerHTML);

  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    rows.forEach((r) => {
      r.style.display = r.dataset.name.includes(q) ? '' : 'none';
    });
  });

  let dir = 1;
  table.querySelectorAll('th button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      dir = btn.dataset.dir === 'asc' ? -1 : 1;
      btn.dataset.dir = dir === 1 ? 'asc' : 'desc';
      const sorted = [...rows].sort((a, b) => {
        const cells = (r) => [...r.querySelectorAll('td')].map((c) => c.textContent.trim());
        const av = cells(a);
        const bv = cells(b);
        const idx = { rank: 0, name: 1, capital: 2, pop: 3 }[key];
        if (key === 'pop' || key === 'rank') return (Number(av[idx]) - Number(bv[idx])) * dir;
        return av[idx].localeCompare(bv[idx]) * dir;
      });
      body.innerHTML = '';
      sorted.forEach((r) => body.appendChild(r));
    });
  });
  // Keep the original order available: sorting never mutates the data.
  void original;
}

function render() {
  window.__shotReady = false;
  const route = (location.hash.match(/^#\/([a-z-]+)/) || [])[1] || '';
  const page = PAGES[route] || missing;
  document.title = TITLES[route] || 'Page not found | NusaStat';
  app.innerHTML = page();
  if (route === '') wireHome();
  if (route === 'population') wirePopulation();
  document.querySelectorAll('header nav a').forEach((a) => {
    a.classList.toggle('current', a.getAttribute('href') === `#/${route}`);
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
