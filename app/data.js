// The verified dataset behind Angka Nusantara. Every figure carries its
// source and year in the `source` field, and the pages print that citation
// beside the figure. Nothing here is invented: a figure that could not be
// verified against BPS, the World Bank, or APJII was left out. Rounded
// values say so in their note.

export const SOURCES = {
  worldBankWdi: 'World Bank, World Development Indicators',
  bps: 'BPS — Statistics Indonesia',
  bpsHdi: 'BPS, Human Development Index release',
  bpsSusenas: 'BPS, National Socio-Economic Survey (Susenas)',
  bpsSakernas: 'BPS, Labour Force Survey (Sakernas)',
  apjii: 'APJII, Internet Penetration Survey',
  bpsCustoms: 'BPS customs trade figures, as reported 2024',
};

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'One archipelago, counted carefully.',
  provincesCount: 38,
  provincesNote: '38 provinces (BPS, 2024)',
  capital: 'Jakarta',
  currency: 'Indonesian rupiah (IDR)',
  // BPS mid-year estimate basis, 2024: 281.6 million (BPS, 2024).
  population2024Note: 'BPS mid-year estimate for 2024 was 281.6 million; the World Bank series below counts 283.5 million for the same year. The two differ by method, not by mistake — this site shows the World Bank series consistently and says so.',
};

// Headline indicators shown on the overview. `value` is display text,
// `figure` is the number used by the explorer charts where applicable.
export const HEADLINES = [
  {
    id: 'population',
    label: 'Population',
    value: '283.5 million',
    detail: '4th most populous country in the world',
    source: SOURCES.worldBankWdi,
    year: '2024',
    note: '285.7 million in 2025 on the same series.',
  },
  {
    id: 'gdp',
    label: 'Economy (nominal GDP)',
    value: 'Rp 22,139 trillion',
    detail: 'US$1,396 billion at market rates',
    source: SOURCES.bps,
    year: '2024',
    note: 'GDP per person: Rp 78.62 million (US$4,960), BPS 2024.',
  },
  {
    id: 'growth',
    label: 'Economic growth',
    value: '5.03%',
    detail: 'Real GDP growth, year on year',
    source: SOURCES.bps,
    year: '2024',
    note: 'Down slightly from 5.05% in 2023.',
  },
  {
    id: 'poverty',
    label: 'Poverty rate',
    value: '8.47%',
    detail: '23.85 million people below the national line',
    source: SOURCES.bpsSusenas,
    year: 'March 2025',
    note: 'National poverty line: Rp 609,160 per person per month.',
  },
  {
    id: 'jobs',
    label: 'Open unemployment',
    value: '4.91%',
    detail: 'Share of the labour force, August survey',
    source: SOURCES.bpsSakernas,
    year: 'August 2024',
    note: 'Down from 5.32% in August 2023.',
  },
  {
    id: 'hdi',
    label: 'Human Development Index',
    value: '75.02',
    detail: 'High human development category',
    source: SOURCES.bpsHdi,
    year: '2024',
    note: 'Life expectancy 74.15 years; mean schooling 8.85 years.',
  },
];

// Time series for the explorer. Each series is { label, unit, points:
// [{x, y, label}], source, yearNote, howToRead }.
export const SERIES = {
  population: {
    label: 'Total population',
    unit: 'million people',
    source: SOURCES.worldBankWdi,
    years: '2021–2025',
    howToRead:
      'Mid-year estimates on the World Bank definition: all residents, regardless of legal status or citizenship.',
    points: [
      { x: '2021', y: 276.8 },
      { x: '2022', y: 278.8 },
      { x: '2023', y: 281.2 },
      { x: '2024', y: 283.5 },
      { x: '2025', y: 285.7 },
    ],
  },
  growth: {
    label: 'Real GDP growth',
    unit: '% per year',
    source: SOURCES.bps,
    years: '2020–2024',
    howToRead:
      'Growth of GDP at constant prices, calendar year. 2020 is the pandemic contraction; every year since has grown near 5%.',
    points: [
      { x: '2020', y: -2.07 },
      { x: '2021', y: 3.69 },
      { x: '2022', y: 5.31 },
      { x: '2023', y: 5.05 },
      { x: '2024', y: 5.03 },
    ],
  },
  inflation: {
    label: 'Consumer price inflation',
    unit: '% year on year, December',
    source: SOURCES.bps,
    years: '2021–2024',
    howToRead:
      'December year-on-year change in the consumer price index. December 2024 was 1.57%, inside Bank Indonesia’s 1.5–3.5% target range.',
    points: [
      { x: '2021', y: 1.87 },
      { x: '2022', y: 5.51 },
      { x: '2023', y: 2.61 },
      { x: '2024', y: 1.57 },
    ],
  },
  unemployment: {
    label: 'Open unemployment rate',
    unit: '% of labour force, August',
    source: SOURCES.bpsSakernas,
    years: '2020–2024',
    howToRead:
      'August round of the labour force survey each year. The rate has fallen every August since the 2020 peak of 7.07%.',
    points: [
      { x: '2020', y: 7.07 },
      { x: '2021', y: 6.49 },
      { x: '2022', y: 5.86 },
      { x: '2023', y: 5.32 },
      { x: '2024', y: 4.91 },
    ],
  },
  poverty: {
    label: 'Poverty rate',
    unit: '% of population',
    source: SOURCES.bpsSusenas,
    years: 'Mar 2023 – Mar 2025',
    howToRead:
      'Share below the national poverty line (cost of basic needs: 2,100 kcal a day plus non-food essentials). Susenas runs in March and September.',
    points: [
      { x: 'Mar 2023', y: 9.36 },
      { x: 'Mar 2024', y: 9.03 },
      { x: 'Sep 2024', y: 8.57 },
      { x: 'Mar 2025', y: 8.47 },
    ],
  },
  hdi: {
    label: 'Human Development Index',
    unit: 'index, 0–100',
    source: SOURCES.bpsHdi,
    years: '2020–2024',
    howToRead:
      'Composite of long life, schooling, and living standards. 70–80 counts as high human development. BPS reported 75.90 for 2025 after this series ends.',
    points: [
      { x: '2020', y: 72.81 },
      { x: '2021', y: 73.16 },
      { x: '2022', y: 73.77 },
      { x: '2023', y: 74.39 },
      { x: '2024', y: 75.02 },
    ],
  },
  life: {
    label: 'Life expectancy at birth',
    unit: 'years',
    source: SOURCES.bpsHdi,
    years: '2020–2024',
    howToRead:
      'How long a newborn could expect to live if death rates stayed as they are. One of the three parts of the Human Development Index.',
    points: [
      { x: '2020', y: 73.37 },
      { x: '2021', y: 73.46 },
      { x: '2022', y: 73.7 },
      { x: '2023', y: 73.93 },
      { x: '2024', y: 74.15 },
    ],
  },
};

export const AGE_STRUCTURE = {
  source: SOURCES.worldBankWdi,
  year: '2024',
  note: 'Working-age share (15–64) is the remainder after the two published shares and is labelled calculated.',
  parts: [
    { label: 'Aged 0–14', value: 24.6, note: 'World Bank, 2024' },
    { label: 'Aged 15–64 (calculated remainder)', value: 68.1, note: 'Calculated: 100 − 24.6 − 7.3' },
    { label: 'Aged 65+', value: 7.3, note: 'World Bank, 2024' },
  ],
};

export const PEOPLE_FACTS = [
  {
    label: 'Life expectancy at birth',
    value: '74.15 years',
    source: SOURCES.bpsHdi,
    year: '2024',
    note: 'Up 0.22 years on 2023. The World Bank series puts it at 71.3 years for 2024 on a different method — methods differ, so this page uses the BPS figure consistently.',
  },
  {
    label: 'Expected years of schooling',
    value: '13.21 years',
    source: SOURCES.bpsHdi,
    year: '2024',
    note: 'What a 7-year-old could expect to spend in school.',
  },
  {
    label: 'Mean years of schooling (age 25+)',
    value: '8.85 years',
    source: SOURCES.bpsHdi,
    year: '2024',
    note: 'Roughly the early years of junior secondary school.',
  },
  {
    label: 'Primary net enrolment',
    value: '97.89%',
    source: SOURCES.bps,
    year: '2024',
    note: 'Children aged 7–12 enrolled on time, Susenas-based education statistics.',
  },
  {
    label: 'Internet users',
    value: '221.6 million',
    source: SOURCES.apjii,
    year: '2024',
    note: '79.5% of the population used the internet.',
  },
  {
    label: 'Fertility rate',
    value: '2.13 births per woman',
    source: SOURCES.worldBankWdi,
    year: '2023',
    note: 'Close to replacement level (about 2.1).',
  },
  {
    label: 'Urban population',
    value: '58.8%',
    source: SOURCES.worldBankWdi,
    year: '2024',
    note: 'Share living in areas each country defines as urban.',
  },
  {
    label: 'Median age',
    value: '31.4 years',
    source: SOURCES.worldBankWdi,
    year: '2025',
    note: 'Half the population is younger, half older.',
  },
];

export const ECONOMY_FACTS = [
  {
    label: 'Nominal GDP',
    value: 'Rp 22,139 trillion',
    source: SOURCES.bps,
    year: '2024',
    note: 'US$1,396 billion at market exchange rates (World Bank, 2024).',
  },
  {
    label: 'GDP per person',
    value: 'Rp 78.62 million',
    source: SOURCES.bps,
    year: '2024',
    note: 'US$4,960 per person (BPS, 2024); the World Bank series gives US$4,925.',
  },
  {
    label: 'Goods exports',
    value: 'US$264.7 billion',
    source: SOURCES.bpsCustoms,
    year: '2024',
    note: 'Customs basis, goods only. Mineral fuels and palm-oil products are the largest groups.',
  },
  {
    label: 'Inflation (December, year on year)',
    value: '1.57%',
    source: SOURCES.bps,
    year: '2024',
    note: 'Consumer price index rose from 105.15 (Dec 2023) to 106.80 (Dec 2024).',
  },
  {
    label: 'Open unemployment (August)',
    value: '4.91%',
    source: SOURCES.bpsSakernas,
    year: '2024',
    note: 'Lowest August figure since the pandemic peak.',
  },
  {
    label: 'Poverty line',
    value: 'Rp 609,160 / person / month',
    source: SOURCES.bpsSusenas,
    year: 'March 2025',
    note: 'Food line Rp 454,299 (74.6%) plus non-food line Rp 154,861.',
  },
];

// Provinces with a verified 2024 BPS mid-year estimate. Values marked
// rounded are shown to the nearest 100,000 in the source reporting and
// are labelled as such on the page. Capitals and island groups are
// administrative facts. Only provinces with a verified figure are listed;
// the page says so rather than filling the rest with guesses.
export const PROVINCES = [
  { slug: 'west-java', name: 'West Java', capital: 'Bandung', island: 'Java', population: 50345189, rounded: false, rank: 1 },
  { slug: 'east-java', name: 'East Java', capital: 'Surabaya', island: 'Java', population: 41815000, rounded: true, rank: 2 },
  { slug: 'central-java', name: 'Central Java', capital: 'Semarang', island: 'Java', population: 37892000, rounded: true, rank: 3 },
  { slug: 'north-sumatra', name: 'North Sumatra', capital: 'Medan', island: 'Sumatra', population: 15600000, rounded: true, rank: 4 },
  { slug: 'banten', name: 'Banten', capital: 'Serang', island: 'Java', population: 12431000, rounded: true, rank: 5 },
  { slug: 'jakarta', name: 'Jakarta', capital: 'Jakarta', island: 'Java', population: 10685000, rounded: true, rank: 6, hdi: '83.08 — the highest provincial HDI in 2024 (BPS).' },
  { slug: 'south-sulawesi', name: 'South Sulawesi', capital: 'Makassar', island: 'Sulawesi', population: 9500000, rounded: true, rank: 7 },
  { slug: 'lampung', name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', population: 9200000, rounded: true, rank: 8 },
  { slug: 'south-sumatra', name: 'South Sumatra', capital: 'Palembang', island: 'Sumatra', population: 8900000, rounded: true, rank: 9 },
  { slug: 'yogyakarta', name: 'Yogyakarta', capital: 'Yogyakarta', island: 'Java', population: 3760000, rounded: true, rank: 10, hdi: '81.55 — the second-highest provincial HDI in 2024 (BPS).' },
];

export const PROVINCE_SOURCE = 'BPS mid-year population estimates, 2024 (provincial BPS publications, as reported). Rounded figures are marked “approx.” on the page.';

export const QUESTIONS = [
  { href: '#/population', q: 'How many people live in Indonesia, and how fast is it growing?', a: '283.5 million in 2024, growing about 0.8% a year.' },
  { href: '#/economy', q: 'How big is the economy, and is it growing?', a: 'Rp 22,139 trillion in 2024, growing 5.03%.' },
  { href: '#/people', q: 'How long do people live, and how much schooling do they get?', a: '74.15 years of life; 13.21 expected years of school.' },
  { href: '#/provinces', q: 'Where do people live — which province is biggest?', a: 'West Java, with 50.3 million people in 2024.' },
  { href: '#/explorer', q: 'What has changed since 2020?', a: 'Pick any indicator and read its whole series, with its source.' },
];
