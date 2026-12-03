import Link from 'next/link';
import { requireAdmin } from '../../../../lib/admin-auth';
import { dailySeries, monthViews, pageStats } from '../../../../lib/site-analytics';
import { liveVisitorCount } from '../../../../lib/live-visitors';
import { vercelReport } from '../../../../lib/vercel-analytics';
import { listPosts } from '../../../../lib/posts';
import { AutoRefresh } from '../../_components/AutoRefresh';
import { BarChart } from '../../_components/BarChart';
import { PageHeader, Panel, SectionTitle, StatRow, Table, fmt, td, tdNum, type Stat } from '../../_components/ui';

export const metadata = { title: 'Overview' };

const right = (label: string) => <span className="block text-right">{label}</span>;

export default async function OverviewPage() {
  await requireAdmin();
  const days = 28;
  const posts = await listPosts({ publishedOnly: true });
  const [series, pages, vercel, live, month] = await Promise.all([
    dailySeries(days),
    pageStats(days),
    vercelReport(posts.map((p) => `/${p.slug}/`)),
    liveVisitorCount(),
    monthViews(),
  ]);

  return (
    <>
      <AutoRefresh seconds={30} />
      <PageHeader title="Website overview" description="Updates every 30 seconds." />
      <StatRow
        stats={[
          { label: 'Live visitors', value: fmt.int(live), hint: 'People with the website on screen right now' },
          { label: 'Page views this month', value: fmt.int(vercel.report?.monthViews ?? month.views) },
          { label: 'Post views this month', value: fmt.int(vercel.report?.monthPostViews ?? month.postViews), hint: 'Views of blog posts since the 1st' },
          { label: 'CTA clicks this month', value: fmt.int(month.ctaClicks), hint: 'Clicks on booking, consultation, contact, phone and email links and form buttons since the 1st' },
        ]}
        footnote={
          <>
            Live visitors is right now. Charts and top pages cover the last {days} days.{' '}
            {vercel.report ? (
              <>Page and post views come from Vercel Analytics; clicks and top pages from the site&apos;s own tracking.</>
            ) : (
              <>{vercel.problem} Until then, page views come from the site&apos;s own tracking.</>
            )}
          </>
        }
      />

      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        <BarChart title="Page views per day" unit="views" data={vercel.report?.daily.slice(-days) ?? series.map((d) => ({ date: d.date, value: d.views }))} />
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
