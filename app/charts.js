// Small SVG chart builders. No library: each chart is a string of SVG built
// from the numbers in data.js, so the site needs no network at all.

// Format a value the way a reader expects: two decimals where it matters.
export function fmt(v) {
  return Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/\.?0+$/, '');
}

// A vertical bar chart. `values` may hold negatives (growth in 2020).
export function barChart({ years, values, unit, color = '#0f766e', height = 220 }) {
  const width = 640;
  const padL = 56, padB = 28, padT = 30;
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const plotH = height - padT - padB;
  const y = (v) => padT + ((max - v) / span) * plotH;
  const slot = (width - padL - 12) / values.length;
  const bw = Math.min(56, slot * 0.6);
  const zeroY = y(0);
  let bars = '';
  values.forEach((v, i) => {
    const x = padL + slot * i + (slot - bw) / 2;
    const top = Math.min(y(v), zeroY);
    const h = Math.abs(y(v) - zeroY);
    bars += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(h, 1.5).toFixed(1)}" rx="3" fill="${v < 0 ? '#b45309' : color}"/>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${(top - 6).toFixed(1)}" text-anchor="middle" class="chart-value">${fmt(v)}</text>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="chart-label">${years[i]}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart, ${unit}">
    <line x1="${padL}" y1="${zeroY}" x2="${width - 12}" y2="${zeroY}" class="chart-axis"/>
    <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${height - padB}" class="chart-axis"/>
    <text x="8" y="${padT - 12}" class="chart-unit">${unit}</text>
    ${bars}
  </svg>`;
}

// A line chart with dots and value labels.
export function lineChart({ years, values, unit, color = '#0f766e', height = 220 }) {
  const width = 640;
  const padL = 56, padB = 28, padT = 30;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const lo = min - span * 0.15;
  const hi = max + span * 0.15;
  const plotH = height - padT - padB;
  const x = (i) => padL + ((width - padL - 20) * i) / (values.length - 1);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * plotH;
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  let dots = '';
  values.forEach((v, i) => {
    dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4.5" fill="${color}"/>`;
    dots += `<text x="${x(i).toFixed(1)}" y="${(y(v) - 10).toFixed(1)}" text-anchor="middle" class="chart-value">${fmt(v)}</text>`;
    dots += `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="chart-label">${years[i]}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart, ${unit}">
    <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${height - padB}" class="chart-axis"/>
    <line x1="${padL}" y1="${height - padB}" x2="${width - 12}" y2="${height - padB}" class="chart-axis"/>
    <text x="8" y="${padT - 12}" class="chart-unit">${unit}</text>
    <polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>
    ${dots}
  </svg>`;
}

// A horizontal bar chart for shares (sectors, age groups).
export function hbarChart({ items, valueKey, labelKey, unit, color = '#0f766e' }) {
  const max = Math.max(...items.map((d) => d[valueKey]));
  const rows = items
    .map(
      (d) => `<div class="hbar-row">
        <span class="hbar-label">${d[labelKey]}</span>
        <span class="hbar-track"><span class="hbar-fill" style="width:${((d[valueKey] / max) * 100).toFixed(1)}%;background:${color}"></span></span>
        <span class="hbar-value">${fmt(d[valueKey])}${unit}</span>
      </div>`,
    )
    .join('');
  return `<div class="hbar">${rows}</div>`;
}
