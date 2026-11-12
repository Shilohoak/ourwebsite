'use server';

import { redirect } from 'next/navigation';
import { LOGIN_PATH, checkCredentials, endSession, startSession } from '../../../lib/admin-auth';

export type SignInState = { error: string; email: string };

export async function signIn(_state: SignInState, form: FormData): Promise<SignInState> {
  const email = String(form.get('email') ?? '').slice(0, 200);
  const password = String(form.get('password') ?? '').slice(0, 500);
  const user = email && password ? await checkCredentials(email, password) : null;
  if (!user) {
    // Slows down password guessing.
    await new Promise((r) => setTimeout(r, 800));
    return { error: 'That email and password don’t match an admin account.', email };
  }
  await startSession(user);
  redirect('/admin/');
}

export async function signOut() {
  await endSession();
  redirect(LOGIN_PATH);
}
