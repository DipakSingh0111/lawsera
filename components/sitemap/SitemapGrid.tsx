"use client";

import { sitemap } from "@/data";
import SitemapCard from "./SitemapCard";

export default function SitemapGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
      {sitemap.categories.map((category) => (
        <SitemapCard key={category.id} category={category} />
      ))}
    </div>
  );
}
