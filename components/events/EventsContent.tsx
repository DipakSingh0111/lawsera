"use client";

import { useState, useRef, useMemo } from "react";
import { LayoutGrid, List } from "lucide-react";
import { site, SectionProps, EventsData } from "@/data";
import EventCard from "./EventCard";
import EventsSidebar from "./EventsSidebar";
import SquarePagination from "../common/SquarePagination";

const ITEMS_PER_PAGE = 4;

export default function EventsContent(
  {
    data: data,
    className: className
  }: SectionProps<EventsData> = {}
) {
  const events = data || site.events;
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [categoryFilter, setCategoryFilter] = useState("All Events");
  const [currentPage, setCurrentPage] = useState(1);
  const contentRef = useRef<HTMLDivElement>(null);

  // Filter items
  const filteredItems = useMemo(() => {
    if (categoryFilter === "All Events") return events.items;
    return events.items.filter(
      (item: any) => item.category.toLowerCase() === categoryFilter.replace(/s$/, '').toLowerCase() // simple plural to singular matching for Demo
    );
  }, [categoryFilter, events.items]);

  // Pagination logic
  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filteredItems.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleCategoryChange = (cat: string) => {
    setCategoryFilter(cat);
    setCurrentPage(1);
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
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10 pb-6 border-b border-gray-200/60">
          
          {/* View Toggles */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-sm transition-colors ${
                viewMode === "grid"
                  ? "bg-[#0a2f2c] text-white"
                  : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-50"
              }`}
              aria-label="Grid View"
            >
              <LayoutGrid size={20} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-sm transition-colors ${
                viewMode === "list"
                  ? "bg-[#0a2f2c] text-white"
                  : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-50"
              }`}
              aria-label="List View"
            >
              <List size={20} />
            </button>
          </div>

          {/* Categories Tab */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {events.categories.map((cat: any) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-5 py-2.5 rounded-sm text-[13px] font-bold transition-colors whitespace-nowrap shrink-0 ${
                  categoryFilter === cat
                    ? "bg-[#0a2f2c] text-white"
                    : "bg-[#f5f2ec] text-gray-700 hover:bg-[#eae4d9]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12">
          
          {/* Sidebar */}
          <div className="w-full lg:w-[35%] xl:w-[30%] sticky top-36 self-start z-10">
            <EventsSidebar />
          </div>

          {/* Main Posts Area */}
          <div className="w-full lg:w-[65%] xl:w-[70%]">
            {filteredItems.length > 0 ? (
              <>
                <div
                  className={`grid gap-6 ${
                    viewMode === "grid"
                      ? "grid-cols-1 md:grid-cols-2"
                      : "grid-cols-1"
                  }`}
                >
                  {paginatedItems.map((item: any) => (
                    <EventCard key={item.id} event={item} viewMode={viewMode} />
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
                No events found for this category.
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
