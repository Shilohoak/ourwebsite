import { escapeHtml, stripTags } from './html-text';
import { slugify } from './post-derive';
import type { Post, PostSummary } from './posts';
import { BOOKING } from './site-footer.mjs';

// The body of a single blog post page, styled by public/site-post.css:
// header (back link, title, author, share), cover photo, call-to-action banner beside the text,
// author line and "More stories" cards. Dropped into <!--post-main--> in site-html/_post-template.html.

// The founder, as shown on the About Us page; the photo is that page's, cropped to the face.
const AUTHOR = {
  name: 'Chinwe A. Ojiyi',
  org: 'Founder',
  url: '/about-us/',
  avatar: 'https://res.cloudinary.com/de4eej69n/images/f_auto,q_auto,c_thumb,g_face,w_160,h_160/v1759167400/Frame-6/Frame-6.jpg',
};

const longDate = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

// Section headings get ids for the "In this story" list. Posts use <h2>, or <h3 aria-level="2">
// (the older markup); posts with neither fall back to their <h3>s.
export function sections(content: string) {
  const level2 = /<(h2)\b[^>]*>([\s\S]*?)<\/h2>|<(h3)\b[^>]*aria-level="2"[^>]*>([\s\S]*?)<\/h3>/gi;
  const pattern = level2.test(content) ? level2 : /<(h3)\b[^>]*>([\s\S]*?)<\/h3>/gi;
  pattern.lastIndex = 0;
  const toc: { id: string; text: string }[] = [];
  const used = new Set<string>();
  const html = content.replace(pattern, (...match) => {
    const inner = String(match[2] ?? match[4] ?? '');
    const text = stripTags(inner);
    if (!text) return match[0];
    const base = slugify(text) || 'section';
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    toc.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html, toc };
}

const ICONS = {
  back: '<path d="m15 18-6-6 6-6"/>',
  x: '<path d="M4 4l16 16M20 4 4 20"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 6L2 7"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
};
const icon = (name: keyof typeof ICONS, size = 18) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

function share(url: string, title: string) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const link = (href: string, label: string, name: keyof typeof ICONS) =>
    `<a href="${href}" aria-label="${label}" title="${label}" target="_blank" rel="noopener">${icon(name)}</a>`;
  return `<div class="art-share" role="group" aria-label="Share this article">
${link(`https://twitter.com/intent/tweet?url=${u}&amp;text=${t}`, 'Share on X', 'x')}
${link(`https://www.linkedin.com/sharing/share-offsite/?url=${u}`, 'Share on LinkedIn', 'linkedin')}
<a href="mailto:?subject=${t}&amp;body=${u}" aria-label="Share by email" title="Share by email">${icon('mail')}</a>
<button type="button" data-copy-link="${escapeHtml(url)}" aria-label="Copy link" title="Copy link">${icon('link')}</button>
<span class="art-share-status" role="status"></span>
</div>`;
}

// When linked, the photo, name and detail are one link to the About Us page.
function authorBlock(detail: string, size: number, linked = true) {
  const inner = `<img src="${AUTHOR.avatar}" alt="" width="${size}" height="${size}" /><div><strong>${AUTHOR.name}</strong><span>${detail}</span></div>`;
  return linked ? `<a class="art-author-link" href="${AUTHOR.url}" rel="author">${inner}</a>` : inner;
}

// The post card used by "More stories" and the blog listing pages: photo, category, title, author.
export function storyCard(p: PostSummary, heading: 'h2' | 'h3' = 'h3') {
  const image = p.image
    ? `<img class="site-post-card-image" src="${escapeHtml(p.image)}" alt="" width="900" height="600" loading="lazy" decoding="async" style="object-position:${p.image_position}" />`
    : '<span class="site-post-card-image"></span>';
  return `<li><article class="art-card">${image}<span class="art-card-kicker">Mental Health</span><${heading} class="art-card-title"><a href="/${p.slug}/">${escapeHtml(p.title)}</a></${heading}><div class="art-card-author">${authorBlock('Founder', 48, false)}</div></article></li>`;
}

export function postMain(post: Post, url: string, more: PostSummary[]) {
  const { html } = sections(post.content.trim());
  const detail = [longDate(post.published_at), post.read_time].filter(Boolean).map(escapeHtml).join(' · ');
  const cover = post.image
    ? `<figure class="art-cover"><img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.image_alt)}" width="900" height="600" fetchpriority="high" style="object-position:${post.image_position}" /></figure>`
    : '';
  const nav = `<aside class="art-side-banner" aria-labelledby="art-side-banner-title"><h2 id="art-side-banner-title">Your Path to Better Mental Health Starts Here</h2><p>Connect with a compassionate provider who listens, understands, and helps you move forward.</p><a class="art-side-banner-solid" href="${BOOKING}" target="_blank" rel="noopener">Schedule a consultation</a><a href="tel:+12103389701">(210) 338-9701</a></aside>`;
  const stories = more.length
    ? `<section class="art-more" aria-labelledby="art-more-title"><div class="art-wrap"><div class="art-more-head"><h2 id="art-more-title">More guides</h2><a href="/our-blog/">View all articles &rarr;</a></div><ul class="art-grid">${more
        .map((p) => storyCard(p))
        .join('')}</ul></div></section>`
    : '';

  return `<main id="content" class="art-page" tabindex="-1">
<div class="art-hero">
<header class="art-head art-wrap">
<a class="art-back" href="/our-blog/">${icon('back', 16)} All articles</a>
<h1 class="art-title">${escapeHtml(post.title)}</h1>
<p class="art-date">${detail}</p>
<div class="art-meta"><div class="art-meta-author">${authorBlock(AUTHOR.org, 40)}</div>${share(url, post.title)}</div>
</header>
</div>
${cover}
<div class="art-body art-wrap">
<article class="art-prose">
${html}
<div class="art-author">${authorBlock(AUTHOR.org, 48)}</div>
</article>
${nav}
</div>
${stories}
</main>`;
}
