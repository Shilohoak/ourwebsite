'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { LOGIN_PATH, checkCredentials, endSession, startSession } from '../../../lib/admin-auth';
import { addHit, clearHits, clientIp, isLimited } from '../../../lib/rate-limit';

// Wrong passwords allowed per address before it has to wait.
const MAX_FAILURES = 5;
const LOCK_MS = 15 * 60 * 1000;

export type SignInState = { error: string; email: string };

export async function signIn(_state: SignInState, form: FormData): Promise<SignInState> {
  const email = String(form.get('email') ?? '').slice(0, 200);
  const password = String(form.get('password') ?? '').slice(0, 500);
  const key = 'login:' + clientIp(await headers());
  if (isLimited(key, MAX_FAILURES, LOCK_MS)) return { error: 'Too many attempts. Wait 15 minutes and try again.', email };
  const user = email && password ? await checkCredentials(email, password) : null;
  if (!user) {
    addHit(key, LOCK_MS);
    // Slows down password guessing.
    await new Promise((r) => setTimeout(r, 800));
    return { error: 'That email and password don’t match an admin account.', email };
  }
  clearHits(key);
  await startSession(user);
  redirect('/admin/');
}

export async function signOut() {
  await endSession();
  redirect(LOGIN_PATH);
}
