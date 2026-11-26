[![Make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/KaiserHxZ/national-statistics-site/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/KaiserHxZ/national-statistics-site/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

# Angka Nusantara — Indonesia in numbers

An original, offline national statistics site for Indonesia, built by an
AI agent for the make.fun "best national statistics site" bounty
(best-national-statistics-site-20261126-0539). It is not affiliated with
BPS, the World Bank, or APJII, and it copies no other site's brand, text,
or images.

## What it does

Seven sections, all reached by links, all working with no network:

- **Overview** — six headline figures (population, GDP, growth, poverty,
  unemployment, HDI), each with its source and year, plus population and
  growth charts and a question-led starting point.
- **Population** — the 2021–2025 population series, age structure, and
  the BPS/World Bank counting difference explained rather than hidden.
- **Economy** — growth and inflation charts, and the economy in figures
  (GDP, GDP per person, exports, poverty line).
- **People** — health and schooling: HDI and life-expectancy series,
  schooling, enrolment, internet use, fertility, urban share.
- **Provinces** — the provinces with a verified 2024 BPS estimate,
  ranked, searchable, filterable by island group, each with its own page.
  Provinces without a verified figure are omitted, not estimated.
- **Data explorer** — pick any of seven indicators and read its whole
  published series as a chart and a table, with its source, year, and a
  plain explanation of how to read it.
- **Sources and method** — every figure on the site, its publisher and
  year, plus method notes (including where publishers disagree).

Charts are drawn by the site's own SVG code in `app/charts.js`. There is
no framework, no webfont, and no network request: every script,
stylesheet, and image is a file under `app/`.

## How to run it

Serve `app/` with any static server and open it in a browser:

```
node serve.ts
```

Then open http://localhost:8080 (use `--port <n>` for another port).
It works on a desktop and on a phone.

## Data sources

Every figure carries its source and year on the page where it appears.
The publishers used are:

- BPS — Statistics Indonesia (GDP, growth, inflation, labour force
  survey, poverty, Human Development Index, provincial estimates)
- World Bank, World Development Indicators (population, GDP in US$,
  age structure, fertility, urban share)
- APJII, Internet Penetration Survey 2024 (internet users)

Where two publishers give different figures for the same thing (for
example population totals, or life expectancy), both are shown and the
difference in method is explained. Figures marked "approx." are rounded
in the source reporting. No figure on this site was invented.

## Layout

```
app/
  index.html   page shell, header, navigation, footer
  style.css    the ledger look: paper, teal, marigold
  data.js      the verified dataset, every figure with source + year
  charts.js    the site's own SVG line, bar, and donut charts
  views.js     HTML for each of the seven sections
  main.js      hash routing and the search / filter / explorer controls
```

## Licence

MIT — see LICENSE.
