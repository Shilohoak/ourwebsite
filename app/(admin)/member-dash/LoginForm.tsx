'use client';

import { useActionState, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { signIn, type SignInState } from './actions';

const input =
  'w-full rounded-md border border-[var(--line)] bg-white px-3 py-2.5 text-[15px] outline-none placeholder:text-[var(--ink-3)] focus:border-[var(--ink)] focus:ring-1 focus:ring-[var(--ink)]';

export function LoginForm() {
  const [state, action, pending] = useActionState<SignInState, FormData>(signIn, { error: '', email: '' });
  const [show, setShow] = useState(false);

  return (
    <form action={action} className="space-y-5">
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Email</span>
        <input
          type="email"
          name="email"
          required
          autoFocus
          autoComplete="username"
          defaultValue={state.email}
          placeholder="Staff email"
          className={input}
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Password</span>
        <span className="relative block">
          <input type={show ? 'text' : 'password'} name="password" required autoComplete="current-password" className={`${input} pr-11`} />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? 'Hide password' : 'Show password'}
            aria-pressed={show}
            className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-1.5 text-[var(--ink-3)] hover:bg-zinc-100 hover:text-[var(--ink)]"
          >
            {show ? <EyeOff size={17} aria-hidden /> : <Eye size={17} aria-hidden />}
          </button>
        </span>
      </label>
      {state.error && (
        <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-[var(--danger)]">
          {state.error}
        </p>
      )}
      <button
        disabled={pending}
        className="w-full rounded-md bg-[var(--ink)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-60"
      >
        {pending ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}
