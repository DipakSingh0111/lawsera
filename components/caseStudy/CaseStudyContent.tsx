"use client";

import { useState, useMemo, useRef } from "react";
import { LayoutGrid, List, ChevronDown } from "lucide-react";
import { site, SectionProps, CaseStudiesData } from "@/data";
import CaseStudyCard from "./CaseStudyCard";
import Pagination from "../common/Pagination";

const ITEMS_PER_PAGE = 6;

export default function CaseStudyContent(
  {
    data: data,
    className: className
  }: SectionProps<CaseStudiesData> = {}
) {
  const caseStudies = data || site.caseStudies;
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [categoryFilter, setCategoryFilter] = useState("All Practice Areas");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = Array.from(
      new Set(caseStudies.items.map((item: any) => item.category)),
    );
    return ["All Practice Areas", ...cats];
  }, [caseStudies.items]);

  // Filter items
  const filteredItems = useMemo(() => {
    if (categoryFilter === "All Practice Areas") return caseStudies.items;
    return caseStudies.items.filter((item: any) => item.category === categoryFilter);
  }, [categoryFilter, caseStudies.items]);

  // Pagination logic
  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filteredItems.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  const contentRef = useRef<HTMLDivElement>(null);

  const handleCategoryChange = (cat: string) => {
    setCategoryFilter(cat);
    setCurrentPage(1); // Reset to first page on filter
    setIsDropdownOpen(false);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    if (contentRef.current) {
      const yOffset = -100;
      const y =
        contentRef.current.getBoundingClientRect().top +
        window.pageYOffset +
        yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div
      className="w-full bg-[#fcfbf9] ls-section font-sans select-none min-h-screen"
      ref={contentRef}
    >
      <div className="ls-container">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-10 pb-4 border-b border-gray-200/60">
          {/* Results Count */}
          <div className="text-gray-500 text-base font-semibold tracking-wide">
            Showing {filteredItems.length === 0 ? 0 : startIndex + 1}–
            {Math.min(startIndex + ITEMS_PER_PAGE, filteredItems.length)} of{" "}
            {filteredItems.length} Results
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            {/* Custom Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-48 px-4 py-2 bg-white border border-gray-200 flex items-center justify-between text-base font-semibold text-gray-700 hover:border-gray-300 transition-colors rounded-sm"
              >
                <span className="truncate">{categoryFilter}</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-100 shadow-xl z-50 rounded-sm overflow-hidden">
                  <ul className="max-h-60 overflow-y-auto">
                    {categories.map((cat: any) => (
                      <li key={cat}>
                        <button
                          onClick={() => handleCategoryChange(cat)}
                          className={`w-full text-left px-4 py-2 text-base hover:bg-gray-50 transition-colors ${
                            categoryFilter === cat
                              ? "text-[#cda872] bg-gray-50/50"
                              : "text-gray-700"
                          }`}
                        >
                          {cat}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* View Toggles */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-sm transition-colors ${
                  viewMode === "grid"
                    ? "bg-[#faf8f5] text-[#cda872] border border-[#cda872]/20"
                    : "text-gray-400 hover:text-gray-600 border border-transparent"
                }`}
                aria-label="Grid View"
              >
                <LayoutGrid size={20} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-sm transition-colors ${
                  viewMode === "list"
                    ? "bg-[#faf8f5] text-[#cda872] border border-[#cda872]/20"
                    : "text-gray-400 hover:text-gray-600 border border-transparent"
                }`}
                aria-label="List View"
              >
                <List size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        {filteredItems.length > 0 ? (
          <div
            className={`grid gap-8 ${
              viewMode === "grid"
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1"
            }`}
          >
            {paginatedItems.map((item: any) => (
              <CaseStudyCard key={String((item as any)?.id)} item={item} viewMode={viewMode} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500 font-medium">
            No case studies found for this category.
          </div>
        )}

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}
