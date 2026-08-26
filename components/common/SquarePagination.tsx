"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface SquarePaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function SquarePagination({
  currentPage,
  totalPages,
  onPageChange,
}: SquarePaginationProps) {
  if (totalPages <= 1) return null;

  const pages = [];

  // Logic for pagination dots:
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
  } else {
    if (currentPage <= 3) {
      pages.push(1, 2, 3, 4, "...", totalPages);
    } else if (currentPage >= totalPages - 2) {
      pages.push(1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(
        1,
        "...",
        currentPage - 1,
        currentPage,
        currentPage + 1,
        "...",
        totalPages
      );
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
      {currentPage > 1 && (
        <button
          onClick={() => onPageChange(currentPage - 1)}
          className="flex items-center justify-center gap-1 min-w-[36px] h-9 px-3 bg-white text-gray-600 border border-gray-200 rounded-sm hover:border-gray-300 hover:text-gray-900 transition-all text-[13px] font-bold"
        >
          <ChevronLeft size={16} strokeWidth={2.5} />
          Prev
        </button>
      )}

      {pages.map((page: any, index: number) => (
        <button
          key={index}
          onClick={() => typeof page === "number" && onPageChange(page)}
          disabled={typeof page !== "number"}
          className={`flex items-center justify-center min-w-[36px] h-9 px-3 text-[13px] font-bold rounded-sm border transition-all ${
            page === currentPage
              ? "bg-[#0a2f2c] text-white border-[#0a2f2c]"
              : page === "..."
              ? "bg-transparent text-gray-400 border-transparent cursor-default"
              : "bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:text-gray-900"
          }`}
        >
          {page}
        </button>
      ))}

      {currentPage < totalPages && (
        <button
          onClick={() => onPageChange(currentPage + 1)}
          className="flex items-center justify-center gap-1 min-w-[36px] h-9 px-3 bg-white text-gray-600 border border-gray-200 rounded-sm hover:border-gray-300 hover:text-gray-900 transition-all text-[13px] font-bold"
        >
          Next
          <ChevronRight size={16} strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}
