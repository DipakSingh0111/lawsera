"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Resets to top on every route change (instant — no smooth delay),
 * and keeps scroll-padding for the sticky header.
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  useEffect(() => {
    const header = document.querySelector(".sticky.top-0") as HTMLElement | null;

    const updatePadding = () => {
      const height = header?.offsetHeight ?? 88;
      document.documentElement.style.scrollPaddingTop = `${height + 8}px`;
    };

    updatePadding();
    window.addEventListener("resize", updatePadding);
    return () => window.removeEventListener("resize", updatePadding);
  }, [pathname]);

  return null;
}
