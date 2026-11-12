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
  Menu,
  MousePointerClick,
  Newspaper,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Share2,
  X,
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

// Neon-console-style frame. Desktop (lg+): a sidebar beside the content that collapses to an icon rail.
// Smaller screens: the sidebar is a slide-out drawer over the content, opened from the header button.
export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(true);
  const [drawer, setDrawer] = useState(false);

  // A desktop choice made with the toggle is remembered.
  useEffect(() => {
    try {
      const saved = localStorage.getItem('admin-rail');
      if (saved) setExpanded(saved === 'open');
    } catch {}
  }, []);

  // Close the drawer on navigation and with Escape.
  useEffect(() => setDrawer(false), [pathname]);
  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrawer(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawer]);

  function toggle() {
    if (!window.matchMedia('(min-width: 1024px)').matches) {
      setDrawer((open) => !open);
      return;
    }
    setExpanded((open) => {
      try {
        localStorage.setItem('admin-rail', open ? 'closed' : 'open');
      } catch {}
      return !open;
    });
  }

  const item = 'flex h-10 items-center gap-3 rounded-md px-3 text-sm transition-colors';
  // Labels always show in the drawer; on desktop they follow the rail state.
  const label = expanded ? 'flex-1 truncate' : 'flex-1 truncate lg:sr-only';

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-2 bg-[var(--bg)] px-2 sm:px-4">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <button
            onClick={toggle}
            aria-label="Toggle menu"
            aria-controls="admin-nav"
            aria-expanded={drawer || undefined}
            title="Toggle menu"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[var(--ink-2)] hover:bg-zinc-200/70 hover:text-[var(--ink)]"
          >
            <span className="lg:hidden">{drawer ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}</span>
            <span className="hidden lg:inline">{expanded ? <PanelLeftClose size={20} aria-hidden /> : <PanelLeftOpen size={20} aria-hidden />}</span>
          </button>
          <Link href="/admin/" className="flex min-w-0 items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/favicon-96x96.png" alt="" width={32} height={32} className="h-8 w-8 shrink-0 rounded-md" />
            <span className="truncate text-[17px] font-semibold tracking-tight">
              Shiloh Oak <span className="font-normal text-[var(--ink-3)]">Admin</span>
            </span>
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <a
            href="/"
            target="_blank"
            rel="noopener"
            title="View site"
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--line)] bg-white px-2.5 py-1.5 text-sm font-medium hover:bg-zinc-50 sm:px-3"
          >
            <span className="hidden sm:inline">View site</span> <ExternalLink size={14} aria-hidden />
            <span className="sr-only sm:hidden">View site</span>
          </a>
          <form action={signOut}>
            <button title="Sign out" className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-[var(--ink-2)] hover:bg-zinc-200/70 sm:px-3">
              <LogOut size={15} aria-hidden /> <span className="sr-only sm:not-sr-only">Sign out</span>
            </button>
          </form>
        </div>
      </header>

      {drawer && <div className="fixed inset-0 top-16 z-30 bg-black/25 lg:hidden" onClick={() => setDrawer(false)} aria-hidden />}

      <div className="flex flex-1">
        <nav
          id="admin-nav"
          aria-label="Admin"
          className={`fixed bottom-0 left-0 top-16 z-30 flex w-64 flex-col overflow-y-auto bg-[var(--bg)] px-2 pb-2 pt-1 shadow-xl transition-transform duration-200 lg:sticky lg:z-auto lg:h-[calc(100vh-4rem)] lg:translate-x-0 lg:bg-transparent lg:pt-0 lg:shadow-none lg:transition-[width] ${
            drawer ? 'translate-x-0' : '-translate-x-full'
          } ${expanded ? 'lg:w-56' : 'lg:w-[60px]'}`}
        >
          <ul className="flex flex-col gap-1">
            {NAV.map(({ href, label: text, icon: Icon, soon }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    title={expanded ? undefined : text}
                    aria-current={active ? 'page' : undefined}
                    className={`${item} ${
                      active ? 'bg-white font-medium text-[var(--accent)] shadow-sm' : 'text-[var(--ink-2)] hover:bg-zinc-200/70 hover:text-[var(--ink)]'
                    }`}
                  >
                    <Icon size={19} className="shrink-0" aria-hidden />
                    <span className={label}>{text}</span>
                    {soon && (
                      <span className={`rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-800 ${expanded ? '' : 'lg:hidden'}`}>Soon</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <main className="min-w-0 flex-1 px-2 pb-2 sm:px-4 sm:pb-4 lg:pl-0 lg:pr-5 lg:pb-5">
          <div className="min-h-full rounded-lg border border-[var(--line)] bg-white px-4 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-9">{children}</div>
        </main>
      </div>
    </div>
  );
}
