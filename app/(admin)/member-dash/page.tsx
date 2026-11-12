import { redirect } from 'next/navigation';
import { adminConfigured, isAdmin } from '../../../lib/admin-auth';
import { LoginForm } from './LoginForm';

export const metadata = { title: 'Sign in' };
export const dynamic = 'force-dynamic';

export default async function LoginPage() {
  if (await isAdmin()) redirect('/admin/');
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-[420px]">
        <div className="rounded-xl border border-[var(--line)] bg-white px-6 py-8 shadow-sm sm:px-9 sm:py-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/favicon-192x192.png" alt="Shiloh Oak Behavioral Health" width={64} height={64} className="mx-auto mb-8 h-16 w-16 rounded-xl" />
          <h1 className="text-center text-2xl font-semibold tracking-tight">Welcome back</h1>
          <p className="mb-7 mt-1.5 text-center text-sm leading-relaxed text-[var(--ink-2)]">
            Sign in to the Shiloh Oak dashboard to manage blog posts, pages and brand assets, and to track search and site performance.
          </p>
          {adminConfigured() ? (
            <LoginForm />
          ) : (
            <p className="rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-900">
              Sign-in is not set up yet. Set <code>DATABASE_URL</code> and <code>ADMIN_SECRET</code>, then create an admin account.
            </p>
          )}
        </div>
        <p className="mt-6 text-center text-xs text-[var(--ink-3)]">
          For Shiloh Oak staff only.
        </p>
      </div>
    </main>
  );
}
