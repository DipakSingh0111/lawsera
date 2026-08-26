"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, User, Clock, ArrowRight } from "lucide-react";

export default function LegalCard({ post }: { post: any }) {
  return (
    <article className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.06)] ls-hover-lift">
      <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 p-4 sm:p-5">
        <Link
          href={`/legal-updates/${post.slug}`}
          className="relative w-full sm:w-[200px] lg:w-[220px] h-[180px] sm:h-[160px] shrink-0 rounded-lg overflow-hidden bg-gray-100"
        >
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 hover:scale-105"
          />
        </Link>

        <div className="flex flex-col flex-1 min-w-0 py-0.5">
          {post.category && (
            <span className="text-[#cda872] text-[11px] font-bold uppercase tracking-[0.14em] mb-2">
              {post.category}
            </span>
          )}

          <Link href={`/legal-updates/${post.slug}`}>
            <h3 className="text-[18px] sm:text-[20px] font-serif font-bold text-[#111111] leading-snug hover:text-[#0a2f2c] transition-colors">
              {post.title}
            </h3>
          </Link>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-gray-500">
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={13} className="text-[#cda872]" />
              {post.date}
            </span>
            {post.author && (
              <span className="inline-flex items-center gap-1.5">
                <User size={13} className="text-[#cda872]" />
                By {post.author}
              </span>
            )}
            {post.readTime && (
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} className="text-[#cda872]" />
                {post.readTime}
              </span>
            )}
          </div>

          {post.description && (
            <p className="mt-3 text-[14px] text-gray-500 font-light leading-relaxed line-clamp-2">
              {post.description}
            </p>
          )}

          <Link
            href={`/legal-updates/${post.slug}`}
            className="mt-4 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#111111] hover:text-[#cda872] transition-colors"
          >
            Read More <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
