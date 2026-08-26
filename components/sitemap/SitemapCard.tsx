"use client";

import Link from "next/link";
import { site as lawseraData } from "@/data";
import { ArrowRight } from "lucide-react";
import { SitemapCategory } from "@/data";
import { getIcon } from "@/data";

interface SitemapCardProps {
  category: SitemapCategory;
}

export default function SitemapCard({ category }: SitemapCardProps) {
  const IconComponent = getIcon(category.icon as any);

  return (
    <div className="flex flex-col h-full bg-white/50 backdrop-blur-sm rounded p-4 hover:shadow-lg transition-all duration-300">
      
      {/* Custom Header (Icon Box + Text Box) */}
      <div className="flex items-stretch mb-6 h-[46px]">
        {/* Icon Box */}
        <div className="w-[46px] border border-[#cda872] text-[#cda872] flex items-center justify-center rounded-l-sm bg-[#fdfcfb]">
          {IconComponent && <IconComponent size={20} strokeWidth={1.5} />}
        </div>
        {/* Title Box */}
        <div className="flex-1 bg-[#0a2f2c] rounded-r-sm flex items-center px-4 overflow-hidden">
          <h3 className="text-white text-[14px] font-bold truncate">
            {category.title}
          </h3>
        </div>
      </div>

      {/* Links List */}
      <ul className="flex-1 space-y-3 mb-6 px-2">
        {category.links.map((link: any, idx: number) => (
          <li key={idx} className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#0a2f2c] mt-2 shrink-0"></div>
            <Link
              href={link.href}
              className="text-[#333333] text-[13px] font-medium leading-relaxed hover:text-[#cda872] transition-colors line-clamp-2"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* View All Links */}
      <div className="px-2">
        <Link
          href="#"
          className="inline-flex items-center gap-2 text-[#d87d2b] text-[13px] font-bold hover:text-[#b86b24] transition-colors group"
        >{lawseraData.ui.buttons.viewAllPages}<ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

    </div>
  );
}
