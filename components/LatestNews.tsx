"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Scale, Calendar, ArrowRight } from "lucide-react";
import SquarePagination from "@/components/common/SquarePagination";
import { site, type NewsMediaItem } from "@/data";

const ITEMS_PER_PAGE = 6;

function ChannelBadge({ article }: { article: NewsMediaItem }) {
  if (article.isJagran) {
    return (
      <div className="bg-white px-2.5 py-1.5 shadow-md rounded-md min-w-[78px]">
        <div className="text-center leading-tight">
          <span className="block text-[10px] text-[#e20613] font-bold">☀</span>
          <span className="block text-[11px] font-black text-black tracking-tight">
            दैनिक जागरण
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${article.badgeBg} px-2.5 py-1.5 shadow-md rounded-md min-w-[78px] text-white text-center`}
    >
      <span className="block text-[12px] sm:text-[13px] font-black tracking-wide leading-none">
        {article.logoText}
      </span>
      {article.logoSub ? (
        <span className="mt-1 inline-block bg-[#00a8ff] text-[8px] font-semibold tracking-wide px-1.5 py-0.5 rounded-sm leading-none">
          {article.logoSub}
        </span>
      ) : null}
    </div>
  );
}

export default function LatestNews() {
  const newsData = site.newsMedia;
  const newsArticles = newsData.posts;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(newsArticles.length / ITEMS_PER_PAGE);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const paginatedArticles = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return newsArticles.slice(start, start + ITEMS_PER_PAGE);
  }, [currentPage, newsArticles]);

  return (
    <section className="w-full bg-[#fcfbf9] text-[#1a1a1a] ls-section font-sans">
      <div className="ls-container">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="flex justify-center mb-3">
            <Scale size={28} className="text-[#c59a63]" strokeWidth={1.4} />
          </div>

          <p className="text-[#c59a63] text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.18em] mb-3">
            {newsData.tagline}
          </p>

          <h2 className="text-[28px] sm:text-[40px] lg:text-[44px] font-serif font-bold text-[#0f2a24] tracking-tight leading-tight">
            {newsData.title}
          </h2>

          <div className="flex items-center justify-center my-4">
            <div className="w-16 h-[2px] bg-[#c59a63]" />
          </div>

          <p className="text-gray-600 text-[14px] sm:text-[15px] font-light max-w-xl mx-auto leading-relaxed">
            {newsData.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-14">
          {paginatedArticles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden flex flex-col hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-shadow duration-300 group"
            >
              <Link
                href={`/news/${article.slug}`}
                className="flex flex-col flex-1"
              >
                <div className="relative w-full h-[220px] overflow-hidden bg-gray-100">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 z-10">
                    <ChannelBadge article={article} />
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-[#c59a63] text-[12px] font-medium mb-3">
                    <Calendar size={14} className="text-[#c59a63]" />
                    <span>{article.date}</span>
                  </div>

                  <h3 className="text-[17px] sm:text-[18px] font-serif font-bold text-[#111111] leading-snug mb-5 group-hover:text-[#0f2a24] transition-colors line-clamp-3">
                    {article.title}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-2 text-[12px] font-bold text-[#c59a63] uppercase tracking-[0.12em] group-hover:gap-3 transition-all">
                    {newsData.labels.readMore}
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
        <div className="flex justify-center">
          <SquarePagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </section>
  );
}
