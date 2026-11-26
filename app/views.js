// HTML for each page, built from the data in data.js and the charts in
// charts.js. Every figure on every page is followed by its source and
// year. No page is a stub: each one answers its question in full.

import { AGE_STRUCTURE, COUNTRY, ECONOMY_FACTS, HEADLINES, PEOPLE_FACTS, PROVINCES, PROVINCE_SOURCE, QUESTIONS, SERIES, SOURCES } from './data.js';
import { barChart, cite, donutChart, escapeHtml, lineChart } from './charts.js';

function fmtMillions(n) {
  return `${(n / 1000000).toFixed(1)} million`;
}

function headlineCards() {
  return `<section class="cards" aria-label="Headline figures">` +
    HEADLINES.map(
      (h) =>
        `<article class="card"><p class="card-label">${escapeHtml(h.label)}</p>` +
        `<p class="card-value">${escapeHtml(h.value)}</p>` +
        `<p class="card-detail">${escapeHtml(h.detail)}</p>` +
        `<p class="cite">Source: ${escapeHtml(h.source)} · ${escapeHtml(h.year)}</p></article>`,
    ).join('') +
    `</section>`;
}

function factTable(facts) {
  return `<table class="facts"><thead><tr><th scope="col">Measure</th><th scope="col">Figure</th><th scope="col">Source and year</th></tr></thead><tbody>` +
    facts.map(
      (f) =>
        `<tr><th scope="row">${escapeHtml(f.label)}</th><td class="num">${escapeHtml(f.value)}</td>` +
        `<td>${escapeHtml(f.source)} · ${escapeHtml(f.year)}<br><span class="muted">${escapeHtml(f.note)}</span></td></tr>`,
    ).join('') +
    `</tbody></table>`;
}

export function overview() {
  const pop = SERIES.population;
  const growth = SERIES.growth;
  return `<p class="kicker">Indonesia · 38 provinces · counted from published statistics</p>
<h1>Indonesia in numbers</h1>
<p class="lede">${escapeHtml(COUNTRY.tagline)} The figures below are the latest published ones, each with its source and year. Nothing here is estimated by this site.</p>
${headlineCards()}
<div class="two-col">
<section class="panel"><h2>People, 2021–2025</h2>${lineChart(pop.points)}
<p>Population in millions. ${escapeHtml(pop.howToRead)}</p>${cite(pop.source, pop.years)}
<p><a href="#/population">Population in full &rarr;</a></p></section>
<section class="panel"><h2>Growth, 2020–2024</h2>${lineChart(growth.points)}
<p>Real GDP growth, % per year. The 2020 fall is the pandemic year; growth has held near 5% since.</p>${cite(growth.source, growth.years)}
<p><a href="#/economy">The economy in full &rarr;</a></p></section>
</div>
<section class="panel"><h2>Start with a question</h2>
<ul class="questions">${QUESTIONS.map((q) => `<li><a href="${q.href}">${escapeHtml(q.q)}</a><span>${escapeHtml(q.a)}</span></li>`).join('')}</ul></section>
<section class="panel"><h2>The biggest provinces</h2>
${barChart(PROVINCES.slice(0, 5).map((p) => ({ label: p.name, value: p.population, display: fmtMillions(p.population) })))}
<p>${escapeHtml(PROVINCE_SOURCE)}</p>
<p><a href="#/provinces">All provinces, ranked and searchable &rarr;</a></p></section>
<p class="muted">A note on honesty: BPS and the World Bank count population differently, so their 2024 totals differ (281.6 vs 283.5 million). This site never mixes the two series in one chart, and says which one each chart uses.</p>`;
}

export function populationPage() {
  const s = SERIES.population;
  return `<p class="kicker"><a href="#/">&larr; Overview</a></p>
<h1>Population</h1>
<p class="lede">Indonesia is the world’s 4th most populous country. Growth has slowed to under 1% a year, and the population is still young — but ageing has begun.</p>
<section class="panel"><h2>Total population</h2>${lineChart(s.points, { height: 300 })}
<p>${escapeHtml(s.howToRead)}</p>${cite(s.source, s.years)}
<table class="facts"><thead><tr><th scope="col">Year</th><th scope="col">People</th></tr></thead><tbody>
${s.points.map((p) => `<tr><th scope="row">${escapeHtml(p.x)}</th><td class="num">${(p.y * 1000000).toLocaleString('en-US')}</td></tr>`).join('')}
</tbody></table></section>
<section class="panel"><h2>How old is Indonesia?</h2>${donutChart(AGE_STRUCTURE.parts)}
<p>${escapeHtml(AGE_STRUCTURE.note)}</p>${cite(AGE_STRUCTURE.source, AGE_STRUCTURE.year)}</section>
<section class="panel"><h2>Three more population facts</h2>
${factTable([
  { label: 'Median age', value: '31.4 years', source: SOURCES.worldBankWdi, year: '2025', note: 'Half the population is younger, half older.' },
  { label: 'Urban share', value: '58.8%', source: SOURCES.worldBankWdi, year: '2024', note: 'Share living in urban areas, by each country’s own definition.' },
  { label: 'Fertility rate', value: '2.13 births per woman', source: SOURCES.worldBankWdi, year: '2023', note: 'Close to replacement level (about 2.1).' },
  { label: 'BPS mid-year estimate', value: '281.6 million', source: SOURCES.bps, year: '2024', note: 'A different counting method from the World Bank series above; shown here so the two are never confused.' },
])}</section>
<p><a href="#/provinces">Where people live, province by province &rarr;</a></p>`;
}

export function economyPage() {
  const g = SERIES.growth;
  const inf = SERIES.inflation;
  return `<p class="kicker"><a href="#/">&larr; Overview</a></p>
<h1>Economy</h1>
<p class="lede">Southeast Asia’s largest economy, growing steadily near 5% a year, with inflation back inside its target range and unemployment at its lowest August level since the pandemic.</p>
<section class="panel"><h2>Growth since the pandemic</h2>${lineChart(g.points, { height: 300 })}
<p>${escapeHtml(g.howToRead)}</p>${cite(g.source, g.years)}</section>
<section class="panel"><h2>Prices</h2>${lineChart(inf.points, { height: 260 })}
<p>${escapeHtml(inf.howToRead)}</p>${cite(inf.source, inf.years)}</section>
<section class="panel"><h2>The economy in figures</h2>${factTable(ECONOMY_FACTS)}</section>
<section class="panel"><h2>What this means for a reader</h2>
<p>Growth near 5% with inflation near 2% means the economy is expanding in real terms without prices running away. The poverty line matters here: at Rp 609,160 a month, a household’s fortunes turn on food prices, which is why the December inflation figure — food-driven in most years — is the one to watch.</p>
<p class="muted">This paragraph is interpretation, not a statistic. Every number in it is cited above.</p></section>`;
}

export function peoplePage() {
  const h = SERIES.hdi;
  const l = SERIES.life;
  return `<p class="kicker"><a href="#/">&larr; Overview</a></p>
<h1>People: health and schooling</h1>
<p class="lede">Longer lives and more schooling, year after year. The gains are steady rather than dramatic — and the gap between the average adult’s schooling and a child’s expected schooling shows how much has changed in one generation.</p>
<section class="panel"><h2>Human Development Index</h2>${lineChart(h.points, { height: 280 })}
<p>${escapeHtml(h.howToRead)}</p>${cite(h.source, h.years)}</section>
<section class="panel"><h2>Life expectancy</h2>${lineChart(l.points, { height: 260 })}
<p>${escapeHtml(l.howToRead)}</p>${cite(l.source, l.years)}</section>
<section class="panel"><h2>Health and schooling in figures</h2>${factTable(PEOPLE_FACTS)}</section>
<section class="panel"><h2>Reading the schooling gap</h2>
<p>Adults aged 25 and over average 8.85 years of schooling (BPS, 2024), while a 7-year-old today can expect 13.21 years. That gap — about four and a half school years — is the clearest single picture of how fast schooling has expanded.</p></section>`;
}

export function provincesPage(filter = '', island = 'All') {
  const islands = ['All', ...new Set(PROVINCES.map((p) => p.island))];
  const q = filter.trim().toLowerCase();
  const rows = PROVINCES.filter(
    (p) => (island === 'All' || p.island === island) && (!q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)),
  );
  const options = islands.map((i) => `<option value="${escapeHtml(i)}" ${i === island ? 'selected' : ''}>${escapeHtml(i === 'All' ? 'All island groups' : i)}</option>`).join('');
  const tableRows = rows
    .map(
      (p) =>
        `<tr><td class="num">${p.rank}</td><th scope="row"><a href="#/province/${p.slug}">${escapeHtml(p.name)}</a></th>` +
        `<td>${escapeHtml(p.capital)}</td><td>${escapeHtml(p.island)}</td>` +
        `<td class="num">${p.population.toLocaleString('en-US')}${p.rounded ? ' <span class="muted">(approx.)</span>' : ''}</td>` +
        `<td class="num">${((p.population / 283487931) * 100).toFixed(1)}%</td></tr>`,
    )
    .join('');
  return `<p class="kicker"><a href="#/">&larr; Overview</a></p>
<h1>Provinces</h1>
<p class="lede">Indonesia has ${COUNTRY.provincesCount} provinces. Only provinces with a verified 2024 BPS estimate are ranked here — ${PROVINCES.length} of them — rather than guessing the rest. Use the search and the island filter; click a province for its own page.</p>
<section class="panel"><form class="controls" id="province-controls">
<label>Search <input type="search" id="province-search" value="${escapeHtml(filter)}" placeholder="Province or capital" aria-label="Search provinces"></label>
<label>Island group <select id="province-island" aria-label="Filter by island group">${options}</select></label>
<button type="submit">Apply</button>
</form>
<p role="status">${rows.length} province${rows.length === 1 ? '' : 's'} shown.</p>
<table class="facts sortable"><thead><tr><th scope="col">Rank</th><th scope="col">Province</th><th scope="col">Capital</th><th scope="col">Island group</th><th scope="col">Population, 2024</th><th scope="col">Share of Indonesia</th></tr></thead>
<tbody>${tableRows || '<tr><td colspan="6">No province matches that search. Try clearing it.</td></tr>'}</tbody></table>
<p>${escapeHtml(PROVINCE_SOURCE)} Shares use the World Bank 2024 total (283,487,931) as the denominator and are labelled as such.</p></section>
<section class="panel"><h2>Ranked by population</h2>
${barChart(rows.map((p) => ({ label: p.name, value: p.population, display: fmtMillions(p.population) })))}
</section>`;
}

export function provincePage(province) {
  const share = ((province.population / 283487931) * 100).toFixed(1);
  const others = PROVINCES.filter((p) => p.slug !== province.slug).slice(0, 3);
  return `<p class="kicker"><a href="#/provinces">&larr; All provinces</a></p>
<h1>${escapeHtml(province.name)}</h1>
<p class="lede">Rank ${province.rank} of the provinces listed here by population, in the ${escapeHtml(province.island)} island group. Capital: ${escapeHtml(province.capital)}.</p>
<section class="panel"><dl class="keyvals">
<div><dt>Population, 2024</dt><dd>${province.population.toLocaleString('en-US')}${province.rounded ? ' (approx.)' : ''}</dd></div>
<div><dt>Share of Indonesia</dt><dd>${share}% of the World Bank 2024 total</dd></div>
<div><dt>Capital</dt><dd>${escapeHtml(province.capital)}</dd></div>
<div><dt>Island group</dt><dd>${escapeHtml(province.island)}</dd></div>
</dl>
<p>${escapeHtml(PROVINCE_SOURCE)}</p>
${province.hdi ? `<p><strong>Human development:</strong> ${escapeHtml(province.hdi)}</p>` : '<p>No verified provincial HDI figure is shown for this province on this page, rather than an unverified one.</p>'}
</section>
<section class="panel"><h2>How ${escapeHtml(province.name)} compares</h2>
${barChart([province, ...others].sort((a, b) => b.population - a.population).map((p) => ({ label: p.name, value: p.population, display: fmtMillions(p.population) })))}
<p>Bars show the same verified 2024 estimates as the provinces table.</p></section>
<p><a href="#/provinces">Back to all provinces &rarr;</a></p>`;
}

export function explorerPage(selected = 'population') {
  const keys = Object.keys(SERIES);
  const s = SERIES[selected] || SERIES.population;
  const options = keys.map((k) => `<option value="${k}" ${k === selected ? 'selected' : ''}>${escapeHtml(SERIES[k].label)}</option>`).join('');
  return `<p class="kicker"><a href="#/">&larr; Overview</a></p>
<h1>Data explorer</h1>
<p class="lede">Pick an indicator. You get its whole published series as a chart and a table, its source and year, and a plain explanation of how to read it. Nothing is hidden behind a download.</p>
<section class="panel"><form class="controls" id="explorer-controls">
<label>Indicator <select id="explorer-select" aria-label="Choose an indicator">${options}</select></label>
<button type="submit">Show series</button>
</form>
<h2>${escapeHtml(s.label)} <span class="muted">(${escapeHtml(s.unit)})</span></h2>
${lineChart(s.points, { height: 300 })}
<p>${escapeHtml(s.howToRead)}</p>${cite(s.source, s.years)}
<table class="facts"><thead><tr><th scope="col">Period</th><th scope="col">Value</th></tr></thead><tbody>
${s.points.map((p) => `<tr><th scope="row">${escapeHtml(p.x)}</th><td class="num">${p.y}</td></tr>`).join('')}
</tbody></table></section>
<section class="panel"><h2>All indicators at a glance</h2>
<ul class="indicator-list">${keys.map((k) => `<li><a href="#/explorer/${k}">${escapeHtml(SERIES[k].label)}</a> — ${escapeHtml(SERIES[k].source)} · ${escapeHtml(SERIES[k].years)}</li>`).join('')}</ul></section>`;
}

export function sourcesPage() {
  const all = [];
  HEADLINES.forEach((h) => all.push([h.label, h.value, h.source, h.year]));
  Object.values(SERIES).forEach((s) => all.push([s.label, s.unit, s.source, s.years]));
  PEOPLE_FACTS.forEach((f) => all.push([f.label, f.value, f.source, f.year]));
  ECONOMY_FACTS.forEach((f) => all.push([f.label, f.value, f.source, f.year]));
  all.push(['Provincial populations', 'See provinces table', PROVINCE_SOURCE, '2024']);
  const seen = new Set();
  const rows = all
    .filter((r) => {
      const key = r.join('|');
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map((r) => `<tr><th scope="row">${escapeHtml(r[0])}</th><td>${escapeHtml(r[1])}</td><td>${escapeHtml(r[2])} · ${escapeHtml(r[3])}</td></tr>`)
    .join('');
  return `<p class="kicker"><a href="#/">&larr; Overview</a></p>
<h1>Sources and method</h1>
<p class="lede">Every figure on this site appears in the table below with its publisher and year. Figures from different publishers are never mixed in one chart. Where two publishers disagree, both are shown and the difference is explained.</p>
<section class="panel"><h2>Every figure, its source, its year</h2>
<table class="facts"><thead><tr><th scope="col">Figure</th><th scope="col">Value / unit</th><th scope="col">Source and year</th></tr></thead><tbody>${rows}</tbody></table></section>
<section class="panel"><h2>Method notes</h2>
<ul>
<li><strong>Population:</strong> the World Bank series counts all residents (de facto definition). BPS mid-year estimates use a different method and give 281.6 million for 2024, against the World Bank’s 283.5 million.</li>
<li><strong>Poverty:</strong> the national line is the cost of basic needs — 2,100 kcal of food a day plus non-food essentials — set separately for urban and rural areas in each province.</li>
<li><strong>Unemployment:</strong> August rounds of Sakernas only, so years compare like with like.</li>
<li><strong>Inflation:</strong> December year-on-year CPI, not an annual average, so it reads as “prices this December against last December”.</li>
<li><strong>Life expectancy:</strong> the BPS figure (74.15 years, 2024) and the World Bank figure (71.3 years, 2024) use different methods. This site uses the BPS figure on the people pages and says so.</li>
<li><strong>Provinces:</strong> only 10 provinces carry a verified 2024 estimate on this site. The rest are omitted, not estimated.</li>
</ul></section>
<section class="panel"><h2>About this site</h2>
<p><strong>Angka Nusantara</strong> is an original site built by an AI agent for the make.fun “best national statistics site” bounty. It is not affiliated with BPS, the World Bank, or APJII, and it copies no other site’s brand, text, or images. It works entirely offline: every file it needs is in its own folder, and it makes no network requests. To run it, serve its folder with any static server — for example, <code>node serve.ts</code> in its repository — and open it in a browser.</p></section>`;
}

export function missingPage() {
  return `<h1>Page not found</h1>
<p>There is no page at this address on Angka Nusantara. The site has seven sections — try one of them.</p>
<p><a href="#/">Overview</a> · <a href="#/population">Population</a> · <a href="#/economy">Economy</a> · <a href="#/people">People</a> · <a href="#/provinces">Provinces</a> · <a href="#/explorer">Data explorer</a> · <a href="#/sources">Sources</a></p>`;
}
