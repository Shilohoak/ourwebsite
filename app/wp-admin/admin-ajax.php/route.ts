// wpforms.min.js refreshes its anti-spam token from WordPress on page load. That
// token is unused here (see lib/contact-mail.mjs), so answer without doing anything.
export function POST() {
  return Response.json({ success: true, data: { token: 'unused', time: Math.floor(Date.now() / 1000) } });
}
