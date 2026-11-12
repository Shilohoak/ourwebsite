import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, Info } from 'lucide-react';

export function PageHeader({ title, description, actions }: { title: string; description?: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-[28px] font-semibold tracking-tight">{title}</h1>
        {description && <p className="mt-1 text-sm text-[var(--ink-2)]">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </div>
  );
}

export function SectionTitle({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="mb-3 mt-10 flex flex-wrap items-end justify-between gap-2">
      <h2 className="text-xl font-semibold tracking-tight">{children}</h2>
      {aside}
    </div>
  );
}

export function Panel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-md border border-[var(--line)] bg-white ${className}`}>{children}</div>;
}

export function PrimaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 rounded-md bg-[var(--ink)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800">
      {children}
    </Link>
  );
}

export function SecondaryLink({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  const cls = 'inline-flex items-center gap-2 rounded-md border border-[var(--line)] bg-white px-4 py-2.5 text-sm font-medium hover:bg-zinc-50';
  return external ? (
    <a href={href} target="_blank" rel="noopener" className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export const fmt = {
  int: (v: number) => Math.round(v).toLocaleString('en-US'),
  pct: (v: number) => `${(v * 100).toFixed(1)}%`,
  pos: (v: number) => (v ? v.toFixed(1) : '–'),
  date: (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
};

function Delta({ current, previous, invert }: { current: number; previous: number; invert?: boolean }) {
  if (!previous) return null;
  const change = (current - previous) / previous;
  if (!isFinite(change) || Math.abs(change) < 0.005) return <span className="text-xs text-[var(--ink-3)]">no change</span>;
  const up = change > 0;
  const good = invert ? !up : up;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span className={`inline-flex items-center gap-0.5 text-xs font-medium ${good ? 'text-[var(--accent)]' : 'text-[var(--danger)]'}`}>
      <Icon size={13} aria-hidden />
      {Math.abs(change * 100).toFixed(0)}%<span className="sr-only"> {up ? 'up' : 'down'} vs previous period</span>
    </span>
  );
}

export type Stat = { label: string; value: string; hint?: string; current?: number; previous?: number; invert?: boolean };

// The bordered row of usage tiles from the Neon console.
export function StatRow({ stats, footnote }: { stats: Stat[]; footnote?: React.ReactNode }) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-[var(--line)] bg-[var(--line)] lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white px-5 py-5 sm:px-8 sm:py-7">
            <div className="flex items-center gap-1.5 text-sm font-medium text-[var(--ink-2)]">
              {s.label}
              {s.hint && (
                <span title={s.hint} className="text-[var(--ink-3)]">
                  <Info size={13} aria-label={s.hint} />
                </span>
              )}
            </div>
            <div className="tabular mt-2 flex flex-wrap items-baseline gap-x-2 text-[26px] font-medium tracking-tight">
              {s.value}
              {s.current !== undefined && s.previous !== undefined && <Delta current={s.current} previous={s.previous} invert={s.invert} />}
            </div>
          </div>
        ))}
      </div>
      {footnote && <p className="mt-3 text-sm text-[var(--ink-2)]">{footnote}</p>}
    </div>
  );
}

export function RangeTabs({ value, options, base }: { value: number; options: number[]; base: string }) {
  return (
    <div role="group" aria-label="Date range" className="inline-flex rounded-md border border-[var(--line)] bg-white p-0.5">
      {options.map((days) => (
        <Link
          key={days}
          href={`${base}${base.includes('?') ? '&' : '?'}range=${days}`}
          aria-current={days === value ? 'true' : undefined}
          className={`rounded px-3 py-1.5 text-sm ${days === value ? 'bg-[var(--ink)] font-medium text-white' : 'text-[var(--ink-2)] hover:bg-zinc-100'}`}
        >
          {days} days
        </Link>
      ))}
    </div>
  );
}

export function rangeFrom(value: string | string[] | undefined, options: number[], fallback: number) {
  const n = Number(Array.isArray(value) ? value[0] : value);
  return options.includes(n) ? n : fallback;
}

export function Table({ head, children, empty }: { head: React.ReactNode[]; children: React.ReactNode; empty?: string }) {
  const rows = Array.isArray(children) ? children.length : children ? 1 : 0;
  return (
    <div className="relative overflow-x-auto">
      <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
        <thead>
          <tr className="border-b border-[var(--line)]">
            {head.map((h, i) => (
              <th key={i} scope="col" className="whitespace-nowrap px-4 py-4 font-semibold first:pl-6">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows ? (
            children
          ) : (
            <tr>
              <td colSpan={head.length} className="px-6 py-10 text-center text-sm text-[var(--ink-3)]">
                {empty ?? 'Nothing here yet.'}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export const td = 'border-b border-[var(--line)] px-4 py-4 align-middle first:pl-6';
export const tdNum = `${td} tabular text-right`;

export function Badge({ children, tone = 'neutral' }: { children: React.ReactNode; tone?: 'neutral' | 'green' | 'amber' | 'blue' }) {
  const tones = {
    neutral: 'bg-zinc-100 text-zinc-700',
    green: 'bg-[var(--accent-soft)] text-[var(--accent)]',
    amber: 'bg-amber-50 text-amber-800',
    blue: 'bg-indigo-50 text-indigo-700',
  };
  return <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${tones[tone]}`}>{children}</span>;
}

export function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Panel className="border-amber-200 bg-amber-50/60 p-6">
      <h2 className="font-semibold">{title}</h2>
      <div className="mt-2 space-y-2 text-sm text-[var(--ink-2)]">{children}</div>
    </Panel>
  );
}
