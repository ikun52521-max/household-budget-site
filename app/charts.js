// Hearth & Ledger — small SVG charts, drawn by hand.
// No chart library: a donut and a grouped bar chart are a few dozen lines of
// SVG, and they keep the first load light. Every chart is labelled in plain
// text beside it, so the figures are readable even without the picture.

import { money } from './data.js';

function polar(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

function arcPath(cx, cy, rOuter, rInner, start, end) {
  const [x1, y1] = polar(cx, cy, rOuter, start);
  const [x2, y2] = polar(cx, cy, rOuter, end);
  const [x3, y3] = polar(cx, cy, rInner, end);
  const [x4, y4] = polar(cx, cy, rInner, start);
  const large = end - start > 180 ? 1 : 0;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOuter} ${rOuter} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rInner} ${rInner} 0 ${large} 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z`;
}

// Donut of spending by category. slices: [{label, color, value}]
export function donut(slices, total) {
  const cx = 110;
  const cy = 110;
  const rOuter = 96;
  const rInner = 62;
  const parts = [];
  let angle = 0;
  for (const s of slices) {
    if (s.value <= 0) continue;
    const sweep = (s.value / total) * 360;
    const end = angle + sweep;
    // Leave a hairline gap between slices so each one reads on its own.
    const gap = 1.2;
    parts.push(
      `<path d="${arcPath(cx, cy, rOuter, rInner, angle + gap / 2, Math.max(end - gap / 2, angle + 0.5))}" fill="${s.color}"><title>${s.label}: ${money(s.value)}</title></path>`,
    );
    angle = end;
  }
  const legend = slices
    .filter((s) => s.value > 0)
    .map(
      (s) => `<li><span class="dot" style="background:${s.color}"></span>${s.label}<strong>${money(s.value)}</strong></li>`,
    )
    .join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 220 220" role="img" aria-label="Spending by category, ${money(total)} in total">
      ${parts.join('')}
      <text x="110" y="104" text-anchor="middle" class="donut-total">${money(total)}</text>
      <text x="110" y="126" text-anchor="middle" class="donut-caption">spent in November</text>
    </svg>
    <ul class="legend">${legend}</ul>
  </div>`;
}

// Grouped vertical bars: income vs spending per month.
// rows: [{month, income, spent}]
export function monthBars(rows) {
  const width = 640;
  const height = 260;
  const padTop = 16;
  const padBottom = 30;
  const padLeft = 56;
  const padRight = 8;
  const max = Math.max(...rows.flatMap((r) => [r.income, r.spent]), 1);
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;
  const groupW = plotW / rows.length;
  const barW = Math.min(26, groupW / 3);
  const y = (v) => padTop + plotH - (v / max) * plotH;
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const gy = padTop + plotH * (1 - f);
    return `<line x1="${padLeft}" y1="${gy}" x2="${width - padRight}" y2="${gy}" class="grid"/><text x="${padLeft - 8}" y="${gy + 4}" text-anchor="end" class="axis">$${Math.round((max * f) / 1000)}k</text>`;
  });
  const bars = rows
    .map((r, i) => {
      const gx = padLeft + i * groupW + groupW / 2;
      return `<rect x="${(gx - barW - 3).toFixed(1)}" y="${y(r.income).toFixed(1)}" width="${barW}" height="${(padTop + plotH - y(r.income)).toFixed(1)}" rx="3" fill="#1e4d3b"><title>${r.month} income ${money(r.income)}</title></rect>
      <rect x="${(gx + 3).toFixed(1)}" y="${y(r.spent).toFixed(1)}" width="${barW}" height="${(padTop + plotH - y(r.spent)).toFixed(1)}" rx="3" fill="#e8a13a"><title>${r.month} spending ${money(r.spent)}</title></rect>
      <text x="${gx.toFixed(1)}" y="${height - 8}" text-anchor="middle" class="axis">${r.month}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Income and spending by month">
    ${grid.join('')}
    ${bars}
  </svg>
  <p class="chart-key"><span><i style="background:#1e4d3b"></i>Income</span><span><i style="background:#e8a13a"></i>Spending</span></p>`;
}

// One horizontal bar row for a category's share of spending.
export function shareBar(pct, color) {
  const clamped = Math.max(0, Math.min(100, pct * 100));
  return `<div class="sharebar"><span style="width:${clamped.toFixed(1)}%;background:${color}"></span></div>`;
}
