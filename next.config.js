/** @type {import('next').NextConfig} */
const siteHtml = ['./site-html/**/*'];

const typeform = 'https://*.typeform.com';
const google = 'https://*.googleapis.com https://*.gstatic.com https://*.google.com';
const youtube = 'https://www.youtube.com https://www.youtube-nocookie.com';

// 'unsafe-inline' is required: the mirrored Elementor pages depend on inline scripts and styles.
const contentSecurityPolicy = [
  "default-src 'self'",
  // React needs eval only in development (call stacks, fast refresh).
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''} blob: ${typeform} ${google} ${youtube}`,
  `style-src 'self' 'unsafe-inline' ${typeform} https://fonts.googleapis.com`,
  `font-src 'self' data: https://fonts.gstatic.com ${typeform}`,
  `img-src 'self' data: blob: https://res.cloudinary.com https://secure.gravatar.com https://s.w.org ${typeform} ${google}`,
  `media-src 'self' https://res.cloudinary.com`,
  `connect-src 'self' ${typeform} ${google}`,
  `frame-src 'self' ${typeform} ${google} ${youtube}`,
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), payment=(), usb=(), geolocation=()' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
];

// WordPress post and page IDs, from the postid-/page-id- body classes in wp-source/.
const WP_POST_IDS = {
  2666: '/10-best-adhd-treatment-consultants-in-texas-new-mexico/',
  2673: '/10-best-mental-health-care-providers-in-texas-new-mexico/',
  2651: '/10-best-psychiatric-consultants-in-texas-new-mexico-and-why-shiloh-oak-behavioral-health-is-1/',
};
const WP_PAGE_IDS = {
  447: '/about-us/',
  2905: '/book-service/',
  872: '/contact-us/',
  2790: '/customer-cabinet/',
  2537: '/free-consultation/',
  // 1070 is the homepage: /?page_id=1070 already shows it with a canonical to /, and a redirect to /
  // would loop, since Next.js keeps the query string.
  726: '/live-online-sessions/',
  2577: '/personal-assessment/',
  3: '/privacy-policy/',
  2257: '/terms-and-conditions/',
};

const longCache = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Allows a build alongside a running `next dev`; two processes must not share .next.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // The live site's URLs all end in a slash.
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    // Long blog posts are saved through a server action. Vercel caps request bodies at 4.5MB.
    serverActions: { bodySizeLimit: '4mb' },
  },
  outputFileTracingIncludes: {
    '/[[...slug]]': siteHtml,
    '/wp-json/bit-assist/v1/iframe': siteHtml,
    '/wp-json/bit-assist/v1/bitAssistWidget': siteHtml,
    // The admin lists site-html pages and the featured images in public/blog.
    '/admin/**/*': [...siteHtml, './public/blog/**/*'],
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Cache-Control', value: 'no-store' }] },
      { source: '/member-dash/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Cache-Control', value: 'no-store' }] },
      { source: '/wp-content/:path*', headers: longCache },
      { source: '/wp-includes/:path*', headers: longCache },
      { source: '/fonts/:path*', headers: longCache },
    ];
  },
  async redirects() {
    return [
      // The consultation form page is hidden: its addresses go to the Alma booking page.
      // Temporary, so the page can come back without browsers remembering the redirect.
      ...['/free-consultation', '/free-consult'].map((source) => ({
        source,
        destination: 'https://secure.helloalma.com/providers/chinwe-ojiyi/',
        permanent: false,
      })),
      // Rank Math's sitemap URLs, which Google Search Console may still hold.
      ...['sitemap_index', 'page-sitemap', 'post-sitemap', 'category-sitemap', 'wp-sitemap'].map((name) => ({
        source: `/${name}.xml`,
        destination: '/sitemap.xml',
        permanent: true,
      })),
      // WordPress core sitemaps (wp-sitemap-posts-post-1.xml, ...).
      { source: '/:name(wp-sitemap-.+)\\.xml', destination: '/sitemap.xml', permanent: true },
      // Old WordPress ID links (/?p=2666, /?page_id=447) that Google may still hold: send each to its page.
      ...[
        ...Object.entries(WP_POST_IDS).map(([id, path]) => ({ key: 'p', id, path })),
        ...Object.entries(WP_PAGE_IDS).map(([id, path]) => ({ key: 'page_id', id, path })),
      ].map(({ key, id, path }) => ({
        source: '/',
        has: [{ type: 'query', key, value: id }],
        destination: path,
        permanent: true,
      })),
    ];
  },
};

module.exports = nextConfig;
