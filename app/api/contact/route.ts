import { checkBotId } from 'botid/server';
import { handleContact, MAX_BODY_BYTES } from '../../../lib/contact-mail.mjs';
import { saveSubmission } from '../../../lib/form-submissions';

async function readLimitedBody(request: Request, maxBytes: number): Promise<{ text: string; tooLarge?: boolean }> {
  const contentLength = Number(request.headers.get('content-length') ?? 0);
  if (contentLength > maxBytes) {
    return { text: '', tooLarge: true };
  }

  if (!request.body) {
    return { text: '' };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        total += value.byteLength;
        if (total > maxBytes) {
          await reader.cancel('body too large');
          return { text: '', tooLarge: true };
        }
        chunks.push(value);
      }
    }
  } finally {
    reader.releaseLock();
  }

  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { text: new TextDecoder('utf-8').decode(merged) };
}

// If BotID itself fails, let the message through to the other checks: losing a patient's request is worse.
async function looksLikeBot() {
  try {
    return (await checkBotId()).isBot;
  } catch (error) {
    console.error('Contact form: BotID check failed:', error);
    return false;
  }
}

export async function POST(request: Request) {
  const { headers } = request;
  const { text, tooLarge } = await readLimitedBody(request, MAX_BODY_BYTES);
  if (tooLarge) {
    return Response.json({ ok: false, error: 'too-large' }, { status: 413 });
  }

  if (await looksLikeBot()) {
    return Response.json({ ok: false, error: 'bot-detected' }, { status: 403 });
  }

  // Local runs and preview deployments share the live database, so only live messages are stored.
  const live = process.env.NODE_ENV === 'production' && process.env.VERCEL_ENV !== 'preview';
  const { status, body } = await handleContact(text, {
    ip: headers.get('x-real-ip') ?? headers.get('x-vercel-ip') ?? headers.get('x-forwarded-for')?.split(',')[0]?.trim(),
    origin: headers.get('origin'),
    host: headers.get('x-forwarded-host') ?? headers.get('host'),
    contentType: headers.get('content-type'),
  }, process.env, live ? saveSubmission : undefined);
  return Response.json(body, { status });
}
