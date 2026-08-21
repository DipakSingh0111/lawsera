"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, PenTool } from "lucide-react";

// Hardcoded Blog Data matching screenshot content
const blogsData = [
  {
    id: 1,
    category: "FAMILY LAW",
    date: "May 20, 2024",
    readTime: "6 Min Read",
    title: "Important Things to Know Before Filing for Divorce",
    description:
      "Filing for divorce is a significant decision that comes with legal, emotional, and financial considerations. Here's what you should know...",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop",
    slug: "important-things-to-know-before-filing-divorce",
  },
  {
    id: 2,
    category: "CORPORATE LAW",
    date: "May 15, 2024",
    readTime: "5 Min Read",
    title: "How to Start a Business in India: Legal Essentials",
    description:
      "Starting a business in India requires careful planning and compliance with legal requirements. Here are the key steps...",
    image:
      "https://images.unsplash.com/photo-1589578527966-fdac0f44566c?q=80&w=800&auto=format&fit=crop",
    slug: "how-to-start-a-business-in-india-legal-essentials",
  },
  {
    id: 3,
    category: "CONTRACT LAW",
    date: "May 10, 2024",
    readTime: "4 Min Read",
    title: "Essential Clauses Every Contract Must Have",
    description:
      "A well-drafted contract protects your rights and prevents future disputes. Here are the essential clauses you should include...",
    image:
      "https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=800&auto=format&fit=crop",
    slug: "essential-clauses-every-contract-must-have",
  },
];

export default function Blog() {
  return (
    <section className="relative w-full bg-[#fdfbf7] text-[#111827] py-20 lg:py-28 font-sans select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 space-y-3">
          {/* Subtitle / Tagline */}
          <div className="flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-[#c5b08b]"></span>
            <PenTool size={16} className="text-[#c5b08b]" />
            <span className="text-xs font-bold tracking-[0.25em] text-[#c5b08b] uppercase">
              OUR BLOG
            </span>
            <span className="w-8 h-[1px] bg-[#c5b08b]"></span>
          </div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0f172a] tracking-tight"
          >
            Latest Insights & Legal Updates
          </motion.h2>

          {/* Golden Diamond Divider */}
          <div className="flex justify-center items-center py-1">
            <div className="w-2 h-2 border border-[#c5b08b] rotate-45 bg-[#c5b08b]"></div>
          </div>

          {/* Description & View All Button Row */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-6 pt-2">
            <p className="text-gray-500 text-xs sm:text-sm font-light leading-relaxed max-w-xl text-center sm:text-left">
              Stay informed with our expert analysis, legal updates, and
              practical advice to help you make better decisions.
            </p>

            {/* View All Blogs Pill Button */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-3 px-6 py-2.5 border border-[#c5b08b]/80 rounded-full hover:border-[#c5b08b] hover:bg-[#c5b08b]/10 transition-all duration-300 group flex-shrink-0"
            >
              <span className="text-xs font-bold tracking-widest text-[#c5b08b] uppercase">
                VIEW ALL BLOGS
              </span>
              <ArrowRight
                size={14}
                className="text-[#c5b08b] group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>

        {/* 3 Column Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogsData.map((blog, index) => (
            <motion.div
              key={blog.id}
              className=" rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col justify-between hover:shadow-[0_20px_40px_rgba(197,176,139,0.15)] transition-all duration-300 group"
            >
              <div>
                {/* Image Wrapper */}
                <div className="relative w-full h-[220px] overflow-hidden">
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Category Pill Badge */}
                  <div className="absolute top-4 left-4 bg-[#be8a48]/90 backdrop-blur-sm text-white px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase shadow-sm">
                    {blog.category}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 space-y-3">
                  {/* Meta Details: Date & Read Time */}
                  <div className="flex items-center gap-4 text-gray-400 text-xs font-medium">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-[#c5b08b]" />
                      <span>{blog.date}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-[#c5b08b]" />
                      <span>{blog.readTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-serif font-bold text-[#0f172a] group-hover:text-[#be8a48] transition-colors leading-snug">
                    <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-500 text-xs sm:text-sm font-light leading-relaxed">
                    {blog.description}
                  </p>
                </div>
              </div>

              {/* Read More Action */}
              <div className="px-6 pb-6 pt-2">
                <Link
                  href={`/blog/${blog.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#be8a48] uppercase hover:text-[#9e6f32] transition-colors"
                >
                  <span>READ MORE</span>
                  <ArrowRight
                    size={14}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
