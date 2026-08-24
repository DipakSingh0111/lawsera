"use client";

import SitemapHeader from "./SitemapHeader";
import SitemapGrid from "./SitemapGrid";

export default function SitemapContent() {
  return (
    <div className="w-full bg-[#fcfbf9] py-16 lg:py-24 font-sans">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <SitemapHeader />
        
        <SitemapGrid />

      </div>
    </div>
  );
}
