'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogOut, User } from 'lucide-react';
import { signOut } from '../member-dash/actions';

const item = 'flex w-full items-center gap-2.5 rounded px-3 py-2 text-left text-sm hover:bg-zinc-100';

// The signed-in admin's avatar in the header, opening Profile and Log out.
export function UserMenu({ email }: { email: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // Close on navigation, a click elsewhere, or Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Account menu"
        aria-expanded={open}
        title={email}
        className="inline-flex items-center gap-1 rounded-full p-0.5 text-[var(--ink-2)] hover:bg-zinc-200/70"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-white">
          <User size={17} aria-hidden />
        </span>
        <ChevronDown size={14} aria-hidden />
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-60 rounded-md border border-[var(--line)] bg-white p-1 shadow-lg">
          <p className="truncate border-b border-[var(--line)] px-3 py-2 text-xs text-[var(--ink-3)]">{email}</p>
          <Link href="/admin/profile/" onClick={() => setOpen(false)} className={`${item} mt-1`}>
            <User size={15} aria-hidden /> Profile
          </Link>
          <form action={signOut}>
            <button className={item}>
              <LogOut size={15} aria-hidden /> Log out
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
