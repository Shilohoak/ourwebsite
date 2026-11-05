import { handleContact, MAX_BODY_BYTES } from '../../../lib/contact-mail.mjs';

export async function POST(request: Request) {
  const { headers } = request;
  if (Number(headers.get('content-length') ?? 0) > MAX_BODY_BYTES) {
    return Response.json({ ok: false, error: 'too-large' }, { status: 413 });
  }
  const { status, body } = await handleContact(await request.text(), {
    ip: headers.get('x-real-ip') ?? headers.get('x-forwarded-for')?.split(',')[0]?.trim(),
    origin: headers.get('origin'),
    host: headers.get('x-forwarded-host') ?? headers.get('host'),
    contentType: headers.get('content-type'),
  });
  return Response.json(body, { status });
}
