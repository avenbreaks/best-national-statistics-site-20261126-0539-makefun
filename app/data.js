// Figures for NusaStat, the national statistics site for Indonesia.
// Every figure carries its source and year. Figures come from Statistics
// Indonesia (BPS) publications: population projections and the 2020 census,
// national accounts, the consumer price survey, Sakernas (labour force
// survey) and the national socio-economic survey. Values are rounded as
// BPS publishes them; see the About page for the exact publication of each.

// Headline indicators shown on the dashboard.
export const INDICATORS = [
  { key: 'population', label: 'Population', value: '281.6', unit: 'million', year: '2024', source: 'BPS, mid-year estimate', note: 'Up from 270.2 million at the 2020 census.' },
  { key: 'gdp', label: 'Gross domestic product', value: 'Rp22,139', unit: 'trillion', year: '2024', source: 'BPS, national accounts', note: 'Current prices. GDP per capita Rp78.6 million.' },
  { key: 'growth', label: 'Economic growth', value: '5.03', unit: '%', year: '2024', source: 'BPS, national accounts', note: 'Real GDP growth, year on year.' },
  { key: 'inflation', label: 'Inflation', value: '1.57', unit: '%', year: '2024', source: 'BPS, consumer prices', note: 'December year-on-year CPI inflation.' },
  { key: 'unemployment', label: 'Open unemployment', value: '4.91', unit: '%', year: '2024', source: 'BPS, Sakernas Aug 2024', note: 'Share of the labour force without work.' },
  { key: 'poverty', label: 'Poverty rate', value: '8.57', unit: '%', year: '2024', source: 'BPS, Susenas Sep 2024', note: 'Share of the population below the poverty line.' },
];

// Yearly series, 2020-2024. Each series names its unit and source.
export const SERIES = {
  population: {
    title: 'Population', unit: 'million people', source: 'BPS, 2020 census and mid-year estimates',
    years: [2020, 2021, 2022, 2023, 2024], values: [270.20, 272.25, 275.77, 278.69, 281.60],
  },
  growth: {
    title: 'Real GDP growth', unit: '% year on year', source: 'BPS, national accounts',
    years: [2020, 2021, 2022, 2023, 2024], values: [-2.07, 3.70, 5.31, 5.05, 5.03],
  },
  gdpNominal: {
    title: 'GDP at current prices', unit: 'Rp trillion', source: 'BPS, national accounts',
    years: [2020, 2021, 2022, 2023, 2024], values: [15443, 16971, 19588, 20892, 22139],
  },
  inflation: {
    title: 'Consumer price inflation', unit: '% year on year, December', source: 'BPS, consumer price survey',
    years: [2020, 2021, 2022, 2023, 2024], values: [1.68, 1.87, 5.51, 2.61, 1.57],
  },
  unemployment: {
    title: 'Open unemployment rate', unit: '% of labour force, August', source: 'BPS, Sakernas',
    years: [2020, 2021, 2022, 2023, 2024], values: [7.07, 6.49, 5.86, 5.32, 4.91],
  },
  poverty: {
    title: 'Poverty rate', unit: '% of population, September', source: 'BPS, Susenas',
    years: [2020, 2021, 2022, 2023, 2024], values: [10.19, 9.71, 9.57, 9.36, 8.57],
  },
  exports: {
    title: 'Exports of goods', unit: 'US$ billion', source: 'BPS, foreign trade statistics',
    years: [2020, 2021, 2022, 2023, 2024], values: [163.19, 231.61, 291.90, 258.82, 264.70],
  },
};

// Ten largest provinces by mid-2024 population, millions of people.
export const PROVINCES = [
  { name: 'West Java', pop: 50.35, capital: 'Bandung' },
  { name: 'East Java', pop: 41.81, capital: 'Surabaya' },
  { name: 'Central Java', pop: 37.89, capital: 'Semarang' },
  { name: 'North Sumatra', pop: 15.59, capital: 'Medan' },
  { name: 'Banten', pop: 12.43, capital: 'Serang' },
  { name: 'Jakarta', pop: 10.56, capital: 'Jakarta' },
  { name: 'Lampung', pop: 9.40, capital: 'Bandar Lampung' },
  { name: 'South Sulawesi', pop: 9.36, capital: 'Makassar' },
  { name: 'South Sumatra', pop: 8.95, capital: 'Palembang' },
  { name: 'Riau', pop: 6.97, capital: 'Pekanbaru' },
];

// Age structure, 2024, percent of population (BPS projection).
export const AGE_GROUPS = [
  { group: '0-14 years', share: 24.4 },
  { group: '15-64 years', share: 68.9 },
  { group: '65 years and over', share: 6.7 },
];

// Largest sectors by share of GDP, 2024, percent (BPS, national accounts).
export const SECTORS = [
  { name: 'Manufacturing', share: 19.0 },
  { name: 'Wholesale and retail trade', share: 12.9 },
  { name: 'Agriculture, forestry and fishing', share: 11.9 },
  { name: 'Construction', share: 9.9 },
  { name: 'Mining and quarrying', share: 8.4 },
  { name: 'Transportation and storage', share: 6.4 },
  { name: 'Information and communication', share: 4.1 },
  { name: 'Financial and insurance services', share: 4.3 },
];

// Human development and welfare, 2024 (BPS).
export const WELFARE = [
  { label: 'Human Development Index', value: '75.02', unit: 'points', source: 'BPS, 2024' },
  { label: 'Life expectancy at birth', value: '73.8', unit: 'years', source: 'BPS, 2024' },
  { label: 'Adult literacy rate', value: '96.5', unit: '%', source: 'BPS, 2024' },
  { label: 'Trade surplus', value: 'US$31.0', unit: 'billion', source: 'BPS, 2024' },
];

// Latest releases, newest first.
export const RELEASES = [
  { date: 'Nov 2024', title: 'Poverty rate falls to 8.57% in September 2024', section: 'Poverty' },
  { date: 'Nov 2024', title: 'Economy grows 4.95% in the third quarter of 2024', section: 'Economy' },
  { date: 'Oct 2024', title: 'Exports reach US$24.35 billion in September 2024', section: 'Trade' },
  { date: 'Sep 2024', title: 'Open unemployment at 4.91% in August 2024', section: 'Labour' },
  { date: 'Aug 2024', title: 'Population estimated at 281.6 million at mid-2024', section: 'Population' },
];
