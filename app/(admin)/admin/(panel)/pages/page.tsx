import Link from 'next/link';
import { ArrowUpRight, BarChart3, Pencil } from 'lucide-react';
import { requireAdmin } from '../../../../../lib/admin-auth';
import { listSiteEntries } from '../../../../../lib/site-index';
import { pageStats } from '../../../../../lib/site-analytics';
import { FilterTable } from '../../../_components/FilterTable';
import { Badge, PageHeader, fmt, td, tdNum } from '../../../_components/ui';

export const metadata = { title: 'Pages' };

export default async function PagesPage() {
  await requireAdmin();
  const [entries, stats] = await Promise.all([listSiteEntries(), pageStats(30)]);
  const views = new Map(stats.map((s) => [s.path, s]));

  const rows = entries.map((e) => {
    const s = views.get(e.path);
    return {
      key: e.path,
      text: `${e.title} ${e.path} ${e.kind}`,
      cells: (
        <>
          <td className={`${td} max-w-[380px]`}>
            <div className="truncate font-medium">{e.title}</div>
            <div className="truncate text-sm text-[var(--ink-3)]">{e.path}</div>
          </td>
          <td className={td}>
            <Badge tone={e.kind === 'Post' ? 'blue' : e.kind === 'Blog listing' ? 'amber' : 'neutral'}>{e.kind}</Badge>
          </td>
          <td className={td}>{e.status === 'draft' ? <Badge>Draft</Badge> : <Badge tone="green">Live</Badge>}</td>
          <td className={tdNum}>{fmt.int(s?.views ?? 0)}</td>
          <td className={tdNum}>{fmt.int(s?.ctaClicks ?? 0)}</td>
          <td className={`${td} whitespace-nowrap text-right`}>
            <div className="inline-flex items-center gap-1">
              {e.slug && (
                <Link href={`/admin/posts/${e.slug}/`} title="Edit post" className="rounded p-2 text-[var(--ink-2)] hover:bg-zinc-100">
                  <Pencil size={16} aria-label="Edit post" />
                </Link>
              )}
              <Link
                href={`/admin/clicks/?path=${encodeURIComponent(e.path)}`}
                title="Clicks on this page"
                className="rounded p-2 text-[var(--ink-2)] hover:bg-zinc-100"
              >
                <BarChart3 size={16} aria-label="Clicks on this page" />
              </Link>
              {e.status === 'published' ? (
                <a
                  href={e.path}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--line)] px-3 py-1.5 text-sm font-medium hover:bg-zinc-50"
                >
                  View <ArrowUpRight size={14} aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <span className="px-3 text-sm text-[var(--ink-3)]">Not live</span>
              )}
            </div>
          </td>
        </>
      ),
    };
  });

  return (
    <>
      <PageHeader title="Pages" description={`${entries.length} pages on www.shilohoak.health, with views and CTA clicks from the last 30 days.`} />
      <FilterTable placeholder="Search pages…" rows={rows} head={['Page', 'Type', 'Status', <span key="v" className="block text-right">Views</span>, <span key="c" className="block text-right">CTA clicks</span>, '']} />
    </>
  );
}
