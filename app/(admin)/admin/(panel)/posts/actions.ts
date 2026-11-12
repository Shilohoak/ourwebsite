'use server';

import { redirect } from 'next/navigation';
import { requireAdmin } from '../../../../../lib/admin-auth';
import { db } from '../../../../../lib/db';
import { revalidatePostPages } from '../../../../../lib/revalidate-site';

export type SaveState = { error: string };

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const field = (form: FormData, name: string, max: number) => String(form.get(name) ?? '').trim().slice(0, max);

export async function savePost(_state: SaveState, form: FormData): Promise<SaveState> {
  await requireAdmin();
  const original = field(form, 'original_slug', 200);
  const post = {
    slug: original || field(form, 'slug', 200),
    title: field(form, 'title', 300),
    description: field(form, 'description', 400),
    excerpt: field(form, 'excerpt', 600),
    image: field(form, 'image', 500),
    image_alt: field(form, 'image_alt', 300),
    image_position: ['center', 'top', 'bottom'].includes(field(form, 'image_position', 10)) ? field(form, 'image_position', 10) : 'center',
    read_time: field(form, 'read_time', 40),
    content: String(form.get('content') ?? '').trim(),
    status: field(form, 'status', 20) === 'draft' ? 'draft' : 'published',
    published_at: field(form, 'published_at', 40),
  };

  if (!post.title) return { error: 'A title is required.' };
  if (!SLUG.test(post.slug)) return { error: 'The URL slug may only use lowercase letters, numbers and single hyphens.' };
  if (post.image && !/^(\/|https:\/\/)/.test(post.image)) return { error: 'The image must be a site path (starting with /) or an https:// URL.' };
  const publishedAt = post.published_at ? new Date(post.published_at) : new Date();
  if (isNaN(publishedAt.getTime())) return { error: 'The publish date is not valid.' };

  const sql = db();
  if (original) {
    const rows = await sql`
      UPDATE posts SET title = ${post.title}, description = ${post.description}, excerpt = ${post.excerpt},
        image = ${post.image}, image_alt = ${post.image_alt}, image_position = ${post.image_position},
        read_time = ${post.read_time}, content = ${post.content}, status = ${post.status},
        published_at = ${publishedAt.toISOString()}, updated_at = now()
      WHERE slug = ${original} RETURNING slug`;
    if (!rows.length) return { error: 'This post no longer exists. It may have been deleted.' };
  } else {
    const rows = await sql`
      INSERT INTO posts (slug, title, description, excerpt, image, image_alt, image_position, read_time, content, status, published_at)
      VALUES (${post.slug}, ${post.title}, ${post.description}, ${post.excerpt}, ${post.image}, ${post.image_alt},
              ${post.image_position}, ${post.read_time}, ${post.content}, ${post.status}, ${publishedAt.toISOString()})
      ON CONFLICT (slug) DO NOTHING RETURNING slug`;
    if (!rows.length) return { error: `A post at /${post.slug}/ already exists. Pick another slug.` };
  }

  revalidatePostPages(post.slug);
  redirect(`/admin/posts/${post.slug}/?saved=1`);
}

export async function deletePost(form: FormData) {
  await requireAdmin();
  const slug = String(form.get('slug') ?? '');
  if (!SLUG.test(slug)) return;
  await db()`DELETE FROM posts WHERE slug = ${slug}`;
  revalidatePostPages(slug);
  redirect('/admin/posts/?deleted=' + encodeURIComponent(slug));
}
