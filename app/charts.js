// Small SVG charts drawn in this file's own code: no chart library, no
// framework, nothing fetched. Every chart gets a <title> and axis labels
// so it reads without colour, and every value is printed next to its mark.

export function escapeHtml(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

function niceMax(values) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  // A zero baseline flattens series that live in a narrow band (population,
  // HDI, life expectancy), so start near the data unless it crosses zero.
  const lo = min < 0 ? Math.floor(min - range * 0.25) : Math.max(0, Math.floor(min - range * 0.6));
  return { lo, hi: Math.ceil(max + range * 0.35) };
}

// Line chart for a time series. `points` is [{x, y}].
export function lineChart(points, opts = {}) {
  const W = opts.width || 640;
  const H = opts.height || 260;
  const padL = 52;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const values = points.map((p) => p.y);
  const { lo, hi } = niceMax(values);
  const xAt = (i) => padL + (i * (W - padL - padR)) / Math.max(points.length - 1, 1);
  const yAt = (v) => padT + ((hi - v) * (H - padT - padB)) / (hi - lo || 1);
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(' ');
  const dots = points
    .map(
      (p) =>
        `<circle cx="${xAt(points.indexOf(p)).toFixed(1)}" cy="${yAt(p.y).toFixed(1)}" r="4.5" fill="#c4502e" stroke="#faf6ee" stroke-width="2"><title>${escapeHtml(p.x)}: ${p.y}</title></circle>` +
        `<text x="${xAt(points.indexOf(p)).toFixed(1)}" y="${(yAt(p.y) - 10).toFixed(1)}" text-anchor="middle" class="chart-value">${p.y}</text>`,
    )
    .join('');
  const xLabels = points
    .map((p, i) => `<text x="${xAt(i).toFixed(1)}" y="${H - 10}" text-anchor="middle" class="chart-axis">${escapeHtml(p.x)}</text>`)
    .join('');
  const grid = [0, 0.5, 1]
    .map((f) => {
      const v = lo + (hi - lo) * f;
      const y = yAt(v);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" class="chart-grid"/><text x="${padL - 8}" y="${y + 4}" text-anchor="end" class="chart-axis">${Math.round(v * 10) / 10}</text>`;
    })
    .join('');
  const zero = lo < 0 ? `<line x1="${padL}" y1="${yAt(0)}" x2="${W - padR}" y2="${yAt(0)}" class="chart-zero"/>` : '';
  return `<svg viewBox="0 0 ${W} ${H}" role="img" class="chart" aria-label="Line chart">${grid}${zero}<path d="${line}" fill="none" stroke="#0f5f52" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${dots}${xLabels}</svg>`;
}

// Horizontal bar chart for ranked values. `rows` is [{label, value}].
export function barChart(rows, opts = {}) {
  const W = opts.width || 640;
  const rowH = 34;
  const H = rows.length * rowH + 16;
  const labelW = 128;
  const max = Math.max(...rows.map((r) => r.value));
  const bars = rows
    .map((r, i) => {
      const y = 8 + i * rowH;
      const w = ((W - labelW - 92) * r.value) / max;
      return `<text x="0" y="${y + 17}" class="chart-label">${escapeHtml(r.label)}</text>` +
        `<rect x="${labelW}" y="${y + 4}" width="${Math.max(w, 2).toFixed(1)}" height="20" rx="3" fill="${i === 0 ? '#c4502e' : '#0f5f52'}"><title>${escapeHtml(r.label)}: ${r.display}</title></rect>` +
        `<text x="${labelW + w + 8}" y="${y + 19}" class="chart-value">${escapeHtml(r.display)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" class="chart" aria-label="Bar chart">${bars}</svg>`;
}

// Donut chart for shares that add to 100.
export function donutChart(parts) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = 78;
  const circ = 2 * Math.PI * r;
  const colours = ['#0f5f52', '#e8a020', '#c4502e', '#7a8b84'];
  let offset = 0;
  const rings = parts
    .map((p, i) => {
      const frac = p.value / 100;
      const dash = `${(frac * circ).toFixed(1)} ${(circ - frac * circ).toFixed(1)}`;
      const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${colours[i % colours.length]}" stroke-width="30" stroke-dasharray="${dash}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"><title>${escapeHtml(p.label)}: ${p.value}%</title></circle>`;
      offset += frac * circ;
      return el;
    })
    .join('');
  const legend = parts
    .map((p, i) => `<li><span class="swatch" style="background:${colours[i % colours.length]}"></span>${escapeHtml(p.label)} — <strong>${p.value}%</strong></li>`)
    .join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" class="donut" aria-label="Donut chart of age shares">${rings}<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-centre">100%</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" class="chart-axis">of people</text></svg><ul class="legend">${legend}</ul></div>`;
}

export function cite(source, year) {
  return `<p class="cite">Source: ${escapeHtml(source)} · ${escapeHtml(year)}</p>`;
}
