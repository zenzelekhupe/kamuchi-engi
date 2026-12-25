"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** The gear outline from the Kamuchi logo, cropped so that it turns on its own centre. */
function Gear() {
  return (
    <svg viewBox="50 0 157 157" width="64" height="64" fill="#fff" aria-hidden="true">
      <path d="M128.52 115.98C107.8 115.98 90.99 99.18 90.99 78.45C90.99 57.73 107.8 40.93 128.52 40.93C149.24 40.93 166.05 57.73 166.05 78.45C166.05 99.18 149.24 115.98 128.52 115.98M194.41 68.77C192.88 57.71 188.6 47.55 182.27 38.97L191.4 29.84L177.11 15.55L167.93 24.73C159.62 18.71 149.86 14.61 139.26 13.02L139.26 0.68L119.05 0.68L119.05 13.12C108.2 14.85 98.26 19.23 89.87 25.59L80.91 16.62L66.62 30.91L75.82 40.11C69.95 48.45 65.99 58.2 64.52 68.77L50.67 68.77L50.67 88.97L64.84 88.97C66.64 99.54 70.95 109.21 77.16 117.41L67.41 127.16L81.7 141.45L91.67 131.48C99.66 137.12 108.98 140.99 119.05 142.6L119.05 156.23L139.26 156.23L139.26 142.7C149.55 141.16 159.07 137.26 167.22 131.51L177.11 141.4L191.4 127.12L181.73 117.46C187.97 109.25 192.3 99.55 194.11 88.97L206.37 88.97L206.37 68.77ZM194.41 68.77" />
    </svg>
  );
}

/** Covers the change from one page to the next. Skipped for visitors who prefer less motion. */
export function Curtain() {
  const pathname = usePathname();
  const [covering, setCovering] = useState(false);
  const from = useRef(pathname);
  const failsafe = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const link = (e.target as Element | null)?.closest?.("a");
      if (!link || link.target || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      setCovering(true);
      window.clearTimeout(failsafe.current);
      failsafe.current = window.setTimeout(() => setCovering(false), 4000);
    };
    // Capture phase: next/link cancels the native click, so listen before it does.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (pathname === from.current) return;
    from.current = pathname;
    const timer = window.setTimeout(() => setCovering(false), 250);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className={`curtain no-print fixed inset-0 z-[60] grid place-items-center bg-night ${covering ? "is-covering" : ""}`}
    >
      <Gear />
    </div>
  );
}
