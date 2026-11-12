import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, ChevronLeft } from 'lucide-react';
import { requireAdmin } from '../../../../../../lib/admin-auth';
import { getPost } from '../../../../../../lib/posts';
import { Badge, PageHeader, SecondaryLink, fmt } from '../../../../_components/ui';
import { DeleteButton } from '../DeleteButton';
import { PostForm } from '../PostForm';
import { postImages } from '../images';

export const metadata = { title: 'Edit post' };

export default async function EditPostPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ saved?: string }> }) {
  await requireAdmin();
  const [{ slug }, { saved }] = await Promise.all([params, searchParams]);
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <>
      <Link href="/admin/posts/" className="mb-4 inline-flex items-center gap-1 text-sm text-[var(--ink-2)] hover:text-[var(--ink)]">
        <ChevronLeft size={16} aria-hidden /> Posts
      </Link>
      <PageHeader
        title="Edit post"
        description={
          <span className="inline-flex flex-wrap items-center gap-2">
            {post.status === 'draft' ? <Badge>Draft</Badge> : <Badge tone="green">Published</Badge>}
            Last saved {fmt.date(post.updated_at)}
          </span>
        }
        actions={
          <>
            {post.status === 'published' && (
              <SecondaryLink href={`/${post.slug}/`} external>
                View on site <ArrowUpRight size={16} aria-hidden />
              </SecondaryLink>
            )}
            <DeleteButton slug={post.slug} title={post.title} />
          </>
        }
      />
      {saved && (
        <p role="status" className="mb-6 rounded-md border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--accent)]">
          Saved. {post.status === 'published' ? 'The live page and blog listing now show this version.' : 'This post is a draft, so it is not on the site.'}
        </p>
      )}
      <PostForm key={post.updated_at} initial={post} isNew={false} images={await postImages()} />
    </>
  );
}
