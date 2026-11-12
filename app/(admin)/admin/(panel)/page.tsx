import Link from 'next/link';
import { requireAdmin } from '../../../../lib/admin-auth';
import { listPosts } from '../../../../lib/posts';
import { searchConsoleConfigured, searchReport, type SearchReport } from '../../../../lib/search-console';
import { dailySeries, pageStats, siteTotals } from '../../../../lib/site-analytics';
import { BarChart } from '../../_components/BarChart';
import { PageHeader, Panel, SectionTitle, StatRow, Table, fmt, td, tdNum, type Stat } from '../../_components/ui';

export const metadata = { title: 'Overview' };

const right = (label: string) => <span className="block text-right">{label}</span>;

export default async function OverviewPage() {
  await requireAdmin();
  const days = 28;
  const [totals, series, pages, posts, search] = await Promise.all([
    siteTotals(days),
    dailySeries(days),
    pageStats(days),
    listPosts(),
    searchConsoleConfigured() ? searchReport(days).catch(() => null) : Promise.resolve(null as SearchReport | null),
  ]);

  const searchStats: Stat[] = search
    ? [
        { label: 'Google clicks', value: fmt.int(search.totals.clicks), current: search.totals.clicks, previous: search.previous.clicks },
        { label: 'Google impressions', value: fmt.int(search.totals.impressions), current: search.totals.impressions, previous: search.previous.impressions },
      ]
    : [
        { label: 'Google clicks', value: '–', hint: 'Connect Search Console to see this' },
        { label: 'Google impressions', value: '–', hint: 'Connect Search Console to see this' },
      ];

  return (
    <>
      <PageHeader title="Website overview" />
      <StatRow
        stats={[
          ...searchStats,
          { label: 'Page views', value: fmt.int(totals.views), current: totals.views, previous: totals.prevViews },
          { label: 'CTA clicks', value: fmt.int(totals.ctaClicks), current: totals.ctaClicks, previous: totals.prevCtaClicks },
        ]}
        footnote={
          <>
            Last {days} days.{' '}
            {search ? (
              <>Google data runs 2–3 days behind. </>
            ) : (
              <>
                <Link href="/admin/search-console/" className="font-medium text-[var(--ink)] underline">
                  Connect Search Console
                </Link>{' '}
                to add Google search data.{' '}
              </>
            )}
            Views and clicks come from the site&apos;s own tracking.
          </>
        }
      />

      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        <BarChart title="Page views per day" unit="views" data={series.map((d) => ({ date: d.date, value: d.views }))} />
        {search ? (
          <BarChart title="Google clicks per day" unit="clicks" color="var(--series-2)" data={search.daily.map((d) => ({ date: d.date, value: d.clicks }))} />
        ) : (
          <BarChart title="CTA clicks per day" unit="CTA clicks" color="var(--series-2)" data={series.map((d) => ({ date: d.date, value: d.ctaClicks }))} />
        )}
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

      <SectionTitle aside={<Link href="/admin/posts/" className="text-sm font-medium underline">Manage posts</Link>}>
        {posts.length} posts
      </SectionTitle>
      <Panel>
        <Table head={['Latest posts', 'Status', 'Updated']}>
          {posts.slice(0, 5).map((p) => (
            <tr key={p.slug} className="hover:bg-zinc-50">
              <td className={`${td} max-w-[480px] truncate`}>
                <Link href={`/admin/posts/${p.slug}/`} className="font-medium hover:underline">
                  {p.title}
                </Link>
              </td>
              <td className={`${td} text-sm capitalize`}>{p.status}</td>
              <td className={`${td} whitespace-nowrap text-sm text-[var(--ink-2)]`}>{fmt.date(p.updated_at)}</td>
            </tr>
          ))}
        </Table>
      </Panel>
    </>
  );
}
