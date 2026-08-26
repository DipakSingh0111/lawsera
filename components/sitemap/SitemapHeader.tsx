"use client";

import { getIcon, site, SectionProps, SitemapData } from "@/data";

export default function SitemapHeader(
  {
    data: data,
    className: className
  }: SectionProps<SitemapData> = {}
) {
  const sitemap = data || site.sitemap;
  const ScaleIcon = getIcon("scale");

  return (
    <div className="flex flex-col items-center text-center mb-16 px-4">
      <div className="flex flex-col items-center mb-4">
        <span className="ls-tagline">{sitemap.tagline}</span>
        <span className="ls-tagline-divider" />
      </div>

      <h2 className="ls-title-lg mb-6">{sitemap.title}</h2>

      {/* Decorative Scales Divider */}
      <div className="flex items-center gap-3 w-full max-w-[200px] justify-center">
        <div className="h-[1px] bg-[#cda872] flex-1 relative">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#cda872]"></div>
        </div>
        <div className="text-[#cda872]">
          {ScaleIcon && <ScaleIcon size={24} strokeWidth={1.5} />}
        </div>
        <div className="h-[1px] bg-[#cda872] flex-1 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#cda872]"></div>
        </div>
      </div>
    </div>
  );
}
