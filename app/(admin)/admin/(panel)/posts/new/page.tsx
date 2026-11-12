import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { requireAdmin } from '../../../../../../lib/admin-auth';
import { PageHeader } from '../../../../_components/ui';
import { PostForm } from '../PostForm';
import { postImages } from '../images';

export const metadata = { title: 'New post' };

export default async function NewPostPage() {
  await requireAdmin();
  return (
    <>
      <Link href="/admin/posts/" className="mb-4 inline-flex items-center gap-1 text-sm text-[var(--ink-2)] hover:text-[var(--ink)]">
        <ChevronLeft size={16} aria-hidden /> Posts
      </Link>
      <PageHeader title="New post" />
      <PostForm
        isNew
        images={await postImages()}
        initial={{
          slug: '',
          title: '',
          description: '',
          excerpt: '',
          image: '',
          image_alt: '',
          image_position: 'center',
          read_time: '5 min read',
          content: '<p></p>',
          status: 'draft',
          published_at: '',
        }}
      />
    </>
  );
}
