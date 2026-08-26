"use client";

import SitemapHeader from "./SitemapHeader";
import SitemapGrid from "./SitemapGrid";

export default function SitemapContent() {
  return (
    <div className="w-full bg-[#fcfbf9] py-16 lg:py-24 font-sans">
      <div className="ls-container">
        
        <SitemapHeader />
        
        <SitemapGrid />

      </div>
    </div>
  );
}
