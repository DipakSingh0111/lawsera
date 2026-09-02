"use client";

import Image from "next/image";
import { site as lawseraData } from "@/data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudyItem } from "@/data";

interface CaseStudyCardProps {
  item: CaseStudyItem;
  viewMode: "grid" | "list";
}

export default function CaseStudyCard({ item, viewMode }: CaseStudyCardProps) {
  if (viewMode === "list") {
    return (
      <div className="flex flex-col md:flex-row bg-white overflow-hidden group shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-shadow duration-300">
        {/* Left Image */}
        <div className="relative w-full md:w-[45%] lg:w-[40%] h-[250px] md:h-auto overflow-hidden">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Right Content */}
        <div className="w-full md:w-[55%] lg:w-[60%] p-8 lg:p-12 flex flex-col justify-center">
          <span className="text-[10px] font-bold tracking-widest text-[#cda872] uppercase mb-3">
            {item.category}
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#111111] mb-5 leading-tight group-hover:text-[#cda872] transition-colors">
            <Link href={`/case-study/${item.slug}`}>{item.title}</Link>
          </h3>
          <div className="w-8 h-[2px] bg-[#cda872] mb-5"></div>
          <p className="text-gray-500 text-base font-light leading-relaxed mb-6 line-clamp-3">
            {item.description}
          </p>
          <Link
            href={`/case-study/${item.slug}`}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#111111] uppercase tracking-wider hover:text-[#cda872] transition-colors"
          >{lawseraData.ui.buttons.readMore}<ArrowRight size={14} className="text-[#cda872]" />
          </Link>
        </div>
      </div>
    );
  }

  // Grid View
  return (
    <div className="flex flex-col bg-white overflow-hidden group shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-shadow duration-300 h-full">
      {/* Top Image */}
      <div className="relative w-full h-[250px] overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Bottom Content */}
      <div className="p-8 flex flex-col flex-1">
        <span className="text-[10px] font-bold tracking-widest text-[#cda872] uppercase mb-3">
          {item.category}
        </span>
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#111111] mb-4 leading-tight group-hover:text-[#cda872] transition-colors">
          <Link href={`/case-study/${item.slug}`}>{item.title}</Link>
        </h3>
        <div className="w-8 h-[2px] bg-[#cda872] mb-4"></div>
        <p className="text-gray-500 text-base font-light leading-relaxed mb-6 line-clamp-3 flex-1">
          {item.description}
        </p>
        <Link
          href={`/case-study/${item.slug}`}
          className="inline-flex items-center gap-2 text-xs font-bold text-[#111111] uppercase tracking-wider hover:text-[#cda872] transition-colors mt-auto"
        >{lawseraData.ui.buttons.readMore}<ArrowRight size={14} className="text-[#cda872]" />
        </Link>
      </div>
    </div>
  );
}
