// HTML for each page, built from the figures in data.js. Every value is
// escaped before it goes into the page, and every figure is shown with its
// source and year, so a reader can check it.

import { AGE_GROUPS, INDICATORS, PROVINCES, RELEASES, SECTORS, SERIES, WELFARE } from './data.js';
import { barChart, hbarChart, lineChart } from './charts.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function sourceLine(source) {
  return `<p class="source">Source: ${escape(source)}</p>`;
}

function indicatorCard(ind) {
  return `<article class="card">
    <h3>${escape(ind.label)}</h3>
    <p class="big">${escape(ind.value)} <span>${escape(ind.unit)}</span></p>
    <p class="meta">${escape(ind.year)} &middot; ${escape(ind.source)}</p>
    <p class="note">${escape(ind.note)}</p>
  </article>`;
}

// Release sections point at the site's real routes: Poverty and Labour
// live on the jobs page, Trade on the economy page.
const SECTION_ROUTES = { population: 'population', economy: 'economy', prices: 'prices', labour: 'labour', poverty: 'labour', trade: 'economy' };

export function home() {
  const cards = INDICATORS.map(indicatorCard).join('');
  const releases = RELEASES.map(
    (r) => `<li><span class="rel-date">${escape(r.date)}</span> <a href="#/${SECTION_ROUTES[r.section.toLowerCase()] ?? ''}">${escape(r.title)}</a></li>`,
  ).join('');
  return `<section class="hero">
    <p class="eyebrow">Indonesia &middot; Official statistics, 2020&ndash;2024</p>
    <h1>One place for Indonesia&rsquo;s numbers</h1>
    <p class="lede">Population, the economy, prices, jobs and poverty &mdash; the headline
    figures a reader needs, each with its source and year, and the series behind them.</p>
    <nav class="quick">
      <a href="#/population">Population</a>
      <a href="#/economy">Economy</a>
      <a href="#/prices">Prices</a>
      <a href="#/labour">Jobs &amp; poverty</a>
    </nav>
  </section>
  <h2>Headline indicators</h2>
  <div class="grid">${cards}</div>
  <div class="split">
    <section class="panel">
      <h2>How fast the economy grew</h2>
      <div class="chart-switch">
        <button data-chart="growth" class="active" type="button">Growth, %</button>
        <button data-chart="inflation" type="button">Inflation, %</button>
      </div>
      <div id="home-chart">${barChart({ ...SERIES.growth, color: '#0f766e' })}</div>
      ${sourceLine(SERIES.growth.source)}
    </section>
    <section class="panel">
      <h2>Population keeps growing</h2>
      ${lineChart({ ...SERIES.population, color: '#b45309' })}
      ${sourceLine(SERIES.population.source)}
    </section>
  </div>
  <section class="panel">
    <h2>Latest releases</h2>
    <ul class="releases">${releases}</ul>
  </section>`;
}

export function population() {
  const rows = PROVINCES.map(
    (p, i) => `<tr data-name="${escape(p.name.toLowerCase())}">
      <td>${i + 1}</td><td>${escape(p.name)}</td><td>${escape(p.capital)}</td>
      <td class="num">${p.pop.toFixed(2)}</td></tr>`,
  ).join('');
  return `<p class="crumb"><a href="#/">&larr; Home</a></p>
  <h1>Population</h1>
  <p class="lede">281.6 million people at mid-2024, up from 270.2 million at the 2020 census.
  Java is home to more than half of them.</p>
  <div class="split">
    <section class="panel">
      <h2>Population, 2020&ndash;2024</h2>
      ${lineChart({ ...SERIES.population, color: '#0f766e' })}
      ${sourceLine(SERIES.population.source)}
    </section>
    <section class="panel">
      <h2>Who lives here</h2>
      ${hbarChart({ items: AGE_GROUPS, valueKey: 'share', labelKey: 'group', unit: '%' })}
      ${sourceLine('BPS population projection, 2024')}
    </section>
  </div>
  <section class="panel">
    <h2>Ten largest provinces</h2>
    <p class="hint">Type to filter the table, or click a column heading to sort it.</p>
    <label class="search">Search provinces
      <input id="prov-search" type="search" placeholder="e.g. Java" autocomplete="off">
    </label>
    <table id="prov-table">
      <thead><tr>
        <th><button type="button" data-sort="rank">#</button></th>
        <th><button type="button" data-sort="name">Province</button></th>
        <th><button type="button" data-sort="capital">Capital</button></th>
        <th><button type="button" data-sort="pop">Population, millions</button></th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
    ${sourceLine('BPS, mid-2024 estimates')}
  </section>`;
}

export function economy() {
  const sectors = SECTORS.map(
    (s) => `<tr><td>${escape(s.name)}</td><td class="num">${s.share.toFixed(1)}</td></tr>`,
  ).join('');
  return `<p class="crumb"><a href="#/">&larr; Home</a></p>
  <h1>Economy</h1>
  <p class="lede">GDP reached Rp22,139 trillion in 2024 and grew 5.03%. Exports of goods
  were US$264.70 billion, against US$233.66 billion of imports.</p>
  <div class="split">
    <section class="panel">
      <h2>Real GDP growth, 2020&ndash;2024</h2>
      ${barChart({ ...SERIES.growth, color: '#0f766e' })}
      ${sourceLine(SERIES.growth.source)}
    </section>
    <section class="panel">
      <h2>GDP at current prices</h2>
      ${barChart({ ...SERIES.gdpNominal, color: '#b45309' })}
      ${sourceLine(SERIES.gdpNominal.source)}
    </section>
  </div>
  <div class="split">
    <section class="panel">
      <h2>Exports of goods, 2020&ndash;2024</h2>
      ${barChart({ ...SERIES.exports, color: '#0f766e' })}
      ${sourceLine(SERIES.exports.source)}
    </section>
    <section class="panel">
      <h2>What the economy is made of</h2>
      <table>
        <thead><tr><th>Sector</th><th>Share of GDP, %</th></tr></thead>
        <tbody>${sectors}</tbody>
      </table>
      ${sourceLine('BPS, national accounts, 2024')}
    </section>
  </div>`;
}

export function prices() {
  const rows = SERIES.inflation.years.map(
    (y, i) => `<tr><td>${y}</td><td class="num">${SERIES.inflation.values[i].toFixed(2)}</td></tr>`,
  ).join('');
  return `<p class="crumb"><a href="#/">&larr; Home</a></p>
  <h1>Prices</h1>
  <p class="lede">Consumer prices rose 1.57% in the year to December 2024, the slowest
  December reading in the series &mdash; after 5.51% at the end of 2022.</p>
  <div class="split">
    <section class="panel">
      <h2>Inflation, 2020&ndash;2024</h2>
      ${barChart({ ...SERIES.inflation, color: '#b45309' })}
      ${sourceLine(SERIES.inflation.source)}
    </section>
    <section class="panel">
      <h2>December inflation by year</h2>
      <table>
        <thead><tr><th>Year</th><th>Inflation, % year on year</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      ${sourceLine('BPS, consumer price survey')}
    </section>
  </div>`;
}

export function labour() {
  const welfare = WELFARE.map(
    (w) => `<tr><td>${escape(w.label)}</td><td class="num">${escape(w.value)} ${escape(w.unit)}</td><td>${escape(w.source)}</td></tr>`,
  ).join('');
  return `<p class="crumb"><a href="#/">&larr; Home</a></p>
  <h1>Jobs &amp; poverty</h1>
  <p class="lede">Open unemployment fell to 4.91% in August 2024 and the poverty rate to
  8.57% in September 2024 &mdash; both the lowest readings in this five-year series.</p>
  <div class="split">
    <section class="panel">
      <h2>Open unemployment, 2020&ndash;2024</h2>
      ${lineChart({ ...SERIES.unemployment, color: '#0f766e' })}
      ${sourceLine(SERIES.unemployment.source)}
    </section>
    <section class="panel">
      <h2>Poverty rate, 2020&ndash;2024</h2>
      ${lineChart({ ...SERIES.poverty, color: '#b45309' })}
      ${sourceLine(SERIES.poverty.source)}
    </section>
  </div>
  <section class="panel">
    <h2>Welfare in 2024</h2>
    <table>
      <thead><tr><th>Measure</th><th>Value</th><th>Source</th></tr></thead>
      <tbody>${welfare}</tbody>
    </table>
    ${sourceLine('BPS, 2024')}
  </section>`;
}

export function about() {
  return `<p class="crumb"><a href="#/">&larr; Home</a></p>
  <h1>About this site</h1>
  <p class="lede">NusaStat gathers Indonesia&rsquo;s headline statistics in one place, in plain
  language, with every figure traceable to the publication that reported it.</p>
  <section class="panel">
    <h2>Where the numbers come from</h2>
    <ul class="sources">
      <li><strong>Statistics Indonesia (BPS)</strong> &mdash; the 2020 Population Census,
      mid-year population estimates, national accounts, the consumer price survey,
      Sakernas (National Labour Force Survey) and Susenas (National Socio-Economic Survey).</li>
      <li><strong>Years covered:</strong> 2020&ndash;2024, the latest year each series has published.</li>
      <li><strong>Rounding:</strong> figures are shown as BPS publishes them, rounded to two
      decimals or fewer. Province populations are mid-2024 estimates.</li>
    </ul>
  </section>
  <section class="panel">
    <h2>How to read the figures</h2>
    <ul class="sources">
      <li><strong>Real GDP growth</strong> is the change in GDP at constant prices, year on year.</li>
      <li><strong>Inflation</strong> is the change in the consumer price index in the year to December.</li>
      <li><strong>Open unemployment</strong> is the share of the labour force that is not working
      but available for and looking for work, measured each August.</li>
      <li><strong>Poverty rate</strong> is the share of the population living below the poverty line,
      measured each September.</li>
    </ul>
  </section>
  <section class="panel">
    <h2>About NusaStat</h2>
    <p>An independent reference site, not affiliated with BPS or any government body.
    Figures are quoted for reference; check the BPS publication named under each chart
    for the official release.</p>
  </section>`;
}

export function missing() {
  return `<h1>Page not found</h1>
  <p>There is no statistics page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
