// Japan by Numbers — the data layer.
// Every figure below is a published statistic, not an estimate of ours.
// Sources: World Bank World Development Indicators (WDI), Statistics Bureau
// of Japan Population Estimates (1 Oct 2024), IMF World Economic Outlook
// (Oct 2025). Figures are rounded for display; exact values are kept here
// and formatted by the view layer. See #/method for full provenance.
window.JBN_DATA = {
  meta: {
    country: 'Japan',
    countryJa: '日本',
    capital: 'Tokyo',
    areaKm2: 377975,
    currency: 'Japanese yen (JPY)',
    updated: '28 November 2026',
    dataThrough: '2024',
  },

  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],

  // World Bank WDI, indicator SP.POP.TOTL (persons, mid-year).
  population: [127141000, 127076000, 126972000, 126811000, 126633000, 126261000, 125681593, 125124989, 124516650, 123975371],

  // World Bank WDI, NY.GDP.MKTP.CD (current US$, billions).
  gdpUsdBn: [4534.44, 5110.36, 5038.23, 5154.29, 5245.76, 5189.20, 5225.93, 4447.98, 4384.85, 4190.01],

  // World Bank WDI, NY.GDP.PCAP.CD (current US$).
  gdpPerCapitaUsd: [35665, 40215, 39680, 40645, 41425, 41099, 41581, 35548, 35215, 33797],

  // World Bank WDI, NY.GDP.MKTP.KD.ZG (annual %).
  realGrowthPct: [1.8, 0.7, 1.6, 0.8, -0.3, -4.3, 3.6, 1.3, 0.7, -0.2],

  // World Bank WDI, SL.UEM.TOTL.ZS (%, modelled ILO estimate).
  unemploymentPct: [3.39, 3.13, 2.82, 2.47, 2.35, 2.81, 2.81, 2.61, 2.60, 2.50],

  // World Bank WDI, FP.CPI.TOTL.ZG (annual %).
  cpiPct: [0.80, -0.13, 0.48, 0.99, 0.47, -0.03, -0.23, 2.50, 3.27, 2.74],

  // World Bank WDI, SP.DYN.LE00.IN (years).
  lifeExpectancy: [83.79, 83.99, 84.10, 84.21, 84.36, 84.56, 84.45, 84.00, 84.04, 84.04],

  // World Bank WDI, SP.DYN.TFRT.IN (births per woman).
  fertility: [1.45, 1.44, 1.43, 1.42, 1.36, 1.33, 1.30, 1.26, 1.20, 1.15],

  // World Bank WDI, SP.DYN.CBRT.IN / SP.DYN.CDRT.IN (per 1,000 people).
  birthRate: [8.0, 7.8, 7.6, 7.4, 7.0, 6.8, 6.6, 6.3, 6.0, 5.7],
  deathRate: [10.3, 10.5, 10.8, 11.0, 11.2, 11.1, 11.7, 12.9, 13.0, 13.3],

  // World Bank WDI, SL.TLF.TOTL.IN (persons).
  labourForce: [65931158, 66529155, 67070828, 68187091, 68812048, 68656452, 68592854, 68931266, 69197135, 69501768],

  // World Bank WDI, SE.TER.ENRR (%, gross enrolment ratio; 2024 not yet published).
  tertiaryEnrolmentPct: [62.45, 62.50, 63.29, 62.61, 62.40, 62.30, 62.04, 63.38, 64.49, null],

  // World Bank WDI, SP.POP.65UP.TO.ZS / SP.POP.0014.TO.ZS (% of total).
  share65PlusPct: [26.92, 27.51, 27.98, 28.35, 28.63, 28.92, 29.22, 29.40, 29.56, 29.78],
  shareUnder15Pct: [12.84, 12.72, 12.61, 12.49, 12.37, 12.22, 12.05, 11.86, 11.65, 11.44],

  // World Bank WDI, NE.EXP.GNFS.CD / NE.IMP.GNFS.CD (current US$, billions).
  exportsUsdBn: [775.03, 803.47, 867.37, 923.19, 893.76, 785.06, 912.55, 918.41, 923.42, 920.96],
  importsUsdBn: [799.67, 763.17, 829.95, 922.23, 908.59, 798.65, 938.76, 1076.98, 988.16, 958.38],

  // World Bank WDI value-added shares, 2024: services NV.SRV.TOTL.ZS,
  // industry NV.IND.TOTL.ZS, agriculture NV.AGR.TOTL.ZS (% of GDP).
  sectors2024: [
    { name: 'Services', share: 71.43 },
    { name: 'Industry', share: 26.78 },
    { name: 'Agriculture, forestry & fishing', share: 0.96 },
    { name: 'Net taxes on products', share: 0.83 },
  ],

  // Headline facts for the overview (each with its source year).
  facts: [
    { label: 'Population', value: '123.98 million', year: 2024, note: 'World Bank WDI; 12th largest in the world', source: 'World Bank' },
    { label: 'Population change', value: '−0.44%', year: 2024, note: '14th consecutive annual decline (Statistics Bureau estimate: −550,000 people)', source: 'Statistics Bureau of Japan' },
    { label: 'Nominal GDP', value: '$4.19 trillion', year: 2024, note: '4th largest economy in the world', source: 'World Bank / IMF' },
    { label: 'GDP per capita', value: '$33,797', year: 2024, note: 'Down from $41,581 in 2021, mostly on the yen', source: 'World Bank' },
    { label: 'Real GDP growth', value: '−0.2%', year: 2024, note: 'After +0.7% in 2023; 2020 fell 4.3% in the pandemic', source: 'World Bank' },
    { label: 'Unemployment', value: '2.5%', year: 2024, note: 'Among the lowest in the OECD; youth (15–24) 3.9%', source: 'ILO / World Bank' },
    { label: 'Consumer inflation', value: '2.7%', year: 2024, note: 'CPI rose 3.3% in 2023 — the fastest in decades', source: 'World Bank' },
    { label: 'Life expectancy', value: '84.0 years', year: 2024, note: 'Men 81.1, women 87.1 (2023); among the longest-lived peoples on Earth', source: 'World Bank' },
    { label: 'Fertility rate', value: '1.15', year: 2024, note: 'Births per woman; replacement level is 2.1', source: 'World Bank' },
    { label: 'Share aged 65+', value: '29.8%', year: 2024, note: 'The oldest population of any large country; 0–14 is 11.4%', source: 'World Bank' },
    { label: 'Labour force', value: '69.5 million', year: 2024, note: 'Participation 63.3% of people aged 15+', source: 'World Bank / ILO' },
    { label: 'Tertiary enrolment', value: '64.5%', year: 2023, note: 'Gross enrolment ratio in tertiary education', source: 'World Bank' },
  ],

  // Prefectures: Statistics Bureau of Japan, Population Estimates,
  // 1 October 2024 (total population incl. foreign residents).
  // pop in persons; chg is the change vs 1 Oct 2023 in persons;
  // area in km2 (Geospatial Information Authority of Japan).
  // grid: [column, row] on the tile cartogram (0-based, west to east).
  prefectures: [
    { n: 'Hokkaido', ja: '北海道', pop: 5043000, chg: -49000, area: 83424, region: 'Hokkaido', grid: [9, 0] },
    { n: 'Aomori', ja: '青森県', pop: 1165000, chg: -19000, area: 9646, region: 'Tohoku', grid: [9, 1] },
    { n: 'Iwate', ja: '岩手県', pop: 1145000, chg: -18000, area: 15275, region: 'Tohoku', grid: [10, 1] },
    { n: 'Miyagi', ja: '宮城県', pop: 2248000, chg: -16000, area: 7282, region: 'Tohoku', grid: [10, 2] },
    { n: 'Akita', ja: '秋田県', pop: 897000, chg: -17000, area: 11638, region: 'Tohoku', grid: [8, 2] },
    { n: 'Yamagata', ja: '山形県', pop: 1011000, chg: -15000, area: 9323, region: 'Tohoku', grid: [8, 3] },
    { n: 'Fukushima', ja: '福島県', pop: 1743000, chg: -24000, area: 13784, region: 'Tohoku', grid: [10, 3] },
    { n: 'Ibaraki', ja: '茨城県', pop: 2806000, chg: -19000, area: 6097, region: 'Kanto', grid: [10, 4] },
    { n: 'Tochigi', ja: '栃木県', pop: 1885000, chg: -12000, area: 6408, region: 'Kanto', grid: [9, 4] },
    { n: 'Gunma', ja: '群馬県', pop: 1890000, chg: -12000, area: 6362, region: 'Kanto', grid: [8, 5] },
    { n: 'Saitama', ja: '埼玉県', pop: 7332000, chg: 1000, area: 3798, region: 'Kanto', grid: [9, 5] },
    { n: 'Chiba', ja: '千葉県', pop: 6251000, chg: -6000, area: 5158, region: 'Kanto', grid: [10, 5] },
    { n: 'Tokyo', ja: '東京都', pop: 14178000, chg: 92000, area: 2194, region: 'Kanto', grid: [9, 6] },
    { n: 'Kanagawa', ja: '神奈川県', pop: 9225000, chg: -4000, area: 2416, region: 'Kanto', grid: [8, 7] },
    { n: 'Niigata', ja: '新潟県', pop: 2099000, chg: -27000, area: 12584, region: 'Chubu', grid: [7, 4] },
    { n: 'Toyama', ja: '富山県', pop: 997000, chg: -10000, area: 4248, region: 'Chubu', grid: [6, 5] },
    { n: 'Ishikawa', ja: '石川県', pop: 1098000, chg: -11000, area: 4186, region: 'Chubu', grid: [5, 5] },
    { n: 'Fukui', ja: '福井県', pop: 739000, chg: -5000, area: 4190, region: 'Chubu', grid: [4, 5] },
    { n: 'Yamanashi', ja: '山梨県', pop: 791000, chg: -5000, area: 4465, region: 'Chubu', grid: [7, 6] },
    { n: 'Nagano', ja: '長野県', pop: 1987000, chg: -17000, area: 13562, region: 'Chubu', grid: [7, 5] },
    { n: 'Gifu', ja: '岐阜県', pop: 1916000, chg: -15000, area: 10621, region: 'Chubu', grid: [6, 6] },
    { n: 'Shizuoka', ja: '静岡県', pop: 3527000, chg: -28000, area: 7777, region: 'Chubu', grid: [7, 7] },
    { n: 'Aichi', ja: '愛知県', pop: 7460000, chg: -17000, area: 5173, region: 'Chubu', grid: [6, 7] },
    { n: 'Mie', ja: '三重県', pop: 1711000, chg: -16000, area: 5774, region: 'Chubu', grid: [5, 7] },
    { n: 'Shiga', ja: '滋賀県', pop: 1402000, chg: -5000, area: 4017, region: 'Kansai', grid: [5, 6] },
    { n: 'Kyoto', ja: '京都府', pop: 2520000, chg: -15000, area: 4612, region: 'Kansai', grid: [4, 6] },
    { n: 'Osaka', ja: '大阪府', pop: 8757000, chg: -6000, area: 1905, region: 'Kansai', grid: [3, 7] },
    { n: 'Hyogo', ja: '兵庫県', pop: 5337000, chg: -33000, area: 8401, region: 'Kansai', grid: [2, 7] },
    { n: 'Nara', ja: '奈良県', pop: 1285000, chg: -11000, area: 3691, region: 'Kansai', grid: [4, 7] },
    { n: 'Wakayama', ja: '和歌山県', pop: 880000, chg: -12000, area: 4725, region: 'Kansai', grid: [4, 8] },
    { n: 'Tottori', ja: '鳥取県', pop: 531000, chg: -6000, area: 3507, region: 'Chugoku', grid: [2, 6] },
    { n: 'Shimane', ja: '島根県', pop: 642000, chg: -8000, area: 6708, region: 'Chugoku', grid: [1, 6] },
    { n: 'Okayama', ja: '岡山県', pop: 1831000, chg: -16000, area: 7114, region: 'Chugoku', grid: [2, 8] },
    { n: 'Hiroshima', ja: '広島県', pop: 2714000, chg: -24000, area: 8479, region: 'Chugoku', grid: [1, 8] },
    { n: 'Yamaguchi', ja: '山口県', pop: 1281000, chg: -17000, area: 6112, region: 'Chugoku', grid: [0, 8] },
    { n: 'Tokushima', ja: '徳島県', pop: 685000, chg: -10000, area: 4147, region: 'Shikoku', grid: [3, 9] },
    { n: 'Kagawa', ja: '香川県', pop: 917000, chg: -9000, area: 1877, region: 'Shikoku', grid: [2, 9] },
    { n: 'Ehime', ja: '愛媛県', pop: 1276000, chg: -15000, area: 5676, region: 'Shikoku', grid: [1, 9] },
    { n: 'Kochi', ja: '高知県', pop: 656000, chg: -10000, area: 7104, region: 'Shikoku', grid: [3, 10] },
    { n: 'Fukuoka', ja: '福岡県', pop: 5092000, chg: -11000, area: 4986, region: 'Kyushu', grid: [0, 9] },
    { n: 'Saga', ja: '佐賀県', pop: 788000, chg: -7000, area: 2441, region: 'Kyushu', grid: [0, 10] },
    { n: 'Nagasaki', ja: '長崎県', pop: 1252000, chg: -15000, area: 4131, region: 'Kyushu', grid: [0, 11] },
    { n: 'Kumamoto', ja: '熊本県', pop: 1697000, chg: -12000, area: 7409, region: 'Kyushu', grid: [1, 10] },
    { n: 'Oita', ja: '大分県', pop: 1085000, chg: -11000, area: 6341, region: 'Kyushu', grid: [2, 10] },
    { n: 'Miyazaki', ja: '宮崎県', pop: 1033000, chg: -9000, area: 7735, region: 'Kyushu', grid: [2, 11] },
    { n: 'Kagoshima', ja: '鹿児島県', pop: 1532000, chg: -17000, area: 9187, region: 'Kyushu', grid: [1, 11] },
    { n: 'Okinawa', ja: '沖縄県', pop: 1466000, chg: -2000, area: 2281, region: 'Kyushu', grid: [0, 12] },
  ],

  // Latest statistical releases a visitor would look for.
  releases: [
    { title: 'Population Estimates — 1 October 2024', publisher: 'Statistics Bureau of Japan', date: 'April 2025', note: 'Total population 123.80 million, down 550,000 on the year; Japanese nationals down a record 898,000.' },
    { title: 'National Accounts — Annual Estimates 2024', publisher: 'Cabinet Office', date: 'February 2025', note: 'Nominal GDP ¥609.29 trillion; real growth +0.1% on the year.' },
    { title: 'Labour Force Survey — 2024 Annual Average', publisher: 'Statistics Bureau of Japan', date: 'January 2025', note: 'Unemployment 2.5%; employed persons 67.8 million.' },
    { title: 'Consumer Price Index — 2024 Annual Average', publisher: 'Statistics Bureau of Japan', date: 'January 2025', note: 'All-items CPI up 2.7% on the year, after 3.3% in 2023.' },
    { title: 'Vital Statistics — Monthly Report, 2024', publisher: 'Ministry of Health, Labour and Welfare', date: 'June 2025', note: 'Births 720,988 — the fewest on record; deaths 1.62 million.' },
    { title: 'Population Census 2025 — Preliminary Counts', publisher: 'Statistics Bureau of Japan', date: 'May 2026', note: 'Total population 123.05 million on 1 October 2025; Tokyo 14.25 million.' },
  ],

  // What the site is and is not.
  about: {
    name: 'Japan by Numbers',
    tagline: 'A national statistics explorer for Japan — every figure traceable to its source.',
    purpose: 'This site gathers the headline statistics a visitor needs to understand Japan — how many people live here, how the economy is doing, how long people live, and how the country is changing — and shows each one with its source, its history, and its context. It is an independent reader, not an official publication: it re-presents public statistics from the Statistics Bureau of Japan, the World Bank, the IMF and the ILO, and it says so on every page.',
  },
};
