"use client";

import Image from "next/image";
import lawseraData from "@/data/lawsera.json";
import Link from "next/link";
import { Calendar, User, Clock, ArrowRight } from "lucide-react";
import type { LegalUpdateItem } from "@/data";

interface LegalCardProps {
  post: LegalUpdateItem;
}

export default function LegalCard({ post }: LegalCardProps) {
  return (
    <article className="flex flex-col sm:flex-row bg-white border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] rounded-md overflow-hidden group hover:shadow-md transition-shadow duration-300">
      {/* Left Image */}
      <div className="relative w-full sm:w-[280px] h-[220px] sm:h-auto sm:min-h-[280px] shrink-0 overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Right Content */}
      <div className="p-6 sm:p-8 flex flex-col justify-center flex-1">
        <span className="text-[10px] font-bold tracking-widest text-[#cda872] uppercase mb-3">
          {post.category}
        </span>

        <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#111111] mb-3 leading-snug group-hover:text-[#cda872] transition-colors line-clamp-2">
          <Link href={`/legal-updates/${post.slug}`}>{post.title}</Link>
        </h3>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-gray-500 mb-4">
          <div className="flex items-center gap-1.5">
            <Calendar size={13} className="text-[#cda872]" />
            {post.date}
          </div>
          <span className="text-gray-300">•</span>
          <div className="flex items-center gap-1.5">
            <User size={13} className="text-[#cda872]" />
            By {post.author}
          </div>
          <span className="text-gray-300">•</span>
          <div className="flex items-center gap-1.5">
            <Clock size={13} className="text-[#cda872]" />
            {post.readTime}
          </div>
        </div>

        <p className="text-gray-500 text-base font-light leading-relaxed mb-5 line-clamp-2 sm:line-clamp-3">
          {post.description}
        </p>

        <div className="mt-auto">
          <Link
            href={`/legal-updates/${post.slug}`}
            className="inline-flex items-center gap-2 text-[11px] font-bold text-[#0a2f2c] uppercase tracking-wider hover:text-[#cda872] transition-colors"
          >{lawseraData.ui.buttons.readMore.toUpperCase()}<ArrowRight
              size={14}
              className="text-[#0a2f2c] group-hover:text-[#cda872] transition-colors"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
