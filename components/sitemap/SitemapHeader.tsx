"use client";

import { sitemap, getIcon } from "@/data";

export default function SitemapHeader() {
  const ScaleIcon = getIcon("scale");

  return (
    <div className="flex flex-col items-center text-center mb-16 px-4">
      {/* Tagline & Diamond Divider */}
      <div className="flex flex-col items-center mb-4">
        <div className="flex items-center gap-4 justify-center">
          <div className="h-[1px] bg-[#cda872] w-8"></div>
          <div className="text-[#cda872] uppercase tracking-[0.2em] text-[13px] font-bold">
            {sitemap.tagline}
          </div>
          <div className="h-[1px] bg-[#cda872] w-8"></div>
        </div>
      </div>

      {/* Main Title */}
      <h2 className="text-4xl md:text-5xl lg:text-[54px] font-serif font-bold text-[#0a2f2c] mb-6">
        {sitemap.title}
      </h2>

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
