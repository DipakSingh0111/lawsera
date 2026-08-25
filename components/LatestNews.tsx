"use client";

import { useState } from "react";
import lawseraData from "@/data/lawsera.json";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Scale,
  Calendar,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const newsArticles = [
  {
    id: 1,
    title: "New Corporate Compliance Rules Coming into Effect in 2024",
    date: "26 Sep, 2024",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop",
    logoText: "NEWS 24",
    logoSub: "ThinkFirst",
    badgeBg: "bg-[#0b2265]",
    link: "/news/1",
  },
  {
    id: 2,
    title: "Supreme Court Delivers Landmark Judgment on Employment Rights",
    date: "20 Sep, 2024",
    image:
      "https://images.unsplash.com/photo-1541872703-74c5e44368f9?q=80&w=800&auto=format&fit=crop",
    logoText: "आज तक",
    badgeBg: "bg-[#e20613]",
    link: "/news/2",
  },
  {
    id: 3,
    title: "Our Firm Successfully Represents Client in High-Profile Case",
    date: "15 Sep, 2024",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop",
    logoText: "दैनिक जागरण",
    badgeBg: "bg-white",
    isJagran: true,
    link: "/news/3",
  },
  {
    id: 4,
    title: "What the Latest Tax Amendments Mean for Individuals and Businesses",
    date: "10 Sep, 2024",
    image:
      "https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=800&auto=format&fit=crop",
    logoText: "LALLANTOP",
    badgeBg: "bg-[#e20613]",
    link: "/news/4",
  },
  {
    id: 5,
    title: "Upcoming Webinar: Navigating Legal Challenges in 2024",
    date: "05 Sep, 2024",
    image:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=800&auto=format&fit=crop",
    logoText: "NEWS INDIA",
    badgeBg: "bg-[#002b66]",
    link: "/news/5",
  },
  {
    id: 6,
    title: "Changes in Arbitration Laws: What You Need to Know",
    date: "01 Sep, 2024",
    image:
      "https://images.unsplash.com/photo-1589578527966-fdac0f44566c?q=80&w=800&auto=format&fit=crop",
    logoText: "INDIA TV",
    badgeBg: "bg-[#ee4326]",
    link: "/news/6",
  },
];

export default function LatestNews() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10;

  return (
    <section className="w-full bg-[#fcfbf9] text-[#1a1a1a] py-6 lg:py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          {/* Subtitle with Balance Icon */}
          <div className="flex items-center justify-center gap-2 mb-2">
            <Scale size={20} className="text-[#c59a63]" strokeWidth={1.5} />
            <span className="ls-tagline">{lawseraData.news.labels?.newsAndUpdates}</span>
          </div>

          {/* Main Title */}
          <h2 className="text-2xl sm:text-5xl lg:text-5xl font-serif font-bold text-[#0f2a24] tracking-tight">{lawseraData.news.labels?.latestLegalNews}</h2>

          {/* Decorative Gold Line */}
          <div className="flex items-center justify-center gap-2 my-4">
            <div className="w-12 h-[1px] bg-[#c59a63]/50" />
            <div className="w-2 h-2 rotate-45 border border-[#c59a63]" />
            <div className="w-12 h-[1px] bg-[#c59a63]/50" />
          </div>

          <p className="text-gray-600 text-base sm:text-base font-light max-w-xl mx-auto leading-relaxed">
            Stay updated with the latest legal news, important judgments, law
            reforms, and key developments.
          </p>
        </motion.div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 cursor-pointer">
          {newsArticles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden flex flex-col justify-between hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-300 group"
            >
              <div>
                {/* Image & Logo Overlay */}
                <div className="relative w-full h-[220px] overflow-hidden bg-gray-100">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Channel Logo Badge */}
                  <div className="absolute top-4 left-4 rounded-xl overflow-hidden shadow-md z-10">
                    <div
                      className={`${article.badgeBg} px-3 py-2 text-white font-bold text-center flex flex-col items-center justify-center min-w-[75px] min-h-[50px]`}
                    >
                      {article.isJagran ? (
                        <div className="text-black text-xs font-bold leading-tight">
                          <span className="text-red-600 block text-base">
                            ☀️
                          </span>
                          दैनिक जागरण
                        </div>
                      ) : (
                        <>
                          <span className="text-xs sm:text-base font-black tracking-wider leading-none">
                            {article.logoText}
                          </span>
                          {article.logoSub && (
                            <span className="text-[9px] font-normal tracking-normal text-yellow-300 block mt-0.5">
                              {article.logoSub}
                            </span>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  {/* Date */}
                  <div className="flex items-center gap-2 text-gray-400 text-xs font-medium mb-3">
                    <Calendar size={14} className="text-[#c59a63]" />
                    <span>{article.date}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-serif font-bold text-[#111111] leading-snug group-hover:text-[#c59a63] transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                </div>
              </div>

              {/* Read More Link */}
              <div className="px-6 pb-6 pt-0">
                <Link
                  href={article.link}
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#c59a63] uppercase tracking-wider hover:gap-3 transition-all"
                >
                  <span>{lawseraData.ui.buttons.readMore}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination Section */}
        <div className="flex items-center justify-center gap-2">
          {/* Previous Button */}
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:border-[#c59a63] hover:text-[#c59a63] disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:text-gray-500 transition-colors"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Page 1 */}
          <button
            onClick={() => setCurrentPage(1)}
            className={`w-10 h-10 rounded-xl font-medium text-base transition-colors ${
              currentPage === 1
                ? "bg-[#0f2a24] text-white"
                : "bg-white border border-gray-200 text-gray-700 hover:border-[#c59a63]"
            }`}
          >
            1
          </button>

          {/* Page 2 */}
          <button
            onClick={() => setCurrentPage(2)}
            className={`w-10 h-10 rounded-xl font-medium text-base transition-colors ${
              currentPage === 2
                ? "bg-[#0f2a24] text-white"
                : "bg-white border border-gray-200 text-gray-700 hover:border-[#c59a63]"
            }`}
          >
            2
          </button>

          {/* Page 3 */}
          <button
            onClick={() => setCurrentPage(3)}
            className={`w-10 h-10 rounded-xl font-medium text-base transition-colors ${
              currentPage === 3
                ? "bg-[#0f2a24] text-white"
                : "bg-white border border-gray-200 text-gray-700 hover:border-[#c59a63]"
            }`}
          >
            3
          </button>

          {/* Page 4 */}
          <button
            onClick={() => setCurrentPage(4)}
            className={`w-10 h-10 rounded-xl font-medium text-base transition-colors ${
              currentPage === 4
                ? "bg-[#0f2a24] text-white"
                : "bg-white border border-gray-200 text-gray-700 hover:border-[#c59a63]"
            }`}
          >
            4
          </button>

          {/* Ellipsis */}
          <span className="w-10 h-10 flex items-center justify-center text-gray-400 font-medium">
            ...
          </span>

          {/* Page 10 */}
          <button
            onClick={() => setCurrentPage(10)}
            className={`w-10 h-10 rounded-xl font-medium text-base transition-colors ${
              currentPage === 10
                ? "bg-[#0f2a24] text-white"
                : "bg-white border border-gray-200 text-gray-700 hover:border-[#c59a63]"
            }`}
          >
            10
          </button>

          {/* Next Button */}
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:border-[#c59a63] hover:text-[#c59a63] disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:text-gray-500 transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
