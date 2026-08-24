"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials, getIcon } from "@/data";
import SquarePagination from "../common/SquarePagination";

const ITEMS_PER_PAGE = 4;

export default function TestimonialsContent() {
  const [currentPage, setCurrentPage] = useState(1);
  const contentRef = useRef<HTMLDivElement>(null);

  const totalPages = Math.ceil(testimonials.items.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = testimonials.items.slice(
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

  const IconComponent = getIcon("scale");

  return (
    <div
      className="w-full bg-[#fdfcfb] py-20 lg:py-28 font-sans select-none min-h-screen"
      ref={contentRef}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16">
          {/* Subtitle */}
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[1px] bg-[#cda872]"></div>
            <div className="flex items-center gap-2 text-[#cda872] uppercase tracking-[0.2em] text-xs font-bold">
              {IconComponent && <IconComponent size={16} />}
              {testimonials.tagline}
            </div>
            <div className="w-12 h-[1px] bg-[#cda872]"></div>
          </div>

          {/* Main Title */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#111111] mb-8">
            {testimonials.title}
          </h2>

          {/* Quote Badge */}
          <div className="flex flex-col items-center relative w-full mb-6">
            <div className="w-14 h-14 bg-[#d87d2b] rounded-full flex items-center justify-center text-white relative z-10">
              <Quote size={24} className="fill-current" />
            </div>
            {/* Horizontal Line behind badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-[1px] bg-[#d87d2b]/30"></div>
          </div>

          {/* Description and Arrows */}
          <div className="flex w-full items-center justify-between">
            <div className="flex-1 hidden md:block"></div>
            <p className="text-gray-600 font-medium text-[15px] max-w-xl text-center px-4">
              {testimonials.description}
            </p>
            
            {/* Navigation Arrows */}
            <div className="flex-1 flex justify-end gap-3 hidden md:flex pr-2">
              <button className="w-10 h-10 rounded-full border border-[#d87d2b] text-[#d87d2b] flex items-center justify-center hover:bg-[#d87d2b] hover:text-white transition-colors">
                <ArrowLeft size={16} />
              </button>
              <button className="w-10 h-10 rounded-full border border-[#d87d2b] text-[#d87d2b] flex items-center justify-center hover:bg-[#d87d2b] hover:text-white transition-colors">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {paginatedItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg p-8 md:p-10 shadow-[0_4px_25px_rgba(0,0,0,0.03)] border border-gray-50 border-b-4 border-b-[#d87d2b] relative overflow-hidden group hover:shadow-[0_4px_35px_rgba(0,0,0,0.06)] transition-shadow duration-300 flex flex-col h-full"
            >
              {/* Top Left Quote Icon */}
              <div className="text-[#d87d2b] mb-6 relative z-10">
                <Quote size={28} className="fill-current" />
              </div>

              {/* Watermark Quote */}
              <div className="absolute top-4 right-6 text-gray-100 opacity-50 z-0">
                <Quote size={120} className="fill-current" />
              </div>

              {/* User Info */}
              <div className="flex items-center gap-5 mb-6 relative z-10">
                <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-transparent group-hover:border-[#d87d2b] transition-colors">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-xl font-serif font-bold text-[#111111] mb-1">
                    {item.name}
                  </h4>
                  <p className="text-[#d87d2b] text-[10px] font-bold tracking-widest uppercase mb-1">
                    {item.role}
                  </p>
                  <div className="flex gap-1 text-[#d87d2b]">
                    {[...Array(item.rating)].map((_, i) => (
                      <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quote Text */}
              <p className="text-gray-600 text-[15px] font-light leading-[1.8] relative z-10 flex-1">
                "{item.quote}"
              </p>
            </div>
          ))}
        </div>

        {/* Pagination Section */}
        <div className="flex flex-col items-center">
          <SquarePagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
          <p className="text-[13px] text-gray-500 font-medium mt-4">
            Showing {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, testimonials.items.length)} of {testimonials.items.length} reviews
          </p>
        </div>

      </div>
    </div>
  );
}
