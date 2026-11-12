import Link from 'next/link';
import { ArrowUpRight, ChevronLeft } from 'lucide-react';
import { requireAdmin } from '../../../../../lib/admin-auth';
import { breakdown, dailySeries, pageStats, siteTotals, topElements, type ElementStats } from '../../../../../lib/site-analytics';
import { BarChart } from '../../../_components/BarChart';
import { Badge, PageHeader, Panel, RangeTabs, SectionTitle, StatRow, Table, fmt, rangeFrom, td, tdNum } from '../../../_components/ui';

export const metadata = { title: 'Clicks & CTAs' };

const RANGES = [7, 30, 90];
const right = (label: string) => <span className="block text-right">{label}</span>;
const rate = (part: number, whole: number) => (whole ? fmt.pct(part / whole) : '–');

function ElementsTable({ rows, showPage }: { rows: ElementStats[]; showPage?: boolean }) {
  return (
    <Panel>
      <Table head={['Element', 'Goes to', ...(showPage ? ['Page'] : []), 'Type', right('Clicks')]} empty="No clicks recorded in this range yet.">
        {rows.map((r) => (
          <tr key={`${r.label}|${r.href}`} className="hover:bg-zinc-50">
            <td className={`${td} max-w-[280px] truncate font-medium`}>{r.label || <span className="text-[var(--ink-3)]">(no text)</span>}</td>
            <td className={`${td} max-w-[240px] truncate text-sm text-[var(--ink-2)]`}>{r.href || '–'}</td>
            {showPage && (
              <td className={`${td} max-w-[220px] truncate text-sm`}>
                {r.path ? (
                  <Link href={`/admin/clicks/?path=${encodeURIComponent(r.path)}`} className="hover:underline">
                    {r.path}
                  </Link>
                ) : (
                  <span className="text-[var(--ink-2)]">{r.pages} pages</span>
                )}
              </td>
            )}
            <td className={td}>{r.cta ? <Badge tone="green">CTA</Badge> : <Badge>Link</Badge>}</td>
            <td className={tdNum}>{fmt.int(r.clicks)}</td>
          </tr>
        ))}
      </Table>
    </Panel>
  );
}

export default async function ClicksPage({ searchParams }: { searchParams: Promise<{ range?: string; path?: string }> }) {
  await requireAdmin();
  const params = await searchParams;
  const days = rangeFrom(params.range, RANGES, 30);
  const path = params.path?.startsWith('/') ? params.path.slice(0, 300) : undefined;

  if (path) {
    const [series, elements, devices, referrers] = await Promise.all([
      dailySeries(days, path),
      topElements(days, { path, limit: 100 }),
      breakdown(days, 'device', path),
      breakdown(days, 'referrer_host', path),
    ]);
    const views = series.reduce((s, d) => s + d.views, 0);
    const clicks = series.reduce((s, d) => s + d.clicks, 0);
    const cta = series.reduce((s, d) => s + d.ctaClicks, 0);
    return (
      <>
        <Link href={`/admin/clicks/?range=${days}`} className="mb-4 inline-flex items-center gap-1 text-sm text-[var(--ink-2)] hover:text-[var(--ink)]">
          <ChevronLeft size={16} aria-hidden /> All pages
        </Link>
        <PageHeader
          title={path}
          description="Views and every tracked click on this page."
          actions={
            <>
              <a href={path} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-md border border-[var(--line)] px-3 py-1.5 text-sm font-medium hover:bg-zinc-50">
                View page <ArrowUpRight size={14} aria-hidden />
              </a>
              <RangeTabs value={days} options={RANGES} base={`/admin/clicks/?path=${encodeURIComponent(path)}`} />
            </>
          }
        />
        <StatRow
          stats={[
            { label: 'Views', value: fmt.int(views) },
            { label: 'Clicks', value: fmt.int(clicks) },
            { label: 'CTA clicks', value: fmt.int(cta), hint: 'Booking, consultation, contact, phone, email and form-submit clicks' },
            { label: 'CTA rate', value: rate(cta, views), hint: 'CTA clicks per view' },
          ]}
        />
        <div className="mt-6 grid gap-4 xl:grid-cols-2">
          <BarChart title="Views per day" unit="views" data={series.map((d) => ({ date: d.date, value: d.views }))} />
          <BarChart title="CTA clicks per day" unit="CTA clicks" color="var(--series-2)" data={series.map((d) => ({ date: d.date, value: d.ctaClicks }))} />
        </div>
        <SectionTitle>Clicked elements</SectionTitle>
        <ElementsTable rows={elements} />
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <SectionTitle>Devices</SectionTitle>
            <Panel>
              <Table head={['Device', right('Views')]} empty="No views yet.">
                {devices.map((d) => (
                  <tr key={d.key}>
                    <td className={`${td} capitalize`}>{d.key}</td>
                    <td className={tdNum}>{fmt.int(d.views)}</td>
                  </tr>
                ))}
              </Table>
            </Panel>
          </div>
          <div>
            <SectionTitle>Referrers</SectionTitle>
            <Panel>
              <Table head={['Site', right('Views')]} empty="No outside referrers yet.">
                {referrers.map((d) => (
                  <tr key={d.key}>
                    <td className={td}>{d.key}</td>
                    <td className={tdNum}>{fmt.int(d.views)}</td>
                  </tr>
                ))}
              </Table>
            </Panel>
          </div>
        </div>
      </>
    );
  }

  const [totals, series, pages, ctas] = await Promise.all([siteTotals(days), dailySeries(days), pageStats(days), topElements(days, { ctaOnly: true, limit: 25 })]);

  return (
    <>
      <PageHeader
        title="Clicks & CTAs"
        description="First-party tracking on every public page. No cookies or personal data are collected."
        actions={<RangeTabs value={days} options={RANGES} base="/admin/clicks/" />}
      />
      <StatRow
        stats={[
          { label: 'Page views', value: fmt.int(totals.views), current: totals.views, previous: totals.prevViews },
          { label: 'Clicks', value: fmt.int(totals.clicks) },
          {
            label: 'CTA clicks',
            value: fmt.int(totals.ctaClicks),
            current: totals.ctaClicks,
            previous: totals.prevCtaClicks,
            hint: 'Booking, consultation, contact, phone, email and form-submit clicks',
          },
          { label: 'CTA rate', value: rate(totals.ctaClicks, totals.views), hint: 'CTA clicks per page view' },
        ]}
        footnote={`Last ${days} days, compared with the ${days} days before.`}
      />
      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        <BarChart title="Page views per day" unit="views" data={series.map((d) => ({ date: d.date, value: d.views }))} />
        <BarChart title="CTA clicks per day" unit="CTA clicks" color="var(--series-2)" data={series.map((d) => ({ date: d.date, value: d.ctaClicks }))} />
      </div>

      <SectionTitle>Clicks by page</SectionTitle>
      <Panel>
        <Table head={['Page', right('Views'), right('Clicks'), right('CTA clicks'), right('CTA rate')]} empty="No visits recorded in this range yet.">
          {pages.map((p) => (
            <tr key={p.path} className="hover:bg-zinc-50">
              <td className={`${td} max-w-[420px] truncate`}>
                <Link href={`/admin/clicks/?path=${encodeURIComponent(p.path)}&range=${days}`} className="font-medium hover:underline">
                  {p.path}
                </Link>
              </td>
              <td className={tdNum}>{fmt.int(p.views)}</td>
              <td className={tdNum}>{fmt.int(p.clicks)}</td>
              <td className={tdNum}>{fmt.int(p.ctaClicks)}</td>
              <td className={tdNum}>{rate(p.ctaClicks, p.views)}</td>
            </tr>
          ))}
        </Table>
      </Panel>

      <SectionTitle>Top CTAs</SectionTitle>
      <ElementsTable rows={ctas} showPage />
    </>
  );
}
