import 'server-only';
import fs from 'node:fs/promises';
import path from 'node:path';

// Image suggestions for the post editor: the featured images shipped in public/blog.
export async function postImages() {
  const dir = path.join(process.cwd(), 'public', 'blog');
  const files = await fs.readdir(dir).catch(() => [] as string[]);
  return files.filter((f) => /\.(webp|jpe?g|png|avif)$/i.test(f)).map((f) => `/blog/${f}`);
}
