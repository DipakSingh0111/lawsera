"use client";

import { useState, useRef } from "react";
import { site, type SectionProps, type LegalUpdateData } from "@/data";
import LegalCard from "./LegalCard";
import LegalSidebar from "./LegalSidebar";
import SquarePagination from "../common/SquarePagination";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const ITEMS_PER_PAGE = 4;

export default function LegalContent({
  data,
}: SectionProps<LegalUpdateData> = {}) {
  const legalUpdates = data || site.legalUpdates;
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("All Practice Areas");
  const contentRef = useRef<HTMLDivElement>(null);

  const filteredPosts = selectedCategory === "All Practice Areas"
    ? legalUpdates.posts
    : legalUpdates.posts.filter((post: any) => post.category?.toLowerCase() === selectedCategory.toLowerCase());

  const totalPages = Math.ceil(filteredPosts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    if (contentRef.current) {
      const y =
        contentRef.current.getBoundingClientRect().top +
        window.pageYOffset -
        100;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    if (contentRef.current) {
      const y =
        contentRef.current.getBoundingClientRect().top +
        window.pageYOffset -
        100;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div
      className="w-full bg-[#f7f5f2] ls-section font-sans select-none min-h-screen"
      ref={contentRef}
    >
      <div className="ls-container">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_340px] gap-8 lg:gap-12 items-start">
          <div className="min-w-0">
            {filteredPosts.length > 0 ? (
              <>
                <Stagger
                  key={`${selectedCategory}-${currentPage}`}
                  className="space-y-5"
                >
                  {paginatedPosts.map((post: any) => (
                    <StaggerItem key={post.id}>
                      <LegalCard post={post} />
                    </StaggerItem>
                  ))}
                </Stagger>

                <div className="mt-10 pt-2">
                  <SquarePagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                </div>
              </>
            ) : (
              <div className="text-center py-20 bg-white border border-gray-100 rounded-lg">
                <h3 className="text-xl font-serif text-[#0a2f2c] font-bold">
                  {selectedCategory === "All Practice Areas"
                    ? "No updates available"
                    : `No updates found for ${selectedCategory
                        .toLowerCase()
                        .replace(/\b\w/g, (s) => s.toUpperCase())}`}
                </h3>
                {selectedCategory !== "All Practice Areas" && (
                  <button
                    type="button"
                    onClick={() => handleCategoryChange("All Practice Areas")}
                    className="mt-4 text-sm font-semibold text-[#cda872] hover:text-[#0a2f2c] transition-colors"
                  >
                    View all practice areas
                  </button>
                )}
              </div>
            )}
          </div>

          <Reveal direction="right">
            <LegalSidebar 
              data={legalUpdates} 
              selectedCategory={selectedCategory}
              onSelectCategory={handleCategoryChange}
            />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
