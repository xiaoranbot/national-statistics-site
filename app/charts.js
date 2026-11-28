// Japan by Numbers — tiny SVG chart kit (no dependencies, no network).
// Every chart is drawn from the data in data.js and scales to its container.
// Colours match the site palette: ink, vermillion, gold, teal, blue.
(function () {
  'use strict';

  var INK = '#17233f';
  var MUTED = '#5b6472';
  var GRID = '#e6e0d2';
  var RED = '#c93a2e';
  var GOLD = '#c98f2e';
  var TEAL = '#1f7a6d';
  var BLUE = '#2f5aa8';
  var PALETTE = [RED, BLUE, TEAL, GOLD, '#7a5ea8', '#3d8a99'];

  function el(tag, attrs, parent) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  function fmt(n, digits) {
    if (n === null || n === undefined || isNaN(n)) return 'n/a';
    return Number(n).toLocaleString('en-US', {
      minimumFractionDigits: digits || 0,
      maximumFractionDigits: digits || 0,
    });
  }

  function niceNum(v) {
    if (v === 0) return 0;
    var p = Math.pow(10, Math.floor(Math.log10(Math.abs(v))));
    var f = v / p;
    var nf = f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10;
    return nf * p;
  }

  function axisTicks(min, max, count) {
    var span = max - min || 1;
    var step = niceNum(span / (count || 4));
    var start = Math.floor(min / step) * step;
    var ticks = [];
    for (var v = start; v <= max + step * 0.5; v += step) ticks.push(v);
    return ticks;
  }

  // Shared scaffolding: returns {svg, plotW, plotH, x(), y()} plus axis labels.
  function frame(host, opts) {
    var W = opts.width || 720;
    var H = opts.height || 300;
    var m = { t: 14, r: 12, b: 30, l: 62 };
    if (opts.leftPad) m.l = opts.leftPad;
    var svg = el('svg', {
      viewBox: '0 0 ' + W + ' ' + H,
      width: '100%',
      class: 'chart-svg',
      role: 'img',
      'aria-label': opts.label || 'chart',
    }, host);
    var pw = W - m.l - m.r;
    var ph = H - m.t - m.b;
    var g = el('g', { transform: 'translate(' + m.l + ',' + m.t + ')' }, svg);
    return { svg: svg, g: g, W: W, H: H, m: m, pw: pw, ph: ph };
  }

  function drawAxes(f, years, min, max, yFmt) {
    var ticks = axisTicks(min, max, 4);
    ticks.forEach(function (t) {
      var y = f.m.t + f.ph - ((t - min) / (max - min || 1)) * f.ph;
      el('line', { x1: f.m.l, x2: f.m.l + f.pw, y1: y, y2: y, stroke: GRID, 'stroke-width': 1 }, f.svg);
      var tx = el('text', { x: f.m.l - 8, y: y + 4, 'text-anchor': 'end', 'font-size': 11, fill: MUTED }, f.svg);
      tx.textContent = yFmt(t);
    });
    years.forEach(function (yr, i) {
      var x = f.m.l + (i / (years.length - 1)) * f.pw;
      var tx = el('text', { x: x, y: f.H - 8, 'text-anchor': 'middle', 'font-size': 11, fill: MUTED }, f.svg);
      tx.textContent = String(yr);
    });
  }

  // Multi-series line chart. series: [{label, values, color}]. Nulls break the line.
  function lineChart(host, opts) {
    host.innerHTML = '';
    var years = opts.years;
    var all = [];
    opts.series.forEach(function (s) {
      s.values.forEach(function (v) { if (v !== null) all.push(v); });
    });
    var min = Math.min.apply(null, all);
    var max = Math.max.apply(null, all);
    if (opts.ymin !== undefined) min = Math.min(min, opts.ymin);
    if (opts.ymax !== undefined) max = Math.max(max, opts.ymax);
    var pad = (max - min) * 0.08 || 1;
    min -= pad; max += pad;
    var f = frame(host, opts);
    drawAxes(f, years, min, max, opts.yFmt || function (v) { return fmt(v, opts.decimals || 0); });
    var X = function (i) { return f.m.l + (i / (years.length - 1)) * f.pw; };
    var Y = function (v) { return f.m.t + f.ph - ((v - min) / (max - min)) * f.ph; };
    opts.series.forEach(function (s, si) {
      var color = s.color || PALETTE[si % PALETTE.length];
      var d = '';
      var started = false;
      s.values.forEach(function (v, i) {
        if (v === null) { started = false; return; }
        d += (started ? ' L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1);
        started = true;
      });
      el('path', { d: d, fill: 'none', stroke: color, 'stroke-width': 2.4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, f.svg);
      s.values.forEach(function (v, i) {
        if (v === null) return;
        var c = el('circle', { cx: X(i), cy: Y(v), r: 4, fill: '#fff', stroke: color, 'stroke-width': 2 }, f.svg);
        var tip = el('title', {}, c);
        tip.textContent = s.label + ' · ' + years[i] + ': ' + (opts.tipFmt ? opts.tipFmt(v) : fmt(v, opts.decimals || 0));
      });
    });
    return f.svg;
  }

  // Vertical bar chart for one series.
  function barChart(host, opts) {
    host.innerHTML = '';
    var years = opts.years;
    var vals = opts.values.filter(function (v) { return v !== null; });
    var min = opts.ymin !== undefined ? opts.ymin : Math.min(0, Math.min.apply(null, vals));
    var max = Math.max.apply(null, vals);
    var pad = (max - min) * 0.08 || 1;
    max += pad;
    var f = frame(host, opts);
    drawAxes(f, years, min, max, opts.yFmt || function (v) { return fmt(v, opts.decimals || 0); });
    var slot = f.pw / years.length;
    var bw = Math.min(46, slot * 0.62);
    var zeroY = f.m.t + f.ph - ((0 - min) / (max - min)) * f.ph;
    opts.values.forEach(function (v, i) {
      if (v === null) return;
      var x = f.m.l + i * slot + (slot - bw) / 2;
      var y = f.m.t + f.ph - ((v - min) / (max - min)) * f.ph;
      // Bars grow from the zero line: up for positive values, down for
      // negative ones. (An earlier version gave negative bars a negative
      // height, so they never drew at all.)
      var top = Math.min(y, zeroY);
      var h = Math.max(1, Math.abs(zeroY - y));
      var color = v < 0 ? RED : (opts.color || BLUE);
      var r = el('rect', { x: x.toFixed(1), y: top.toFixed(1), width: bw.toFixed(1), height: h.toFixed(1), rx: 2, fill: color, opacity: 0.88 }, f.svg);
      var tip = el('title', {}, r);
      tip.textContent = years[i] + ': ' + (opts.tipFmt ? opts.tipFmt(v) : fmt(v, opts.decimals || 0));
    });
    return f.svg;
  }

  // Donut chart with a centre label and an HTML legend beside it.
  function donut(host, opts) {
    host.innerHTML = '';
    var W = 220, H = 220, cx = 110, cy = 110, r = 82, inner = 54;
    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: '100%', class: 'chart-svg', role: 'img', 'aria-label': opts.label || 'donut chart' }, host);
    var total = 0;
    opts.parts.forEach(function (p) { total += p.value; });
    var a0 = -Math.PI / 2;
    opts.parts.forEach(function (p, i) {
      var frac = p.value / total;
      var a1 = a0 + frac * Math.PI * 2;
      var large = frac > 0.5 ? 1 : 0;
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
      var xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
      var color = p.color || PALETTE[i % PALETTE.length];
      var path = el('path', {
        d: 'M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
           ' L' + xi1.toFixed(1) + ' ' + yi1.toFixed(1) + ' A' + inner + ' ' + inner + ' 0 ' + large + ' 0 ' + xi0.toFixed(1) + ' ' + yi0.toFixed(1) + ' Z',
        fill: color,
      }, svg);
      var tip = el('title', {}, path);
      tip.textContent = p.label + ': ' + fmt(p.value, 1) + '%';
      a0 = a1;
    });
    var t1 = el('text', { x: cx, y: cy - 4, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 700, fill: INK }, svg);
    t1.textContent = opts.centre || '';
    var t2 = el('text', { x: cx, y: cy + 18, 'text-anchor': 'middle', 'font-size': 11, fill: MUTED }, svg);
    t2.textContent = opts.centreSub || '';
    return svg;
  }

  // Horizontal bars for a ranked list: [{label, value, note}].
  function hbars(host, opts) {
    host.innerHTML = '';
    var rows = opts.rows;
    var max = Math.max.apply(null, rows.map(function (r) { return r.value; }));
    var wrap = document.createElement('div');
    wrap.className = 'hbars';
    rows.forEach(function (row, i) {
      var div = document.createElement('div');
      div.className = 'hbar-row';
      var lab = document.createElement('span');
      lab.className = 'hbar-label';
      lab.textContent = row.label;
      var track = document.createElement('span');
      track.className = 'hbar-track';
      var fill = document.createElement('span');
      fill.className = 'hbar-fill';
      fill.style.width = (row.value / max * 100).toFixed(1) + '%';
      fill.style.background = row.color || PALETTE[i % PALETTE.length];
      track.appendChild(fill);
      var val = document.createElement('span');
      val.className = 'hbar-value';
      val.textContent = opts.fmt ? opts.fmt(row.value) : fmt(row.value, opts.decimals || 0);
      if (row.note) {
        var note = document.createElement('span');
        note.className = 'hbar-note';
        note.textContent = row.note;
        val.appendChild(document.createTextNode(' '));
        val.appendChild(note);
      }
      div.appendChild(lab);
      div.appendChild(track);
      div.appendChild(val);
      wrap.appendChild(div);
    });
    host.appendChild(wrap);
    return wrap;
  }

  window.JBN_CHARTS = { lineChart: lineChart, barChart: barChart, donut: donut, hbars: hbars, fmt: fmt, PALETTE: PALETTE };
})();
