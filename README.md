# Shiloh Oak Behavioral Health website

The Next.js site at [www.shilohoak.health](https://www.shilohoak.health/). It serves the former WordPress
site's real markup, CSS, JS, fonts and images, with SEO, security and accessibility improvements on top.

## How it works

| Path | Purpose |
| --- | --- |
| `wp-source/` | The original WordPress pages. This is the source of truth for page content. |
| `scripts/mirror-wp.mjs` | Builds `site-html/` from `wp-source/` and applies every fix. Works offline. |
| `site-html/` | One generated HTML document per page. Do not edit by hand: changes are lost on the next build. |
| `public/wp-content`, `public/wp-includes` | The site's assets, original paths kept. |
| `public/blog` | Featured images for blog posts. |
| `app/sitemap.xml/route.ts` | The sitemap, built from `lib/site-pages.mjs` and the posts table. `app/robots.txt/route.ts` serves robots.txt. |
| `app/[[...slug]]/route.ts` | Serves pages from `site-html/`, blog posts from Neon, and the 404 page for anything else. |
| `lib/posts.ts`, `site-html/_post-template.html` | Blog posts live in the Neon `posts` table and render into this template. |
| `lib/post-layout.ts`, `public/site-post.css` | The single post page layout and the post cards. |
| `app/(admin)/` | The admin dashboard at `/admin/` (see below). |
| `public/site-track.js`, `app/api/track/route.ts` | First-party page view and click tracking for the dashboard. |
| `db/schema.sql`, `neon.ts` | Database schema and Neon project config. |
| `app/api/contact/route.ts`, `lib/contact-mail.mjs` | Contact form endpoint. |
| `public/site-overrides.css` | Deliberate visual changes from the live site. |
| `public/site-a11y.js`, `public/site-forms.js` | Browser-side accessibility and form behaviour. |
| `next.config.js` | Security headers, including the Content Security Policy. |
| `archive/tailwind-rebuild/` | The earlier hand-written Tailwind pages, not used by the site. |

Blog posts are not in `wp-source/` or `site-html/` any more: edit them in the admin at `/admin/posts/`.
To change a page's content, edit its file in `wp-source/`, run `node scripts/mirror-wp.mjs`, and commit.
Never point the build at shilohoak.health: that domain serves this site, so it would copy its own output.

## Running it

```bash
npm install
npx next dev -p 3100
```

`npm run dev` uses port 3000. `scripts/preview-mirror.mjs` is a plain Node preview that needs no build.

## Contact form

Copy `.env.example` to `.env.local` and fill it in, or set the same variables on your host. In production
the form refuses to send without a Resend API key (`SMTP_PASS`, or `RESEND_API_KEY`). The Contact page form
and the consultation form (home and free consultation pages, markup in `scripts/consult-form.mjs`) are
connected; comment forms tell visitors they are not and give the phone number.

Bots are stopped without a captcha: a hidden trap field, a minimum fill-in time, a signed proof-of-work the
browser solves silently, a same-origin check and a rate limit. See `lib/contact-mail.mjs`. The rate limit and
replay check are per server process, so they are weaker on serverless hosting.

## Admin dashboard

Sign in at `/member-dash/` with an admin email and password. Signed-out visitors get a 404 on every `/admin/` URL.
Accounts live in the `admin_users` table (scrypt-hashed passwords). To add an admin or reset a password, set
`ADMIN_PASSWORD` in `.env.local` and run `node --env-file=.env.local scripts/create-admin.mjs someone@example.com "Name"`.

The dashboard at `/admin/` has:

- **Overview**: live visitors, this month's page and blog post views from Vercel Web Analytics, CTA clicks from
  the site's own tracking, and the top pages. Turn on Web Analytics for the project in Vercel and set `VERCEL_ACCESS_TOKEN`
  (see `.env.example`).
- **Form submissions**: every message accepted from the consultation and contact forms on the live site, and
  whether the email to the practice went out.
- **Pages**: every page on the site with views and CTA clicks, each with a link that opens it in a new tab.
- **Posts**: create, edit and delete blog posts. Saving refreshes the cached post page, the blog listings and the sitemap.
- **Clicks & CTAs**: page views and every click per page, from `public/site-track.js`. Clicks on booking,
  consultation, contact, phone, email links and form submits count as CTAs. No cookies or personal data are stored.
- **Assets**: logo, favicons, brand colors, and fonts.
- **Social media**: placeholder for upcoming social media management.

Data lives in the Neon project linked in `.neon` (`neon link`). Set up a database from scratch with
`node --env-file=.env.local scripts/db-migrate.mjs`. `scripts/import-posts.mjs` was the one-time move of the posts
from `site-html/` into Neon. Check the admin with `node --env-file=.env.local scripts/verify-admin.mjs`, and the
post publish flow against a production build with `scripts/verify-post-flow.mjs`.

## Security and bot protection

In the code: security headers (`next.config.js`), rate limits on sign-in and click tracking (`lib/rate-limit.ts`),
the contact form's bot checks, Vercel BotID on the forms, and firewall rules in `vercel.json` that block hacking probes and scripted posts.

Set in the Vercel dashboard (they cannot live in the code):

1. Firewall > Rules: turn on **Bot Protection** (start with Log, switch to Challenge after checking the log).
2. Firewall > Rules: set **AI Bots** to Deny if AI crawlers should not read the site.
3. Firewall > Rules: add one rate limit rule, path starts with `/api`, 60 requests per 60 seconds per IP.
4. Usage > enable usage notifications, and turn on two-factor sign-in for Vercel and GitHub.

During an attack, turn on **Attack Challenge Mode** in the Firewall tab.
