'use client';

import { useEffect, useState, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

// Remounted on every route change (see `key` below), which hides the bar again.
function LoaderBar() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Intercept internal link clicks to trigger top loading bar
    const handleAnchorClick = (event: MouseEvent) => {
      // Ignore modified clicks (Ctrl, Cmd, Shift, Alt or middle click)
      // `defaultPrevented` covers next/link navigations, which keeps the bar off them as before.
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const target = (event.target as HTMLElement).closest('a');
      if (!target || target.target === '_blank' || target.hasAttribute('download')) return;

      const url = new URL(target.href, window.location.href);
      // Only real navigations within this site (not external or same-page hash links)
      if (
        url.origin === window.location.origin &&
        (url.pathname !== window.location.pathname || url.search !== window.location.search)
      ) {
        setLoading(true);
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] pointer-events-none" aria-hidden="true">
      {/* Top IPTV Kaufen Brand Progress Bar */}
      <div className="h-1.5 w-full bg-[#0a0a0c]/60 overflow-hidden shadow-[0_0_18px_rgba(221,0,0,0.9)]">
        {/* Sliding shimmer gradient — IPTV Kaufen brand colors (Red + Gold) */}
        <div className="h-full w-full bg-gradient-to-r from-[#DD0000] via-[#FFCE00] to-[#DD0000] origin-left animate-[loadingShimmer_1.4s_ease-in-out_infinite]" />
      </div>
    </div>
  );
}

function LoaderContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  return <LoaderBar key={`${pathname}?${searchParams}`} />;
}

export default function RouteLoader() {
  return (
    <Suspense fallback={null}>
      <LoaderContent />
    </Suspense>
  );
}
