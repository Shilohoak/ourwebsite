import { revalidatePath } from 'next/cache';

// Cached route-handler output is tagged "/path/" (trailingSlash: true), which revalidatePath("/path")
// does not match. Every cached page also carries the root layout tag, so invalidate through that:
// pages regenerate on their next visit. A post change touches its page, the listings, the sitemap
// and the 404 cached for a new post's URL, so a site-wide refresh is the simplest correct choice.
export function revalidatePostPages(..._slugs: string[]) {
  revalidatePath('/', 'layout');
}
