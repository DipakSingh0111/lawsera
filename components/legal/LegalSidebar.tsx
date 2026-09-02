"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Lock } from "lucide-react";
import { site, type SectionProps, type LegalUpdateData } from "@/data";

export default function LegalSidebar({
  data,
  selectedCategory = "All Practice Areas",
  onSelectCategory,
}: SectionProps<LegalUpdateData> & {
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
} = {}) {
  const legalUpdates = data || site.legalUpdates;
  const labels = legalUpdates.labels;

  const categories = Array.from(
    new Set(legalUpdates.posts.map((p: any) => p.category).filter(Boolean))
  ) as string[];

  const toTitleCase = (str: string) =>
    str.toLowerCase().replace(/\b\w/g, (s) => s.toUpperCase());

  return (
    <aside className="space-y-6 w-full lg:sticky lg:top-28">
      <div className="bg-white border border-gray-100 rounded-xl p-6 sm:p-7 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
        <h3 className="text-xl font-serif font-bold text-[#111111] mb-3">
          {labels?.subscribeToUpdates}
        </h3>
        <p className="text-[14px] text-gray-500 font-light mb-5 leading-relaxed">
          {labels?.getLatestInsights}
        </p>
        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder={legalUpdates.labels?.emailPlaceholder || site.ui.forms.enterYourEmail}
            className="w-full px-4 py-3 border border-gray-200 rounded-md text-[14px] focus:outline-none focus:border-[#cda872] focus:ring-1 focus:ring-[#cda872] transition-colors"
            required
          />
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3 bg-[#0a2f2c] text-white text-[11px] font-bold tracking-[0.14em] uppercase rounded-md hover:bg-[#0d3b38] transition-colors"
          >
            {labels?.subscribeButton || site.ui.buttons.subscribe}{" "}
            <ArrowRight size={14} />
          </button>
        </form>
        <div className="flex items-start gap-2 mt-4 text-[11px] text-gray-400">
          <Lock size={12} className="mt-0.5 shrink-0" />
          <span>{labels?.respectPrivacy}</span>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl p-6 sm:p-7 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
        <h3 className="text-xl font-serif font-bold text-[#111111] mb-5">
          {labels?.practiceAreas}
        </h3>
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => onSelectCategory?.("All Practice Areas")}
              className={`w-full flex items-center justify-between py-2.5 text-[14px] font-medium transition-colors group ${
                selectedCategory === "All Practice Areas"
                  ? "text-[#cda872]"
                  : "text-gray-600 hover:text-[#cda872]"
              }`}
            >
              All Practice Areas
              <ChevronRight
                size={15}
                className={`${
                  selectedCategory === "All Practice Areas"
                    ? "text-[#cda872]"
                    : "text-gray-300 group-hover:text-[#cda872]"
                } transition-colors`}
              />
            </button>
          </li>
          {categories.map((category) => {
            const isSelected =
              selectedCategory.toLowerCase() === category.toLowerCase();
            return (
              <li key={category}>
                <button
                  onClick={() => onSelectCategory?.(category)}
                  className={`w-full flex items-center justify-between py-2.5 text-[14px] font-medium transition-colors group ${
                    isSelected ? "text-[#cda872]" : "text-gray-600 hover:text-[#cda872]"
                  }`}
                >
                  {toTitleCase(category)}
                  <ChevronRight
                    size={15}
                    className={`${
                      isSelected ? "text-[#cda872]" : "text-gray-300 group-hover:text-[#cda872]"
                    } transition-colors`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="bg-white border border-gray-100 rounded-xl p-6 sm:p-7 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
        <h3 className="text-xl font-serif font-bold text-[#111111] mb-5">
          {labels?.popularPosts}
        </h3>
        <div className="space-y-5">
          {legalUpdates.popularPosts.map((post: any) => (
            <Link
              href={`/legal-updates/${post.slug}`}
              key={post.id}
              className="flex gap-3.5 group"
            >
              <div className="relative w-[72px] h-[72px] shrink-0 rounded-lg overflow-hidden bg-gray-100">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex flex-col justify-center min-w-0">
                <h4 className="text-[13px] font-bold text-[#111111] mb-1.5 leading-snug group-hover:text-[#cda872] transition-colors line-clamp-2">
                  {post.title}
                </h4>
                <span className="text-[11px] text-gray-400 font-medium">
                  {post.date}
                </span>
              </div>
            </Link>
          ))}
        </div>
        <Link
          href={legalUpdates.viewAllHref}
          className="inline-flex items-center gap-2 text-[11px] font-bold text-[#0a2f2c] uppercase tracking-[0.12em] hover:text-[#cda872] transition-colors mt-6"
        >
          {labels?.viewAllPosts}
          <ArrowRight size={14} />
        </Link>
      </div>
    </aside>
  );
}
