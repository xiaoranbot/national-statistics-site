// Japan by Numbers — the application: hash router, pages, charts, tables,
// cartogram, compare tool and CSV export. All data comes from data.js;
// all charts from charts.js. No network requests anywhere.
(function () {
  'use strict';

  var D = window.JBN_DATA;
  var C = window.JBN_CHARTS;
  var YEARS = D.years;
  var NATIONAL_2024 = 123802000; // Statistics Bureau total, 1 Oct 2024
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var NAV = [
    { route: '', label: 'Overview' },
    { route: 'population', label: 'People' },
    { route: 'economy', label: 'Economy' },
    { route: 'labour', label: 'Work & Prices' },
    { route: 'society', label: 'Health & Education' },
    { route: 'regions', label: 'Regions' },
    { route: 'data', label: 'Data Tables' },
    { route: 'method', label: 'Methods & Sources' },
    { route: 'about', label: 'About' },
  ];

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function fmtInt(n) { return n.toLocaleString('en-US'); }
  function fmtM(n) { return (n / 1e6).toFixed(2) + 'm'; }
  function pctChange(a, b) {
    var d = (a - b) / Math.abs(b) * 100;
    return (d > 0 ? '+' : '') + d.toFixed(1) + '%';
  }
  function ppChange(a, b) {
    var d = a - b;
    return (d > 0 ? '+' : '') + d.toFixed(1) + ' pp';
  }

  function kpiCard(label, value, year, delta, deltaNote, href) {
    var up = delta && delta.charAt(0) === '+';
    var down = delta && delta.charAt(0) === '−';
    var cls = up ? 'delta up' : down ? 'delta down' : 'delta';
    return '<a class="kpi" href="#/' + href + '">' +
      '<span class="kpi-label">' + esc(label) + '</span>' +
      '<span class="kpi-value">' + esc(value) + '</span>' +
      '<span class="kpi-meta">' + esc(year) + (delta ? ' · <span class="' + cls + '">' + esc(delta) + '</span> ' + esc(deltaNote || '') : '') + '</span>' +
      '</a>';
  }

  function sectionHead(kicker, title, blurb) {
    return '<div class="section-head"><p class="kicker">' + esc(kicker) + '</p>' +
      '<h2>' + esc(title) + '</h2>' +
      (blurb ? '<p class="lede">' + blurb + '</p>' : '') + '</div>';
  }

  function chartCard(id, title, note, controls) {
    return '<figure class="chart-card"><figcaption><h3>' + esc(title) + '</h3>' +
      (controls || '') + '</figcaption>' +
      '<div class="chart-host" id="' + id + '"></div>' +
      (note ? '<p class="chart-note">' + note + '</p>' : '') + '</figure>';
  }

  function rangeButtons(id, current) {
    return '<span class="range-toggle" data-range-for="' + id + '">' +
      '<button type="button" data-range="10" class="' + (current === 10 ? 'on' : '') + '">10 years</button>' +
      '<button type="button" data-range="5" class="' + (current === 5 ? 'on' : '') + '">5 years</button></span>';
  }

  function sliceYears(n) { return YEARS.slice(YEARS.length - n); }
  function sliceVals(arr, n) { return arr.slice(arr.length - n); }

  function bindRangeButtons(scope) {
    $$('.range-toggle', scope).forEach(function (tog) {
      $$('button', tog).forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = tog.getAttribute('data-range-for');
          var n = Number(btn.getAttribute('data-range'));
          $$('button', tog).forEach(function (b) { b.classList.toggle('on', b === btn); });
          var fn = window.__jbnRange && window.__jbnRange[target];
          if (fn) fn(n);
        });
      });
    });
  }

  // ---------- Overview ----------
  function pageHome() {
    var pop = D.population, gdp = D.gdpUsdBn, gpc = D.gdpPerCapitaUsd;
    var html = '' +
      '<section class="hero"><img src="hero.jpg" alt="Mount Fuji, a pagoda and the Tokyo skyline drawn as rising bar charts" />' +
      '<div class="hero-text"><p class="kicker light">National Statistics Explorer · 2015–2024</p>' +
      '<h1>Japan by Numbers</h1>' +
      '<p>How many people live in Japan, how the economy is doing, how long people live — every figure with its source, its history and its context.</p>' +
      '<p class="hero-cta"><a class="btn" href="#/population">Explore the people</a> <a class="btn ghost" href="#/data">Browse all data</a></p>' +
      '</div></section>' +
      '<section class="kpi-grid">' +
      kpiCard('Population', fmtM(pop[9]), '2024', '−0.4%', 'on 2023', 'population') +
      kpiCard('Nominal GDP', '$' + (gdp[9] / 1000).toFixed(2) + ' trillion', '2024', '−4.4%', 'in US$ terms', 'economy') +
      kpiCard('GDP per capita', '$' + fmtInt(gpc[9]), '2024', '−4.0%', 'on 2023', 'economy') +
      kpiCard('Unemployment', D.unemploymentPct[9].toFixed(1) + '%', '2024', '−0.1 pp', 'on 2023', 'labour') +
      kpiCard('Consumer inflation', D.cpiPct[9].toFixed(1) + '%', '2024', '−0.5 pp', 'on 2023', 'labour') +
      kpiCard('Life expectancy', D.lifeExpectancy[9].toFixed(1) + ' years', '2024', '±0.0', 'on 2023', 'society') +
      '</section>' +
      '<div class="two-col">' +
      chartCard('ch-pop', 'Population is shrinking — every year since 2011', 'Total population, millions. World Bank WDI (SP.POP.TOTL). The Statistics Bureau’s own estimate for 1 Oct 2024 is 123.80 million.', rangeButtons('ch-pop', 10)) +
      chartCard('ch-gdp', 'The economy in dollars: up, then down on the yen', 'Nominal GDP, US$ trillion. World Bank WDI (NY.GDP.MKTP.CD). In yen the economy kept growing — ¥609 trillion in 2024.', rangeButtons('ch-gdp', 10)) +
      '</div>' +
      sectionHead('At a glance', 'Japan in twelve numbers', 'The headline figures, each with the year it belongs to and a line of context. Full tables live under Data Tables.') +
      '<div class="facts-grid">' + D.facts.map(function (f) {
        return '<div class="fact"><span class="fact-value">' + esc(f.value) + '</span>' +
          '<span class="fact-label">' + esc(f.label) + ' · ' + f.year + '</span>' +
          '<span class="fact-note">' + esc(f.note) + '</span>' +
          '<span class="fact-src">Source: ' + esc(f.source) + '</span></div>';
      }).join('') + '</div>' +
      sectionHead('Latest releases', 'Fresh from the statistical offices', 'The publications these figures come from. Dates are the release dates.') +
      '<ul class="releases">' + D.releases.map(function (r) {
        return '<li><span class="rel-date">' + esc(r.date) + '</span><div><strong>' + esc(r.title) + '</strong>' +
          '<span class="rel-pub">' + esc(r.publisher) + '</span><p>' + esc(r.note) + '</p></div></li>';
      }).join('') + '</ul>' +
      sectionHead('Explore', 'Start somewhere', 'Every section below is a full page of charts, tables and context.') +
      '<div class="explore-grid">' +
      '<a href="#/population"><strong>People</strong><span>Population, births &amp; deaths, ageing, prefectures</span></a>' +
      '<a href="#/economy"><strong>Economy</strong><span>GDP, growth, trade and what Japan makes</span></a>' +
      '<a href="#/labour"><strong>Work &amp; Prices</strong><span>Jobs, wages and the cost of living</span></a>' +
      '<a href="#/society"><strong>Health &amp; Education</strong><span>Long lives, low births, high enrolment</span></a>' +
      '<a href="#/regions"><strong>Regions</strong><span>All 47 prefectures on one tile map</span></a>' +
      '<a href="#/data"><strong>Data Tables</strong><span>Every series, 2015–2024, downloadable as CSV</span></a>' +
      '</div>';
    return { html: html, mount: mountHome };
  }

  function mountHome() {
    window.__jbnRange = {};
    var drawPop = function (n) {
      C.lineChart($('#ch-pop'), {
        years: sliceYears(n), height: 300, label: 'Population, millions',
        decimals: 1, yFmt: function (v) { return (v / 1e6).toFixed(0) + 'm'; },
        tipFmt: function (v) { return (v / 1e6).toFixed(2) + ' million'; },
        series: [{ label: 'Population', values: sliceVals(D.population, n), color: '#2f5aa8' }],
      });
    };
    var drawGdp = function (n) {
      C.lineChart($('#ch-gdp'), {
        years: sliceYears(n), height: 300, label: 'Nominal GDP, US$ trillion',
        decimals: 1, yFmt: function (v) { return '$' + (v / 1000).toFixed(1) + 't'; },
        tipFmt: function (v) { return '$' + v.toFixed(2) + ' trillion'; },
        series: [{ label: 'Nominal GDP', values: sliceVals(D.gdpUsdBn, n), color: '#c93a2e' }],
      });
    };
    window.__jbnRange['ch-pop'] = drawPop;
    window.__jbnRange['ch-gdp'] = drawGdp;
    drawPop(10); drawGdp(10);
  }

  // ---------- People ----------
  function pagePopulation() {
    var html = sectionHead('People', 'A shrinking, ageing country', 'Japan’s population has fallen every year since 2011. Fewer babies are born than people die — about 720,000 births against 1.62 million deaths in 2024 — and almost three in ten residents are now 65 or older.') +
      '<div class="two-col">' +
      chartCard('ch-pop2', 'Total population, 2015–2024', 'Millions. World Bank WDI.', rangeButtons('ch-pop2', 10)) +
      chartCard('ch-vital', 'Births fall, deaths rise', 'Births and deaths per 1,000 people. World Bank WDI (SP.DYN.CBRT.IN / SP.DYN.CDRT.IN). The gap between the lines is the natural decrease.', rangeButtons('ch-vital', 10)) +
      '</div><div class="two-col">' +
      chartCard('ch-fert', 'Fertility: 1.15 children per woman', 'Total fertility rate. World Bank WDI (SP.DYN.TFRT.IN). Replacement level is 2.1 — Japan has been below it since 1974.', rangeButtons('ch-fert', 10)) +
      chartCard('ch-age', 'Who lives here: the age mix is tilting old', 'Share of the population by age group, %. World Bank WDI (SP.POP.65UP.TO.ZS / SP.POP.0014.TO.ZS).', '') +
      '</div>' +
      sectionHead('Where people live', 'The ten largest prefectures', 'Tokyo alone holds 11.5% of the country. The top five prefectures hold 37.9%. Full ranking under Regions.') +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>#</th><th>Prefecture</th><th>Population (2024)</th><th>Share of Japan</th><th>Change vs 2023</th></tr></thead><tbody>' +
      topPrefectures(10).map(function (p, i) {
        return '<tr><td>' + (i + 1) + '</td><td><a href="#/regions">' + esc(p.n) + ' <span class="ja">' + esc(p.ja) + '</span></a></td>' +
          '<td>' + fmtInt(p.pop) + '</td><td>' + (p.pop / NATIONAL_2024 * 100).toFixed(1) + '%</td>' +
          '<td class="' + (p.chg >= 0 ? 'pos' : 'neg') + '">' + (p.chg >= 0 ? '+' : '') + fmtInt(p.chg) + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<p class="chart-note">Source: Statistics Bureau of Japan, Population Estimates, 1 October 2024. <a href="#/regions">See all 47 prefectures →</a></p>';
    return { html: html, mount: mountPopulation };
  }

  function topPrefectures(n) {
    return D.prefectures.slice().sort(function (a, b) { return b.pop - a.pop; }).slice(0, n);
  }

  function mountPopulation() {
    window.__jbnRange = {};
    var drawPop = function (n) {
      C.lineChart($('#ch-pop2'), {
        years: sliceYears(n), height: 300, label: 'Population',
        yFmt: function (v) { return (v / 1e6).toFixed(0) + 'm'; },
        tipFmt: function (v) { return (v / 1e6).toFixed(2) + ' million'; },
        series: [{ label: 'Population', values: sliceVals(D.population, n), color: '#2f5aa8' }],
      });
    };
    var drawVital = function (n) {
      C.lineChart($('#ch-vital'), {
        years: sliceYears(n), height: 300, label: 'Births and deaths per 1,000',
        decimals: 1,
        series: [
          { label: 'Births', values: sliceVals(D.birthRate, n), color: '#1f7a6d' },
          { label: 'Deaths', values: sliceVals(D.deathRate, n), color: '#c93a2e' },
        ],
      });
    };
    var drawFert = function (n) {
      C.barChart($('#ch-fert'), {
        years: sliceYears(n), height: 300, label: 'Fertility rate',
        values: sliceVals(D.fertility, n), decimals: 2, ymin: 0, color: '#c98f2e',
      });
    };
    window.__jbnRange['ch-pop2'] = drawPop;
    window.__jbnRange['ch-vital'] = drawVital;
    window.__jbnRange['ch-fert'] = drawFert;
    drawPop(10); drawVital(10); drawFert(10);
    C.hbars($('#ch-age'), {
      rows: [
        { label: 'Aged 65+ · 2024', value: D.share65PlusPct[9], color: '#c93a2e' },
        { label: 'Aged 65+ · 2015', value: D.share65PlusPct[0], color: '#e0a49e' },
        { label: 'Aged 15–64 · 2024', value: 100 - D.share65PlusPct[9] - D.shareUnder15Pct[9], color: '#2f5aa8' },
        { label: 'Aged 15–64 · 2015', value: 100 - D.share65PlusPct[0] - D.shareUnder15Pct[0], color: '#9db4dd' },
        { label: 'Under 15 · 2024', value: D.shareUnder15Pct[9], color: '#1f7a6d' },
        { label: 'Under 15 · 2015', value: D.shareUnder15Pct[0], color: '#9ccbc2' },
      ],
      fmt: function (v) { return v.toFixed(1) + '%'; },
    });
  }

  // ---------- Economy ----------
  function pageEconomy() {
    var html = sectionHead('Economy', 'The world’s fourth-largest economy', 'Nominal GDP was $4.19 trillion in 2024 — behind the United States, China and Germany. In dollars it has shrunk since 2021, but that is mostly the yen: in yen, GDP reached a record ¥609 trillion in 2024.') +
      '<div class="two-col">' +
      chartCard('ch-gdp2', 'Nominal GDP, 2015–2024', 'US$ trillion. World Bank WDI (NY.GDP.MKTP.CD).', rangeButtons('ch-gdp2', 10)) +
      chartCard('ch-gpc', 'GDP per person', 'Current US$. World Bank WDI (NY.GDP.PCAP.CD). The dollar figure fell from $41,581 in 2021 to $33,797 in 2024 as the yen weakened.', rangeButtons('ch-gpc', 10)) +
      '</div><div class="two-col">' +
      chartCard('ch-growth', 'Real growth: one pandemic hole, then a crawl', 'Annual change in real GDP, %. World Bank WDI (NY.GDP.MKTP.KD.ZG). 2020 fell 4.3%; 2021 bounced 3.6%.', rangeButtons('ch-growth', 10)) +
      chartCard('ch-sectors', 'What Japan makes: services dominate', 'Share of GDP, 2024. World Bank WDI. Services 71.4%, industry 26.8%, agriculture 1.0%; the rest is net taxes on products.', '') +
      '</div>' +
      chartCard('ch-trade', 'Trade: exports $921bn, imports $958bn', 'Goods and services, current US$ billion. World Bank WDI (NE.EXP.GNFS.CD / NE.IMP.GNFS.CD). Japan ran a goods-and-services deficit of about $37bn in 2024 — imports have exceeded exports every year since 2022.', rangeButtons('ch-trade', 10));
    return { html: html, mount: mountEconomy };
  }

  function mountEconomy() {
    window.__jbnRange = {};
    var drawGdp = function (n) {
      C.lineChart($('#ch-gdp2'), {
        years: sliceYears(n), height: 300, label: 'Nominal GDP',
        yFmt: function (v) { return '$' + (v / 1000).toFixed(1) + 't'; },
        tipFmt: function (v) { return '$' + v.toFixed(2) + ' trillion'; },
        series: [{ label: 'Nominal GDP', values: sliceVals(D.gdpUsdBn, n), color: '#c93a2e' }],
      });
    };
    var drawGpc = function (n) {
      C.lineChart($('#ch-gpc'), {
        years: sliceYears(n), height: 300, label: 'GDP per capita',
        yFmt: function (v) { return '$' + (v / 1000).toFixed(0) + 'k'; },
        tipFmt: function (v) { return '$' + fmtInt(v); },
        series: [{ label: 'GDP per capita', values: sliceVals(D.gdpPerCapitaUsd, n), color: '#2f5aa8' }],
      });
    };
    var drawGrowth = function (n) {
      C.barChart($('#ch-growth'), {
        years: sliceYears(n), height: 300, label: 'Real GDP growth',
        values: sliceVals(D.realGrowthPct, n), decimals: 1, color: '#1f7a6d',
      });
    };
    var drawTrade = function (n) {
      C.lineChart($('#ch-trade'), {
        years: sliceYears(n), height: 320, label: 'Exports and imports, US$ billion',
        yFmt: function (v) { return '$' + v.toFixed(0) + 'bn'; },
        tipFmt: function (v) { return '$' + fmtInt(Math.round(v)) + ' million'; },
        series: [
          { label: 'Exports', values: sliceVals(D.exportsUsdBn, n), color: '#1f7a6d' },
          { label: 'Imports', values: sliceVals(D.importsUsdBn, n), color: '#c93a2e' },
        ],
      });
    };
    window.__jbnRange['ch-gdp2'] = drawGdp;
    window.__jbnRange['ch-gpc'] = drawGpc;
    window.__jbnRange['ch-growth'] = drawGrowth;
    window.__jbnRange['ch-trade'] = drawTrade;
    drawGdp(10); drawGpc(10); drawGrowth(10); drawTrade(10);
    var donutHost = $('#ch-sectors');
    donutHost.innerHTML = '<div class="donut-wrap"><div class="donut-host"></div><ul class="donut-legend">' +
      D.sectors2024.map(function (s, i) {
        return '<li><span class="swatch" style="background:' + C.PALETTE[i % C.PALETTE.length] + '"></span>' +
          esc(s.name) + ' — <strong>' + s.share.toFixed(1) + '%</strong></li>';
      }).join('') + '</ul></div>';
    C.donut($('.donut-host', donutHost), {
      parts: D.sectors2024.map(function (s, i) { return { label: s.name, value: s.share, color: C.PALETTE[i % C.PALETTE.length] }; }),
      centre: '71.4%', centreSub: 'services',
    });
  }

  // ---------- Work & Prices ----------
  function pageLabour() {
    var html = sectionHead('Work & Prices', 'Near-full employment, prices rising again', 'Unemployment has sat below 3% for a decade — 2.5% in 2024, among the lowest in the OECD. After thirty years of flat prices, inflation returned: 2.5% in 2022, 3.3% in 2023, 2.7% in 2024.') +
      '<div class="two-col">' +
      chartCard('ch-unemp', 'Unemployment: 3.4% → 2.5%', 'Unemployment as % of the labour force. World Bank WDI (SL.UEM.TOTL.ZS), modelled ILO estimate. Youth unemployment (15–24) was 3.9% in 2024.', rangeButtons('ch-unemp', 10)) +
      chartCard('ch-cpi', 'Inflation is back after decades near zero', 'Consumer prices, annual %. World Bank WDI (FP.CPI.TOTL.ZG). Prices fell in 2016, 2020 and 2021; they have risen every year since.', rangeButtons('ch-cpi', 10)) +
      '</div>' +
      chartCard('ch-lf', 'The labour force keeps growing — despite the shrinking population', 'Labour force, millions. World Bank WDI (SL.TLF.TOTL.IN). More women and older workers joining the workforce has offset the population decline: 65.9 million in 2015, 69.5 million in 2024.', rangeButtons('ch-lf', 10)) +
      '<div class="note-cards">' +
      '<div class="note-card"><strong>63.3%</strong><span>labour-force participation among people aged 15+ (2024)</span></div>' +
      '<div class="note-card"><strong>3.9%</strong><span>youth unemployment, ages 15–24 (2024)</span></div>' +
      '<div class="note-card"><strong>¥307,400</strong><span>average monthly gross pay (2021, all workers)</span></div>' +
      '<div class="note-card"><strong>67.8m</strong><span>people employed in 2024 (labour force minus unemployed)</span></div>' +
      '</div>' +
      '<p class="chart-note">Sources: World Bank WDI; ILO modelled estimates. Pay figure: Statistics Bureau wage data as reported in 2021.</p>';
    return { html: html, mount: mountLabour };
  }

  function mountLabour() {
    window.__jbnRange = {};
    var drawUnemp = function (n) {
      C.lineChart($('#ch-unemp'), {
        years: sliceYears(n), height: 300, label: 'Unemployment rate',
        decimals: 1,
        series: [{ label: 'Unemployment', values: sliceVals(D.unemploymentPct, n), color: '#2f5aa8' }],
      });
    };
    var drawCpi = function (n) {
      C.barChart($('#ch-cpi'), {
        years: sliceYears(n), height: 300, label: 'CPI inflation',
        values: sliceVals(D.cpiPct, n), decimals: 1, color: '#c93a2e',
      });
    };
    var drawLf = function (n) {
      C.lineChart($('#ch-lf'), {
        years: sliceYears(n), height: 300, label: 'Labour force',
        yFmt: function (v) { return (v / 1e6).toFixed(0) + 'm'; },
        tipFmt: function (v) { return (v / 1e6).toFixed(2) + ' million'; },
        series: [{ label: 'Labour force', values: sliceVals(D.labourForce, n), color: '#1f7a6d' }],
      });
    };
    window.__jbnRange['ch-unemp'] = drawUnemp;
    window.__jbnRange['ch-cpi'] = drawCpi;
    window.__jbnRange['ch-lf'] = drawLf;
    drawUnemp(10); drawCpi(10); drawLf(10);
  }

  // ---------- Health & Education ----------
  function pageSociety() {
    var html = sectionHead('Health & Education', 'Long lives, few children, full classrooms', 'A baby born in Japan in 2024 can expect to live 84.0 years — among the longest in the world. At the same time the country has one of the lowest fertility rates anywhere, and two in three young people go on to tertiary education.') +
      '<div class="two-col">' +
      chartCard('ch-life', 'Life expectancy: 83.8 → 84.0 years', 'Years at birth. World Bank WDI (SP.DYN.LE00.IN). It dipped in 2022, in the pandemic’s wake, then steadied. Men 81.1, women 87.1 (2023).', rangeButtons('ch-life', 10)) +
      chartCard('ch-tert', 'Two in three go on to higher education', 'Gross enrolment ratio in tertiary education, %. World Bank WDI (SE.TER.ENRR). 2024 not yet published.', rangeButtons('ch-tert', 10)) +
      '</div>' +
      '<div class="two-col">' +
      chartCard('ch-age2', 'The age pyramid is upside down', 'Share of the population by age group, %. In 2015 the 65+ group was already 26.9%; by 2024 it was 29.8%, while children under 15 fell to 11.4%.', '') +
      chartCard('ch-birth', 'Births per 1,000 people: 8.0 → 5.7', 'Crude birth rate. World Bank WDI (SP.DYN.CBRT.IN). Births numbered 720,988 in 2024 — the fewest on record.', rangeButtons('ch-birth', 10)) +
      '</div>';
    return { html: html, mount: mountSociety };
  }

  function mountSociety() {
    window.__jbnRange = {};
    var drawLife = function (n) {
      C.lineChart($('#ch-life'), {
        years: sliceYears(n), height: 300, label: 'Life expectancy',
        decimals: 1, ymin: 83,
        series: [{ label: 'Life expectancy', values: sliceVals(D.lifeExpectancy, n), color: '#1f7a6d' }],
      });
    };
    var drawTert = function (n) {
      C.lineChart($('#ch-tert'), {
        years: sliceYears(n), height: 300, label: 'Tertiary enrolment',
        decimals: 1,
        series: [{ label: 'Tertiary enrolment', values: sliceVals(D.tertiaryEnrolmentPct, n), color: '#2f5aa8' }],
      });
    };
    var drawBirth = function (n) {
      C.barChart($('#ch-birth'), {
        years: sliceYears(n), height: 300, label: 'Birth rate',
        values: sliceVals(D.birthRate, n), decimals: 1, ymin: 0, color: '#c98f2e',
      });
    };
    window.__jbnRange['ch-life'] = drawLife;
    window.__jbnRange['ch-tert'] = drawTert;
    window.__jbnRange['ch-birth'] = drawBirth;
    drawLife(10); drawTert(10); drawBirth(10);
    C.hbars($('#ch-age2'), {
      rows: [
        { label: 'Aged 65+ · 2024', value: D.share65PlusPct[9], color: '#c93a2e' },
        { label: 'Aged 65+ · 2015', value: D.share65PlusPct[0], color: '#e0a49e' },
        { label: 'Aged 15–64 · 2024', value: 100 - D.share65PlusPct[9] - D.shareUnder15Pct[9], color: '#2f5aa8' },
        { label: 'Aged 15–64 · 2015', value: 100 - D.share65PlusPct[0] - D.shareUnder15Pct[0], color: '#9db4dd' },
        { label: 'Under 15 · 2024', value: D.shareUnder15Pct[9], color: '#1f7a6d' },
        { label: 'Under 15 · 2015', value: D.shareUnder15Pct[0], color: '#9ccbc2' },
      ],
      fmt: function (v) { return v.toFixed(1) + '%'; },
    });
  }

  // ---------- Regions ----------
  function density(p) { return p.pop / p.area; }
  function share(p) { return p.pop / NATIONAL_2024 * 100; }

  function pageRegions() {
    var html = sectionHead('Regions', 'All 47 prefectures, on one map', 'Each tile is one prefecture, placed roughly where it sits on the map. Colour shows population density — Tokyo is darkest by far. Click a tile for its numbers; use the table below to sort, search and compare.') +
      '<div class="region-controls"><span class="region-label">Highlight region:</span>' +
      ['All', 'Hokkaido', 'Tohoku', 'Kanto', 'Chubu', 'Kansai', 'Chugoku', 'Shikoku', 'Kyushu'].map(function (r, i) {
        return '<button type="button" class="chip' + (i === 0 ? ' on' : '') + '" data-region="' + r + '">' + r + '</button>';
      }).join('') + '</div>' +
      '<div class="map-wrap"><div id="cartogram"></div>' +
      '<div class="map-legend"><span><i style="background:#f3e2de"></i>under 100/km²</span><span><i style="background:#e0a49e"></i>100–300</span><span><i style="background:#c93a2e"></i>300–1,000</span><span><i style="background:#8e1f16"></i>over 1,000</span><span><i style="background:#17233f"></i>Tokyo: 6,462</span></div>' +
      '<div id="pref-detail" class="pref-detail"><p class="muted">Click any prefecture tile to see its numbers here.</p></div></div>' +
      sectionHead('Compare two prefectures', 'Pick any two', 'Population, density, area and share of Japan, side by side.') +
      '<div class="compare"><label>First <select id="cmp-a"></select></label><label>Second <select id="cmp-b"></select></label>' +
      '<div id="cmp-out" class="compare-out"></div></div>' +
      sectionHead('The full ranking', '47 prefectures, 1 October 2024', 'Population from the Statistics Bureau’s Population Estimates; density is population divided by area. Click a column heading to sort; type to filter.') +
      '<div class="table-tools"><input id="pref-search" type="search" placeholder="Search prefectures — try “Osaka” or “Hokkaido”" aria-label="Search prefectures" />' +
      '<span id="pref-count" class="muted"></span></div>' +
      '<div class="table-wrap"><table class="data-table sortable" id="pref-table"><thead><tr>' +
      '<th data-key="rank">#</th><th data-key="n">Prefecture</th><th data-key="pop">Population</th><th data-key="share">Share</th><th data-key="density">Density /km²</th><th data-key="area">Area km²</th><th data-key="chg">Change vs 2023</th>' +
      '</tr></thead><tbody></tbody></table></div>' +
      '<p class="chart-note">Source: Statistics Bureau of Japan, Population Estimates, 1 Oct 2024; areas from the Geospatial Information Authority of Japan. Population includes foreign residents.</p>';
    return { html: html, mount: mountRegions };
  }

  function densityColor(d) {
    if (d > 5000) return '#17233f';
    if (d > 1000) return '#8e1f16';
    if (d > 300) return '#c93a2e';
    if (d > 100) return '#e0a49e';
    return '#f3e2de';
  }

  function mountRegions() {
    var COLS = 11, ROWS = 13, TILE = 46, GAP = 5;
    var host = $('#cartogram');
    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + (COLS * (TILE + GAP) + GAP) + ' ' + (ROWS * (TILE + GAP) + GAP));
    svg.setAttribute('class', 'carto-svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Tile map of Japan’s 47 prefectures');
    var selected = null;
    var tiles = {};
    D.prefectures.forEach(function (p) {
      var x = GAP + p.grid[0] * (TILE + GAP);
      var y = GAP + p.grid[1] * (TILE + GAP);
      var g = document.createElementNS(svgNS, 'g');
      g.setAttribute('class', 'carto-tile');
      g.setAttribute('data-region', p.region);
      var rect = document.createElementNS(svgNS, 'rect');
      rect.setAttribute('x', x); rect.setAttribute('y', y);
      rect.setAttribute('width', TILE); rect.setAttribute('height', TILE);
      rect.setAttribute('rx', 4);
      rect.setAttribute('fill', densityColor(density(p)));
      var title = document.createElementNS(svgNS, 'title');
      title.textContent = p.n + ' — ' + fmtInt(p.pop) + ' people, ' + fmtInt(Math.round(density(p))) + '/km²';
      rect.appendChild(title);
      var label = document.createElementNS(svgNS, 'text');
      label.setAttribute('x', x + TILE / 2); label.setAttribute('y', y + TILE / 2 + 4);
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('class', 'carto-label');
      label.textContent = p.n;
      g.appendChild(rect); g.appendChild(label);
      g.addEventListener('click', function () { selectPref(p, g); });
      svg.appendChild(g);
      tiles[p.n] = g;
    });
    host.appendChild(svg);

    function selectPref(p, g) {
      if (selected) selected.classList.remove('selected');
      selected = g; g.classList.add('selected');
      $('#pref-detail').innerHTML =
        '<h3>' + esc(p.n) + ' <span class="ja">' + esc(p.ja) + '</span> · ' + esc(p.region) + '</h3>' +
        '<div class="pref-stats">' +
        '<div><strong>' + fmtInt(p.pop) + '</strong><span>people (1 Oct 2024)</span></div>' +
        '<div><strong>#' + rankOf(p) + ' of 47</strong><span>by population</span></div>' +
        '<div><strong>' + share(p).toFixed(2) + '%</strong><span>of Japan</span></div>' +
        '<div><strong>' + fmtInt(Math.round(density(p))) + '/km²</strong><span>density</span></div>' +
        '<div><strong>' + fmtInt(p.area) + ' km²</strong><span>area</span></div>' +
        '<div><strong class="' + (p.chg >= 0 ? 'pos' : 'neg') + '">' + (p.chg >= 0 ? '+' : '') + fmtInt(p.chg) + '</strong><span>change vs 2023</span></div>' +
        '</div>';
    }
    function rankOf(p) {
      return topPrefectures(47).indexOf(p) + 1;
    }

    $$('.chip', $('.region-controls')).forEach(function (chip) {
      chip.addEventListener('click', function () {
        $$('.chip', $('.region-controls')).forEach(function (c) { c.classList.toggle('on', c === chip); });
        var r = chip.getAttribute('data-region');
        $$('.carto-tile', svg).forEach(function (t) {
          t.classList.toggle('dim', r !== 'All' && t.getAttribute('data-region') !== r);
        });
      });
    });

    // Compare tool
    var opts = D.prefectures.slice().sort(function (a, b) { return b.pop - a.pop; })
      .map(function (p) { return '<option value="' + esc(p.n) + '">' + esc(p.n) + '</option>'; }).join('');
    var selA = $('#cmp-a'), selB = $('#cmp-b');
    selA.innerHTML = opts; selB.innerHTML = opts;
    selA.value = 'Tokyo'; selB.value = 'Osaka';
    function drawCompare() {
      var a = D.prefectures.find(function (p) { return p.n === selA.value; });
      var b = D.prefectures.find(function (p) { return p.n === selB.value; });
      var rows = [
        { label: 'Population', va: a.pop, vb: b.pop, fmt: fmtInt },
        { label: 'Density /km²', va: Math.round(density(a)), vb: Math.round(density(b)), fmt: fmtInt },
        { label: 'Area km²', va: a.area, vb: b.area, fmt: fmtInt },
        { label: 'Share of Japan', va: share(a), vb: share(b), fmt: function (v) { return v.toFixed(2) + '%'; } },
      ];
      $('#cmp-out').innerHTML = rows.map(function (r) {
        var max = Math.max(r.va, r.vb);
        return '<div class="cmp-row"><span class="cmp-label">' + r.label + '</span>' +
          '<div class="cmp-bars"><div class="cmp-bar"><i style="width:' + (r.va / max * 100).toFixed(1) + '%"></i><b>' + esc(a.n) + ' ' + r.fmt(r.va) + '</b></div>' +
          '<div class="cmp-bar b"><i style="width:' + (r.vb / max * 100).toFixed(1) + '%"></i><b>' + esc(b.n) + ' ' + r.fmt(r.vb) + '</b></div></div></div>';
      }).join('');
    }
    selA.addEventListener('change', drawCompare);
    selB.addEventListener('change', drawCompare);
    drawCompare();

    // Sortable, searchable table
    var rows = D.prefectures.slice().sort(function (a, b) { return b.pop - a.pop; })
      .map(function (p, i) { return { rank: i + 1, n: p.n, ja: p.ja, pop: p.pop, share: share(p), density: density(p), area: p.area, chg: p.chg, region: p.region }; });
    var sortKey = 'pop', sortDir = -1, query = '';
    var tbody = $('#pref-table tbody');
    function renderTable() {
      var list = rows.filter(function (r) {
        return !query || (r.n + ' ' + r.ja + ' ' + r.region).toLowerCase().indexOf(query) !== -1;
      }).sort(function (a, b) {
        var va = a[sortKey], vb = b[sortKey];
        if (typeof va === 'string') return sortDir * va.localeCompare(vb);
        return sortDir * (va - vb);
      });
      tbody.innerHTML = list.map(function (r) {
        return '<tr><td>' + r.rank + '</td><td>' + esc(r.n) + ' <span class="ja">' + esc(r.ja) + '</span></td>' +
          '<td>' + fmtInt(r.pop) + '</td><td>' + r.share.toFixed(2) + '%</td>' +
          '<td>' + fmtInt(Math.round(r.density)) + '</td><td>' + fmtInt(r.area) + '</td>' +
          '<td class="' + (r.chg >= 0 ? 'pos' : 'neg') + '">' + (r.chg >= 0 ? '+' : '') + fmtInt(r.chg) + '</td></tr>';
      }).join('');
      $('#pref-count').textContent = list.length + ' of 47 prefectures';
    }
    $$('#pref-table th').forEach(function (th) {
      th.addEventListener('click', function () {
        var k = th.getAttribute('data-key');
        if (sortKey === k) sortDir = -sortDir; else { sortKey = k; sortDir = k === 'n' ? 1 : -1; }
        $$('#pref-table th').forEach(function (t) { t.classList.remove('sorted'); });
        th.classList.add('sorted');
        renderTable();
      });
    });
    $('#pref-search').addEventListener('input', function (e) {
      query = e.target.value.trim().toLowerCase();
      renderTable();
    });
    renderTable();
    selectPref(D.prefectures.find(function (p) { return p.n === 'Tokyo'; }), tiles['Tokyo']);
  }

  // ---------- Data Tables ----------
  var TABLES = [
    { id: 'population', name: 'Total population', unit: 'persons', values: D.population, source: 'World Bank WDI SP.POP.TOTL', fmt: fmtInt },
    { id: 'gdp', name: 'Nominal GDP', unit: 'current US$ bn', values: D.gdpUsdBn, source: 'World Bank WDI NY.GDP.MKTP.CD', fmt: function (v) { return v.toFixed(2); } },
    { id: 'gdp-pc', name: 'GDP per capita', unit: 'current US$', values: D.gdpPerCapitaUsd, source: 'World Bank WDI NY.GDP.PCAP.CD', fmt: fmtInt },
    { id: 'growth', name: 'Real GDP growth', unit: '% per year', values: D.realGrowthPct, source: 'World Bank WDI NY.GDP.MKTP.KD.ZG', fmt: function (v) { return v.toFixed(1); } },
    { id: 'unemp', name: 'Unemployment rate', unit: '% of labour force', values: D.unemploymentPct, source: 'World Bank WDI SL.UEM.TOTL.ZS (ILO)', fmt: function (v) { return v.toFixed(2); } },
    { id: 'cpi', name: 'Consumer price inflation', unit: '% per year', values: D.cpiPct, source: 'World Bank WDI FP.CPI.TOTL.ZG', fmt: function (v) { return v.toFixed(2); } },
    { id: 'life', name: 'Life expectancy at birth', unit: 'years', values: D.lifeExpectancy, source: 'World Bank WDI SP.DYN.LE00.IN', fmt: function (v) { return v.toFixed(2); } },
    { id: 'fert', name: 'Fertility rate', unit: 'births per woman', values: D.fertility, source: 'World Bank WDI SP.DYN.TFRT.IN', fmt: function (v) { return v.toFixed(2); } },
    { id: 'births', name: 'Crude birth rate', unit: 'per 1,000 people', values: D.birthRate, source: 'World Bank WDI SP.DYN.CBRT.IN', fmt: function (v) { return v.toFixed(1); } },
    { id: 'deaths', name: 'Crude death rate', unit: 'per 1,000 people', values: D.deathRate, source: 'World Bank WDI SP.DYN.CDRT.IN', fmt: function (v) { return v.toFixed(1); } },
    { id: 'lf', name: 'Labour force', unit: 'persons', values: D.labourForce, source: 'World Bank WDI SL.TLF.TOTL.IN', fmt: fmtInt },
    { id: 'tert', name: 'Tertiary school enrolment', unit: '% gross', values: D.tertiaryEnrolmentPct, source: 'World Bank WDI SE.TER.ENRR', fmt: function (v) { return v === null ? '—' : v.toFixed(2); } },
    { id: 'age65', name: 'Population aged 65 and above', unit: '% of total', values: D.share65PlusPct, source: 'World Bank WDI SP.POP.65UP.TO.ZS', fmt: function (v) { return v.toFixed(2); } },
    { id: 'age014', name: 'Population aged 0–14', unit: '% of total', values: D.shareUnder15Pct, source: 'World Bank WDI SP.POP.0014.TO.ZS', fmt: function (v) { return v.toFixed(2); } },
    { id: 'exp', name: 'Exports of goods and services', unit: 'current US$ bn', values: D.exportsUsdBn, source: 'World Bank WDI NE.EXP.GNFS.CD', fmt: function (v) { return v.toFixed(2); } },
    { id: 'imp', name: 'Imports of goods and services', unit: 'current US$ bn', values: D.importsUsdBn, source: 'World Bank WDI NE.IMP.GNFS.CD', fmt: function (v) { return v.toFixed(2); } },
  ];

  function downloadCsv(filename, rows) {
    var csv = rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(','); }).join('\n');
    var blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function pageData() {
    var html = sectionHead('Data Tables', 'Every series, 2015–2024', 'The full numbers behind every chart on this site. Each table downloads as a CSV file — open it in a spreadsheet, quote it, check it. “—” means the source has not published that year yet.') +
      TABLES.map(function (t) {
        return '<section class="data-table-block" id="tbl-' + t.id + '">' +
          '<div class="data-table-head"><div><h3>' + esc(t.name) + '</h3><p class="muted">' + esc(t.unit) + ' · ' + esc(t.source) + '</p></div>' +
          '<button type="button" class="btn small" data-csv="' + t.id + '">Download CSV</button></div>' +
          '<div class="table-wrap"><table class="data-table years"><thead><tr><th>Year</th>' +
          YEARS.map(function (y) { return '<th>' + y + '</th>'; }).join('') + '</tr></thead>' +
          '<tbody><tr><th>' + esc(t.name) + '</th>' +
          t.values.map(function (v) { return '<td>' + (v === null ? '—' : t.fmt(v)) + '</td>'; }).join('') +
          '</tr></tbody></table></div></section>';
      }).join('') +
      '<p class="chart-note">All series: World Bank World Development Indicators, accessed 28 November 2026. Prefecture figures live under <a href="#/regions">Regions</a>.</p>';
    return { html: html, mount: mountData };
  }

  function mountData() {
    $$('[data-csv]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var t = TABLES.find(function (x) { return x.id === btn.getAttribute('data-csv'); });
        var rows = [['Indicator', t.name], ['Unit', t.unit], ['Source', t.source], ['Year'].concat(YEARS)];
        rows.push(['Value'].concat(t.values.map(function (v) { return v === null ? '' : v; })));
        downloadCsv('japan-' + t.id + '-2015-2024.csv', rows);
      });
    });
  }

  // ---------- Methods & Sources ----------
  function pageMethod() {
    var html = sectionHead('Methods & Sources', 'How to read these numbers', 'A statistics site is only as good as its sources. Everything on this site comes from the publications below; nothing is modelled by us, and nothing is estimated except where the source itself says so.') +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>Publisher</th><th>What we use</th><th>Series</th></tr></thead><tbody>' +
      '<tr><td>World Bank — World Development Indicators</td><td>National series, 2015–2024</td><td>Population, GDP, growth, unemployment, CPI, life expectancy, fertility, births &amp; deaths, labour force, enrolment, age shares, trade, sector shares</td></tr>' +
      '<tr><td>Statistics Bureau of Japan — Population Estimates</td><td>National and prefecture populations, 1 Oct 2024</td><td>Prefecture populations and year-on-year change; national total 123.80 million</td></tr>' +
      '<tr><td>Geospatial Information Authority of Japan</td><td>Prefecture areas</td><td>Density = population ÷ area</td></tr>' +
      '<tr><td>Cabinet Office — National Accounts</td><td>Nominal GDP in yen, 2024</td><td>¥609.29 trillion</td></tr>' +
      '<tr><td>Ministry of Health, Labour and Welfare — Vital Statistics</td><td>Births and deaths, 2024</td><td>720,988 births; 1.62 million deaths</td></tr>' +
      '<tr><td>ILO — Modelled estimates</td><td>Unemployment, labour-force participation</td><td>As published through the World Bank</td></tr>' +
      '<tr><td>IMF — World Economic Outlook, Oct 2025</td><td>Cross-checks and world rankings</td><td>GDP rank 4th; population rank 12th</td></tr>' +
      '</tbody></table></div>' +
      '<div class="two-col text-cols">' +
      '<div><h3>Definitions</h3><ul class="def-list">' +
      '<li><strong>Nominal GDP</strong> — the value of all goods and services produced, at current prices, in US dollars at market exchange rates. The dollar figure moves with the yen.</li>' +
      '<li><strong>Real GDP growth</strong> — the change in GDP after removing price changes.</li>' +
      '<li><strong>Unemployment rate</strong> — unemployed people as a share of the labour force (ILO modelled estimate).</li>' +
      '<li><strong>Total fertility rate</strong> — the average number of children a woman would have if she lived through her childbearing years at current age-specific rates. Replacement is 2.1.</li>' +
      '<li><strong>Density</strong> — prefecture population divided by its land area, people per km².</li>' +
      '</ul></div>' +
      '<div><h3>What to watch out for</h3><ul class="def-list">' +
      '<li>National totals differ slightly between sources: the World Bank’s mid-year population for 2024 is 123.98 million; the Statistics Bureau’s 1 October estimate is 123.80 million. Both are correct — they count at different dates.</li>' +
      '<li>Prefecture populations for non-census years are estimates, not counts; the census runs every five years.</li>' +
      '<li>GDP in US dollars fell in 2022–2024 while GDP in yen rose. Read the dollar series as “size in world money”, not as “the economy shrank”.</li>' +
      '<li>Tertiary enrolment for 2024 had not been published when this site was compiled; the table shows “—” rather than a guess.</li>' +
      '</ul></div></div>' +
      '<h3>Update log</h3><ul class="def-list"><li><strong>28 November 2026</strong> — First edition. National series through 2024 (World Bank WDI); prefecture populations at 1 October 2024; 2025 census preliminary counts noted where relevant.</li></ul>';
    return { html: html, mount: null };
  }

  // ---------- About ----------
  function pageAbout() {
    var html = sectionHead('About', D.about.name, D.about.tagline) +
      '<div class="two-col text-cols"><div><h3>Why this site exists</h3><p>' + esc(D.about.purpose) + '</p>' +
      '<p>Japan is the world’s fourth-largest economy and its oldest large society. Those two facts pull in opposite directions, and the tension between them — a rich country with fewer and fewer people — is the story these numbers tell.</p></div>' +
      '<div><h3>What it is — and is not</h3><ul class="def-list">' +
      '<li>An <strong>independent reader</strong> of public statistics, built by one person with a browser and a spreadsheet.</li>' +
      '<li><strong>Not</strong> an official publication. For the authoritative figures, go to the Statistics Bureau of Japan (stat.go.jp) and the World Bank (data.worldbank.org).</li>' +
      '<li>All design, text and charts are original to this site. The hero illustration was drawn for it. Figures are facts, and facts belong to their publishers — cited on every page.</li>' +
      '<li>Nothing on this site phones home: no analytics, no tracking, no external requests at all. The whole site is static files.</li>' +
      '</ul></div></div>' +
      '<h3>Colophon</h3><p class="lede">Built as a single static site: one HTML shell, one stylesheet, one data file and one chart kit — no build step, no framework, no network requests. Charts are hand-drawn SVG. The tile map is a cartogram: every prefecture gets one equal tile, placed roughly where it sits in the country.</p>' +
      '<p><a class="btn" href="#/data">Browse the data tables</a></p>';
    return { html: html, mount: null };
  }

  // ---------- Router ----------
  var PAGES = {
    '': pageHome,
    'population': pagePopulation,
    'economy': pageEconomy,
    'labour': pageLabour,
    'society': pageSociety,
    'regions': pageRegions,
    'data': pageData,
    'method': pageMethod,
    'about': pageAbout,
  };
  var TITLES = {
    '': 'Japan by Numbers — National Statistics Explorer',
    'population': 'People — Japan by Numbers',
    'economy': 'Economy — Japan by Numbers',
    'labour': 'Work & Prices — Japan by Numbers',
    'society': 'Health & Education — Japan by Numbers',
    'regions': 'Regions — Japan by Numbers',
    'data': 'Data Tables — Japan by Numbers',
    'method': 'Methods & Sources — Japan by Numbers',
    'about': 'About — Japan by Numbers',
  };

  function render() {
    var route = (location.hash || '#/').replace(/^#\/?/, '').split('?')[0];
    if (!PAGES[route]) route = '';
    var page = PAGES[route]();
    $$('#main-nav a').forEach(function (a) {
      a.classList.toggle('on', a.getAttribute('href') === '#/' + route);
    });
    var view = $('#view');
    view.innerHTML = page.html;
    document.title = TITLES[route];
    bindRangeButtons(view);
    if (page.mount) page.mount();
    window.scrollTo(0, 0);
    window.__shotReady = true;
  }

  function buildNav() {
    $('#main-nav').innerHTML = NAV.map(function (n) {
      return '<a href="#/' + n.route + '">' + esc(n.label) + '</a>';
    }).join('');
  }

  buildNav();
  window.addEventListener('hashchange', function () { window.__shotReady = false; render(); });
  render();
})();
