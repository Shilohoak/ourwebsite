import Link from 'next/link';
import { ArrowUpRight, Pencil, Plus } from 'lucide-react';
import { requireAdmin } from '../../../../../lib/admin-auth';
import { listPosts } from '../../../../../lib/posts';
import { pageStats } from '../../../../../lib/site-analytics';
import { FilterTable } from '../../../_components/FilterTable';
import { Badge, PageHeader, PrimaryLink, fmt, td, tdNum } from '../../../_components/ui';
import { DeleteButton } from './DeleteButton';

export const metadata = { title: 'Posts' };

export default async function PostsPage({ searchParams }: { searchParams: Promise<{ deleted?: string }> }) {
  await requireAdmin();
  const { deleted } = await searchParams;
  const [posts, stats] = await Promise.all([listPosts(), pageStats(30)]);
  const views = new Map(stats.map((s) => [s.path, s.views]));

  const rows = posts.map((p, i) => ({
    key: p.slug,
    text: `${i + 1} ${p.title} ${p.slug} ${p.status}`,
    cells: (
      <>
        <td className={`${td} tabular w-12 pr-0 text-sm text-[var(--ink-3)]`}>{i + 1}</td>
        <td className={`${td} max-w-[420px]`}>
          <Link href={`/admin/posts/${p.slug}/`} className="block truncate font-medium hover:underline">
            {p.title}
          </Link>
          <div className="truncate text-sm text-[var(--ink-3)]">/{p.slug}/</div>
        </td>
        <td className={td}>{p.status === 'draft' ? <Badge>Draft</Badge> : <Badge tone="green">Published</Badge>}</td>
        <td className={`${td} whitespace-nowrap text-sm text-[var(--ink-2)]`}>{fmt.date(p.published_at)}</td>
        <td className={`${td} whitespace-nowrap text-sm text-[var(--ink-2)]`}>{fmt.date(p.updated_at)}</td>
        <td className={tdNum}>{fmt.int(views.get(`/${p.slug}/`) ?? 0)}</td>
        <td className={`${td} whitespace-nowrap text-right`}>
          <div className="inline-flex items-center gap-1">
            <Link href={`/admin/posts/${p.slug}/`} title="Edit" className="rounded p-2 text-[var(--ink-2)] hover:bg-zinc-100">
              <Pencil size={16} aria-label={`Edit ${p.title}`} />
            </Link>
            {p.status === 'published' && (
              <a href={`/${p.slug}/`} target="_blank" rel="noopener" title="View on site" className="rounded p-2 text-[var(--ink-2)] hover:bg-zinc-100">
                <ArrowUpRight size={16} aria-label={`View ${p.title} (opens in a new tab)`} />
              </a>
            )}
            <DeleteButton slug={p.slug} title={p.title} compact />
          </div>
        </td>
      </>
    ),
  }));

  return (
    <>
      <PageHeader
        title="Posts"
        description={`${posts.length} posts, stored in Neon. Changes go live on the site right after you save.`}
        actions={
          <PrimaryLink href="/admin/posts/new/">
            <Plus size={18} aria-hidden /> New post
          </PrimaryLink>
        }
      />
      {deleted && (
        <p role="status" className="mb-4 rounded-md border border-[var(--line)] bg-zinc-50 px-4 py-3 text-sm">
          Deleted /{deleted}/.
        </p>
      )}
      <FilterTable
        placeholder="Search posts…"
        rows={rows}
        head={['#', 'Title', 'Status', 'Published', 'Updated', <span key="v" className="block text-right">Views (30d)</span>, '']}
        empty="No posts yet. Create the first one."
      />
    </>
  );
}
