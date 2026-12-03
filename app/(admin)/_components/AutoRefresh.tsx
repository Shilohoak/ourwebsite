'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// Reloads the page's numbers every minute while the tab is on screen, and on returning to it.
// Hidden tabs do nothing, so a forgotten tab does not use up the hosting free tier.
export function AutoRefresh({ seconds = 60 }: { seconds?: number }) {
  const router = useRouter();
  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === 'visible') router.refresh();
    };
    const timer = setInterval(refresh, seconds * 1000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [router, seconds]);
  return null;
}
