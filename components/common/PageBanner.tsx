"use client";

import Image from "next/image";
import Link from "next/link";
import { site } from "@/data";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type PageBannerProps = {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
  backgroundImage?: string;
};

export default function PageBanner({
  title,
  breadcrumbs,
  backgroundImage,
}: PageBannerProps) {
  const pages = site.pages;
  const bg =
    backgroundImage ||
    pages.backgroundImage ||
    site.ui.pageBanner.backgroundImage ||
    site.ui.watermarks.justice;
  const homeLabel = pages.homeLabel || site.ui.pageBanner.homeLabel || "Home";

  const crumbs: BreadcrumbItem[] = breadcrumbs ?? [
    { label: homeLabel, href: "/" },
    { label: title },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-[#0a2f2c] text-white select-none">
      <div className="absolute inset-x-0 top-0 h-[3px] bg-[#0d4a45] z-20" />

      <div className="absolute inset-0 z-0">
        <img
          src={bg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60"
        />
        {/* Dark overlay — left heavy */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#051a18]/95 via-[#0a2f2c]/75 to-[#0a2f2c]/40" />
        {/* Bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#051a18]/60 via-transparent to-transparent" />
        {/* Top fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#051a18]/30 via-transparent to-transparent" />
      </div>
      <svg
        className="absolute bottom-5 right-8 sm:right-16 w-16 h-6 text-[#cda872] opacity-80 pointer-events-none z-10"
        viewBox="0 0 64 24"
        fill="none"
        aria-hidden
      >
        <path
          d="M2 18 L12 6 L22 18 L32 6 L42 18 L52 6 L62 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="relative z-10 ls-container py-28 sm:py-32 lg:py-40">
        <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-tight">
          {title}
        </h1>

        <nav
          aria-label="Breadcrumb"
          className="mt-3 sm:mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-base sm:text-[15px] text-white/90"
        >
          {crumbs.map((item, index) => {
            const isLast = index === crumbs.length - 1;
            return (
              <span
                key={`${item.label}-${index}`}
                className="inline-flex items-center gap-x-2"
              >
                {index > 0 && (
                  <span className="text-white/70" aria-hidden>
                    —
                  </span>
                )}
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="hover:text-[#cda872] transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className={isLast ? "text-white" : undefined}>
                    {item.label}
                  </span>
                )}
              </span>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
