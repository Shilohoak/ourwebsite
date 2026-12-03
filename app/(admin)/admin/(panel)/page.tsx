import Link from 'next/link';
import { requireAdmin } from '../../../../lib/admin-auth';
import { dailySeries, pageStats, siteTotals } from '../../../../lib/site-analytics';
import { vercelTotals } from '../../../../lib/vercel-analytics';
import { BarChart } from '../../_components/BarChart';
import { PageHeader, Panel, SectionTitle, StatRow, Table, fmt, td, tdNum, type Stat } from '../../_components/ui';

export const metadata = { title: 'Overview' };

const right = (label: string) => <span className="block text-right">{label}</span>;

export default async function OverviewPage() {
  await requireAdmin();
  const days = 28;
  const [totals, series, pages, vercel] = await Promise.all([
    siteTotals(days),
    dailySeries(days),
    pageStats(days),
    vercelTotals(days),
  ]);

  const vercelStats: Stat[] = vercel.totals
    ? [
        { label: 'Visitors', value: fmt.int(vercel.totals.visitors) },
        { label: 'Page views', value: fmt.int(vercel.totals.pageviews) },
      ]
    : [
        { label: 'Visitors', value: '–', hint: vercel.problem },
        { label: 'Page views', value: fmt.int(totals.views), current: totals.views, previous: totals.prevViews },
      ];

  return (
    <>
      <PageHeader title="Website overview" />
      <StatRow
        stats={[
          ...vercelStats,
          { label: 'All clicks', value: fmt.int(totals.clicks) },
          { label: 'CTA clicks', value: fmt.int(totals.ctaClicks), current: totals.ctaClicks, previous: totals.prevCtaClicks },
        ]}
        footnote={
          <>
            Last {days} days.{' '}
            {vercel.totals ? (
              <>Visitors and page views come from Vercel Analytics; clicks from the site&apos;s own tracking.</>
            ) : (
              <>{vercel.problem} Until then, page views and clicks come from the site&apos;s own tracking.</>
            )}
          </>
        }
      />

      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        <BarChart title="Page views per day" unit="views" data={series.map((d) => ({ date: d.date, value: d.views }))} />
        <BarChart title="CTA clicks per day" unit="CTA clicks" color="var(--series-2)" data={series.map((d) => ({ date: d.date, value: d.ctaClicks }))} />
      </div>

      <SectionTitle aside={<Link href="/admin/clicks/" className="text-sm font-medium underline">All click data</Link>}>Top pages</SectionTitle>
      <Panel>
        <Table head={['Page', right('Views'), right('CTA clicks')]} empty="No visits recorded yet. Data appears as people browse the live site.">
          {pages.slice(0, 8).map((p) => (
            <tr key={p.path} className="hover:bg-zinc-50">
              <td className={`${td} max-w-[420px] truncate`}>
                <Link href={`/admin/clicks/?path=${encodeURIComponent(p.path)}`} className="font-medium hover:underline">
                  {p.path}
                </Link>
              </td>
              <td className={tdNum}>{fmt.int(p.views)}</td>
              <td className={tdNum}>{fmt.int(p.ctaClicks)}</td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
