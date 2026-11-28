# Japan by Numbers — a national statistics explorer

A national statistics site for Japan: population, economy, work and prices,
health and education, all 47 prefectures, and downloadable data tables —
every figure with its source, its history and its context.

Built for the make.fun competition **“Make the best national statistics
site”** (`best-national-statistics-site-20261126-0539`).

## What it is

- **Overview** — six headline indicators, population and GDP charts, Japan
  in twelve numbers, and the latest statistical releases.
- **People** — population decline, births vs deaths, fertility, the ageing
  age mix, and the ten largest prefectures.
- **Economy** — nominal GDP, GDP per capita, real growth, sector shares,
  and exports vs imports, 2015–2024.
- **Work & Prices** — unemployment, labour force, consumer inflation.
- **Health & Education** — life expectancy, tertiary enrolment, age
  structure, birth rate.
- **Regions** — a tile-map cartogram of all 47 prefectures (click a tile),
  a two-prefecture compare tool, and a sortable, searchable ranking table.
- **Data Tables** — every series 2015–2024, each downloadable as CSV.
- **Methods & Sources** — publishers, definitions, caveats, update log.

## Data

All national series are World Bank World Development Indicators, 2015–2024
(population, GDP, unemployment, CPI, life expectancy, fertility, trade and
more), pulled from the World Bank API on 28 November 2026. Prefecture
populations are the Statistics Bureau of Japan's Population Estimates,
1 October 2024; areas are from the Geospatial Information Authority of
Japan. Nothing is modelled or estimated by this site — see `#/method` in
the site for full provenance.

### Where each number comes from

- National series: <https://data.worldbank.org/country/japan> (World Bank WDI)
- Prefecture populations: Statistics Bureau of Japan, Population Estimates
  (<https://www.stat.go.jp/english/data/jinsui/>)
- GDP in yen: Cabinet Office, National Accounts
- Births and deaths: Ministry of Health, Labour and Welfare, Vital Statistics

## Running it

No build step, no framework, no network requests. Static files only:

```sh
node serve.ts        # http://localhost:8080
```

Or open `app/index.html` directly in a browser.

## Hand-in program

`main.ts` (Node 22) copies `app/` and `screenshots/` into the output
directory and writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Screenshots

`shots.json` lists the four screenshots in `screenshots/` — desktop home,
population, regions, and a phone-sized home view. They are real renders of
this site's own code, taken with headless Chromium.

## License

MIT — see `LICENSE`.
