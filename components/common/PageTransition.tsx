"use client";

import { usePathname } from "next/navigation";

/**
 * Stable page shell — no fade-out on route change (avoids white flash).
 * Keyed by pathname so React remounts page content cleanly.
 */
export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="flex-1 flex flex-col bg-[#f7f5f2]">
      {children}
    </div>
  );
}
