"use client";

import { useState, useRef } from "react";
import { legalUpdates } from "@/data";
import LegalCard from "./LegalCard";
import LegalSidebar from "./LegalSidebar";
import SquarePagination from "../common/SquarePagination";

const ITEMS_PER_PAGE = 4;

export default function LegalContent() {
  const [currentPage, setCurrentPage] = useState(1);
  const contentRef = useRef<HTMLDivElement>(null);

  const totalPages = Math.ceil(legalUpdates.posts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedPosts = legalUpdates.posts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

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
      className="w-full bg-[#fcfbf9] py-16 lg:py-24 font-sans select-none min-h-screen"
      ref={contentRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12">
          
          {/* Main Posts Area */}
          <div className="w-full lg:w-[65%] xl:w-[70%]">
            {legalUpdates.posts.length > 0 ? (
              <>
                <div className="flex flex-col gap-6">
                  {paginatedPosts.map((post) => (
                    <LegalCard key={post.id} post={post} />
                  ))}
                </div>
                <SquarePagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </>
            ) : (
              <div className="text-center py-20 text-gray-500 font-medium bg-white border border-gray-100 rounded-md">
                No legal updates available at the moment.
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-[35%] xl:w-[30%] mt-10 lg:mt-0">
            <LegalSidebar />
          </div>

        </div>
      </div>
    </div>
  );
}
