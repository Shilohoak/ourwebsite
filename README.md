# Shiloh Oak Behavioral Health website

A Next.js copy of [shilohoak.health](https://shilohoak.health/) that serves the WordPress site's real
markup, CSS, JS, fonts and images, with security and accessibility improvements on top.

## How it works

| Path | Purpose |
| --- | --- |
| `scripts/mirror-wp.mjs` | Downloads the live site and applies every HTML fix. Re-run after the WordPress site changes. |
| `site-html/` | One generated HTML document per page. Do not edit by hand: changes are lost on the next mirror. |
| `public/wp-content`, `public/wp-includes` | Mirrored assets, original paths kept. |
| `app/[[...slug]]/route.ts` | Serves pages from `site-html/`, and the 404 page for anything else. |
| `app/api/contact/route.ts`, `lib/contact-mail.mjs` | Contact form endpoint. |
| `public/site-overrides.css` | Deliberate visual changes from the live site. |
| `public/site-a11y.js`, `public/site-forms.js` | Browser-side accessibility and form behaviour. |
| `next.config.js` | Security headers, including the Content Security Policy. |
| `archive/tailwind-rebuild/` | The earlier hand-written Tailwind pages, not used by the site. |

To change a page's content, change it in WordPress and re-mirror, or add a rule to `improveAccessibility`
or `transform` in the mirror script so that the change survives the next mirror.

## Running it

```bash
npm install
npx next dev -p 3100
```

`npm run dev` uses port 3000. `scripts/preview-mirror.mjs` is a plain Node preview that needs no build.

## Contact form

Copy `.env.example` to `.env.local` and fill it in, or set the same variables on your host. In production
the form refuses to send without `SMTP_HOST` and `HCAPTCHA_SECRET`. Only the Contact page form is connected;
the consultation and comment forms tell visitors they are not connected and give the phone number.

Rate limiting is per server process, so it is weaker on serverless hosting. The captcha is the main defence.
