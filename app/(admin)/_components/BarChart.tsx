'use client';

import { useEffect, useRef, useState } from 'react';

type Point = { date: string; value: number };

function niceMax(max: number) {
  if (max <= 4) return 4;
  const step = Math.pow(10, Math.floor(Math.log10(max)));
  const n = Math.ceil(max / step);
  return (n <= 2 ? 2 : n <= 5 ? 5 : 10) * step;
}

const shortDate = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

// One measure over time. A single series, so the chart title names it and no legend is needed.
export function BarChart({ title, data, color = 'var(--series-1)', unit }: { title: string; data: Point[]; color?: string; unit: string }) {
  const [hover, setHover] = useState<number | null>(null);
  // Draw at the container's real width so axis text stays legible on phones.
  const box = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(720);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setW(Math.max(260, Math.round(entry.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const H = 200;
  const pad = { top: 10, right: 8, bottom: 26, left: 40 };
  const innerW = W - pad.left - pad.right;
  const innerH = H - pad.top - pad.bottom;
  const max = niceMax(Math.max(0, ...data.map((d) => d.value)));
  const slot = innerW / Math.max(1, data.length);
  const barW = Math.max(1, slot - 2); // 2px gap between bars
  const y = (v: number) => pad.top + innerH - (v / max) * innerH;
  const ticks = [0, max / 2, max];
  const labelIdx = data.length > 1 ? [0, Math.floor((data.length - 1) / 2), data.length - 1] : [0];
  const total = data.reduce((s, d) => s + d.value, 0);
  const active = hover !== null ? data[hover] : null;

  return (
    <figure className="rounded-md border border-[var(--line)] p-4 sm:p-5">
      <figcaption className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-sm font-medium text-[var(--ink-2)]">{title}</span>
        <span className="tabular text-sm text-[var(--ink-3)]">
          {active ? (
            <>
              <span className="font-medium text-[var(--ink)]">{active.value.toLocaleString('en-US')}</span> {unit} · {shortDate(active.date)}
            </>
          ) : (
            <>
              <span className="font-medium text-[var(--ink)]">{total.toLocaleString('en-US')}</span> {unit} total
            </>
          )}
        </span>
      </figcaption>
      <div ref={box}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={`${title}: ${total} ${unit} over ${data.length} days`} onMouseLeave={() => setHover(null)}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.left} x2={W - pad.right} y1={y(t)} y2={y(t)} stroke="var(--line)" strokeWidth={1} />
            <text x={pad.left - 8} y={y(t) + 4} textAnchor="end" fontSize={11} fill="var(--ink-3)" className="tabular">
              {t.toLocaleString('en-US')}
            </text>
          </g>
        ))}
        {data.map((d, i) => {
          const x = pad.left + i * slot + 1;
          const h = (d.value / max) * innerH;
          const r = Math.min(4, barW / 2, h);
          const top = pad.top + innerH - h;
          return (
            <g key={d.date}>
              {h > 0 && (
                <path
                  d={`M${x},${pad.top + innerH} V${top + r} Q${x},${top} ${x + r},${top} H${x + barW - r} Q${x + barW},${top} ${x + barW},${top + r} V${pad.top + innerH} Z`}
                  fill={color}
                  opacity={hover === null || hover === i ? 1 : 0.45}
                />
              )}
              {/* Hit target the full slot height, bigger than the mark. */}
              <rect x={pad.left + i * slot} y={pad.top} width={slot} height={innerH} fill="transparent" onMouseEnter={() => setHover(i)}>
                <title>{`${shortDate(d.date)}: ${d.value.toLocaleString('en-US')} ${unit}`}</title>
              </rect>
            </g>
          );
        })}
        {labelIdx.map((i) => (
          <text
            key={i}
            x={pad.left + i * slot + slot / 2}
            y={H - 6}
            textAnchor={i === 0 && data.length > 1 ? 'start' : i === data.length - 1 && data.length > 1 ? 'end' : 'middle'}
            fontSize={11}
            fill="var(--ink-3)"
          >
            {data[i] ? shortDate(data[i].date) : ''}
          </text>
        ))}
      </svg>
      </div>
    </figure>
  );
}
