"use client";

/**
 * Keeps the main content shell stable across navigations.
 * Avoid remounting with pathname key — that caused white flashes.
 */
export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex-1 flex flex-col bg-[#f7f5f2]">{children}</div>;
}
