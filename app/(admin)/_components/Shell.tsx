'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  ExternalLink,
  Files,
  Image as ImageIcon,
  LayoutGrid,
  LogOut,
  MousePointerClick,
  Newspaper,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Share2,
} from 'lucide-react';
import { signOut } from '../member-dash/actions';

const NAV = [
  { href: '/admin/', label: 'Overview', icon: LayoutGrid },
  { href: '/admin/search-console/', label: 'Search Console', icon: Search },
  { href: '/admin/pages/', label: 'Pages', icon: Files },
  { href: '/admin/posts/', label: 'Posts', icon: Newspaper },
  { href: '/admin/clicks/', label: 'Clicks & CTAs', icon: MousePointerClick },
  { href: '/admin/assets/', label: 'Assets', icon: ImageIcon },
  { href: '/admin/social/', label: 'Social media', icon: Share2, soon: true },
];

function isActive(pathname: string, href: string) {
  return href === '/admin/' ? pathname === '/admin' || pathname === '/admin/' : pathname.startsWith(href.replace(/\/$/, ''));
}

// Neon-console-style frame: top bar, slim icon rail that expands to labels, white work area.
export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);

  // Open by default on wide screens; a choice made with the toggle is remembered.
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem('admin-rail');
    } catch {}
    setExpanded(saved ? saved === 'open' : window.matchMedia('(min-width: 1024px)').matches);
  }, []);

  function toggle() {
    setExpanded((open) => {
      try {
        localStorage.setItem('admin-rail', open ? 'closed' : 'open');
      } catch {}
      return !open;
    });
  }

  const item = 'flex h-10 items-center gap-3 rounded-md px-3 text-sm transition-colors';

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 bg-[var(--bg)] px-3 sm:px-4">
        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label={expanded ? 'Collapse menu' : 'Expand menu'}
            aria-expanded={expanded}
            title={expanded ? 'Collapse menu' : 'Expand menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[var(--ink-2)] hover:bg-zinc-200/70 hover:text-[var(--ink)]"
          >
            {expanded ? <PanelLeftClose size={20} aria-hidden /> : <PanelLeftOpen size={20} aria-hidden />}
          </button>
        <Link href="/admin/" className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/favicon-96x96.png" alt="" width={32} height={32} className="h-8 w-8 rounded-md" />
          <span className="text-[17px] font-semibold tracking-tight">
            Shiloh Oak <span className="font-normal text-[var(--ink-3)]">Admin</span>
          </span>
        </Link>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="/"
            target="_blank"
            rel="noopener"
            className="hidden items-center gap-1.5 rounded-md border border-[var(--line)] bg-white px-3 py-1.5 text-sm font-medium hover:bg-zinc-50 sm:inline-flex"
          >
            View site <ExternalLink size={14} aria-hidden />
          </a>
          <form action={signOut}>
            <button className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-[var(--ink-2)] hover:bg-zinc-200/70">
              <LogOut size={15} aria-hidden /> <span className="hidden sm:inline">Sign out</span>
            </button>
          </form>
        </div>
      </header>

      <div className="flex flex-1">
        <nav
          aria-label="Admin"
          className={`sticky top-16 flex h-[calc(100vh-4rem)] shrink-0 flex-col overflow-hidden bg-transparent px-2 pb-2 transition-[width] duration-150 ${
            expanded ? 'w-56' : 'w-[60px]'
          }`}
        >
          <ul className="flex flex-col gap-1">
            {NAV.map(({ href, label, icon: Icon, soon }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    title={expanded ? undefined : label}
                    aria-current={active ? 'page' : undefined}
                    className={`${item} ${
                      active ? 'bg-white font-medium text-[var(--accent)] shadow-sm' : 'text-[var(--ink-2)] hover:bg-zinc-200/70 hover:text-[var(--ink)]'
                    }`}
                  >
                    <Icon size={19} className="shrink-0" aria-hidden />
                    <span className={expanded ? 'flex-1 truncate' : 'sr-only'}>{label}</span>
                    {soon && expanded && <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-800">Soon</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <main className="min-w-0 flex-1 pb-3 pr-3 sm:pb-5 sm:pr-5">
          <div className="min-h-full rounded-lg border border-[var(--line)] bg-white px-4 py-6 sm:px-10 sm:py-9">{children}</div>
        </main>
      </div>
    </div>
  );
}
