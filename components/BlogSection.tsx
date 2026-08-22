"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Feather,
  Calendar,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const blogPosts = [
  {
    id: 1,
    category: "FAMILY LAW",
    title: "Important Things to Know Before Filing for Divorce",
    description:
      "Filing for divorce is a significant decision that comes with legal, emotional, and financial considerations. Here's what you should know...",
    date: "May 20, 2024",
    readTime: "6 Min Read",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop",
    link: "/blog/1",
  },
  {
    id: 2,
    category: "CORPORATE LAW",
    title: "How to Start a Business in India: Legal Essentials",
    description:
      "Starting a business in India requires careful planning and compliance with legal requirements. Here are the key steps...",
    date: "May 15, 2024",
    readTime: "6 Min Read",
    image:
      "https://images.unsplash.com/photo-1589578527966-fdac0f44566c?q=80&w=800&auto=format&fit=crop",
    link: "/blog/2",
  },
  {
    id: 3,
    category: "CONTRACT LAW",
    title: "Essential Clauses Every Contract Must Have",
    description:
      "A well-drafted contract protects your rights and prevents future disputes. Here are the essential clauses you should include...",
    date: "May 10, 2024",
    readTime: "4 Min Read",
    image:
      "https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=800&auto=format&fit=crop",
    link: "/blog/3",
  },
  {
    id: 4,
    category: "FAMILY LAW",
    title: "Important Things to Know Before Filing for Divorce",
    description:
      "Filing for divorce is a significant decision that comes with legal, emotional, and financial considerations. Here's what you should know...",
    date: "May 20, 2024",
    readTime: "6 Min Read",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop",
    link: "/blog/4",
  },
  {
    id: 5,
    category: "CORPORATE LAW",
    title: "How to Start a Business in India: Legal Essentials",
    description:
      "Starting a business in India requires careful planning and compliance with legal requirements. Here are the key steps...",
    date: "May 15, 2024",
    readTime: "6 Min Read",
    image:
      "https://images.unsplash.com/photo-1589578527966-fdac0f44566c?q=80&w=800&auto=format&fit=crop",
    link: "/blog/5",
  },
  {
    id: 6,
    category: "CONTRACT LAW",
    title: "Essential Clauses Every Contract Must Have",
    description:
      "A well-drafted contract protects your rights and prevents future disputes. Here are the essential clauses you should include...",
    date: "May 10, 2024",
    readTime: "4 Min Read",
    image:
      "https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=800&auto=format&fit=crop",
    link: "/blog/6",
  },
];

export default function BlogSection() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5;

  return (
    <section className="w-full bg-[#fcfbf9] text-[#1a1a1a] py-14 lg:py-18 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          {/* Subtitle with Feather/Quill Icon */}
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="w-12 h-[2px] bg-[#c59a63]/40" />
            <Feather size={22} className="text-[#c59a63]" strokeWidth={1.5} />
            <span className="text-[18px] font-bold tracking-[0.2em] text-[#c59a63] uppercase">
              OUR BLOG
            </span>
            <span className="w-12 h-[2px] bg-[#c59a63]/40" />
          </div>
          {/* Main Title */}
          <h2 className="text-4xl sm:text-5xl lg:text-5xl font-serif font-bold text-[#0f2a24] tracking-tight">
            Latest Insights & Legal Updates
          </h2>
          {/* Decorative Diamond Separator */}
          <div className="flex items-center justify-center gap-2 my-4">
            <div className="w-16 h-[2px] bg-[#c59a63]/40" />
            <div className="w-2.5 h-2.5 rotate-45 border border-[#c59a63]" />
            <div className="w-16 h-[2px] bg-[#c59a63]/40" />
          </div>
          <p className="text-gray-500 text-xs sm:text-sm font-light max-w-xl mx-auto leading-relaxed">
            Stay informed with our expert analysis, legal updates, and practical
            advice to help you make better decisions.
          </p>
        </motion.div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
          {blogPosts.map((post, index) => (
            <motion.div
              key={`${post.id}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="bg-white rounded-2xl border border-gray-100/80 shadow-[0_4px_25px_rgba(0,0,0,0.02)] overflow-hidden flex flex-col justify-between hover:shadow-[0_12px_35px_rgba(197,154,99,0.12)] transition-all duration-300 group"
            >
              <div>
                {/* Image & Category Overlay Badge */}
                <div className="relative w-full h-[220px] overflow-hidden bg-gray-100">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-[#c59a63]/90 text-white text-[10px] font-bold tracking-widest px-3 py-1.5 rounded uppercase shadow-sm backdrop-blur-sm">
                    {post.category}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  {/* Meta: Date & Reading Time */}
                  <div className="flex items-center gap-3 text-gray-400 text-[11px] font-medium mb-3">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={13} className="text-[#c59a63]" />
                      <span>{post.date}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1.5">
                      <Clock size={13} className="text-[#c59a63]" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-serif font-bold text-[#111111] leading-snug group-hover:text-[#c59a63] transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-500 text-xs font-light leading-relaxed mt-2.5 line-clamp-3">
                    {post.description}
                  </p>
                </div>
              </div>

              {/* Read More Link */}
              <div className="px-6 pb-6 pt-0">
                <Link
                  href={post.link}
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#c59a63] uppercase tracking-wider hover:gap-3 transition-all"
                >
                  <span>READ MORE</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination & Counter */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center justify-center gap-2">
            {/* Prev Button */}
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:border-[#c59a63] hover:text-[#c59a63] disabled:opacity-40 disabled:hover:border-gray-200 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Page Buttons */}
            {[1, 2, 3].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 rounded-xl font-medium text-xs transition-colors ${
                  currentPage === page
                    ? "bg-[#0f2a24] text-white shadow-sm"
                    : "bg-white border border-gray-200 text-gray-700 hover:border-[#c59a63]"
                }`}
              >
                {page}
              </button>
            ))}

            <span className="w-8 h-10 flex items-center justify-center text-gray-400 font-medium text-xs">
              ...
            </span>

            {/* Last Page Button */}
            <button
              onClick={() => setCurrentPage(5)}
              className={`w-10 h-10 rounded-xl font-medium text-xs transition-colors ${
                currentPage === 5
                  ? "bg-[#0f2a24] text-white shadow-sm"
                  : "bg-white border border-gray-200 text-gray-700 hover:border-[#c59a63]"
              }`}
            >
              5
            </button>

            {/* Next Button */}
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:border-[#c59a63] hover:text-[#c59a63] disabled:opacity-40 disabled:hover:border-gray-200 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Results Summary */}
          <p className="text-gray-400 text-xs font-light">
            Showing 1–4 of 18 reviews
          </p>
        </div>
      </div>
    </section>
  );
}
