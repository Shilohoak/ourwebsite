import { createChallenge } from '../../../../lib/contact-mail.mjs';

export const dynamic = 'force-dynamic';

export function GET() {
  const { status, body } = createChallenge();
  return Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
}
