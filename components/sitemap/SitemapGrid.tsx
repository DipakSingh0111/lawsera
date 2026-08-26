"use client";

import { site, SectionProps, SitemapData } from "@/data";
import SitemapCard from "./SitemapCard";

export default function SitemapGrid(
  {
    data: data,
    className: className
  }: SectionProps<SitemapData> = {}
) {
  const sitemap = data || site.sitemap;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
      {sitemap.categories.map((category: any) => (
        <SitemapCard key={category.id} category={category} />
      ))}
    </div>
  );
}
