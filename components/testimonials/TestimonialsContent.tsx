"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { getIcon, site, SectionProps, TestimonialsData } from "@/data";
import SquarePagination from "../common/SquarePagination";

const ITEMS_PER_PAGE = 4;

export default function TestimonialsContent({
  data: data,
  className: className,
}: SectionProps<TestimonialsData> = {}) {
  const testimonials = data || site.testimonials;
  const [currentPage, setCurrentPage] = useState(1);
  const contentRef = useRef<HTMLDivElement>(null);

  const totalPages = Math.ceil(testimonials.items.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = testimonials.items.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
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
      className="w-full bg-[#fdfcfb] ls-section font-sans select-none min-h-screen"
      ref={contentRef}
    >
      <div className="ls-container">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16">

          {/* Scale icon — top */}
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.7 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            className="mb-3"
          >
            {IconComponent && <IconComponent size={36} className="text-[#d87d2b]" strokeWidth={1.5} />}
          </motion.div>

          {/* Tagline: line — text — line */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-10 h-[1px] bg-[#cda872]" />
            <span className="ls-tagline">{testimonials.tagline}</span>
            <span className="w-10 h-[1px] bg-[#cda872]" />
          </motion.div>

          {/* Main Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="ls-title-lg mb-6"
          >
            {testimonials.title}
          </motion.h2>

          {/* Quote Badge: line — circle — line */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.28, ease: [0.34, 1.56, 0.64, 1] }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="w-16 h-[1px] bg-[#d87d2b]/40" />
            <div className="w-14 h-14 bg-[#d87d2b] rounded-full flex items-center justify-center text-white shrink-0">
              <Quote size={30} className="fill-current" />
            </div>
            <span className="w-16 h-[1px] bg-[#d87d2b]/40" />
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="flex w-full justify-center"
          >
            <p className="text-gray-600 font-medium text-[15px] max-w-xl text-center px-4">
              {testimonials.description}
            </p>
          </motion.div>
        </div>



        {/* Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {paginatedItems.map((item: any, index: number) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white rounded-lg p-8 md:p-10 shadow-[0_4px_25px_rgba(0,0,0,0.03)] border border-gray-50 border-b-4 border-b-[#d87d2b] relative overflow-hidden group hover:shadow-[0_4px_35px_rgba(0,0,0,0.06)] transition-shadow duration-300 flex flex-col h-full"
            >
              {/* Top Left Quote Icon */}
              <div className="text-[#d87d2b] mb-6 relative z-10">
                <Quote size={36} className="fill-current" />
              </div>
              {/* Watermark Quote */}
              <div className="absolute top-4 right-6 text-gray-100 opacity-50 z-0">
                <Quote size={140} className="fill-current" />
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
                    {[...Array(item.rating)].map((_: any, i: number) => (
                      <svg
                        key={i}
                        className="w-4.5 h-4.5 fill-current"
                        viewBox="0 0 20 20"
                      >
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
            </motion.div>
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
            Showing {startIndex + 1}–
            {Math.min(startIndex + ITEMS_PER_PAGE, testimonials.items.length)}{" "}
            of {testimonials.items.length} reviews
          </p>
        </div>
      </div>
    </div>
  );
}
