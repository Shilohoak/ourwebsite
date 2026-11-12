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
    // Asset uploads in the admin go through a server action. Vercel caps request bodies at 4.5MB.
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
      {
        source: '/free-consult',
        destination: '/free-consultation/',
        permanent: true,
      },
      // Rank Math's sitemap URLs, which Google Search Console may still hold.
      ...['sitemap_index', 'page-sitemap', 'post-sitemap', 'category-sitemap', 'wp-sitemap'].map((name) => ({
        source: `/${name}.xml`,
        destination: '/sitemap.xml',
        permanent: true,
      })),
    ];
  },
};

module.exports = nextConfig;
