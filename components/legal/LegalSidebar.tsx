"use client";

import Image from "next/image";
import lawseraData from "@/data/lawsera.json";
import Link from "next/link";
import { ArrowRight, ChevronRight, Lock } from "lucide-react";
import { legalUpdates } from "@/data";

export default function LegalSidebar() {
  return (
    <aside className="space-y-8 w-full max-w-sm mx-auto lg:mx-0">
      {/* Subscribe Widget */}
      <div className="bg-white border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] rounded-md p-8">
        <h3 className="text-xl font-serif font-bold text-[#111111] mb-4">{lawseraData.legalUpdates.labels?.subscribeToUpdates}</h3>
        <p className="text-base text-gray-500 font-light mb-6">{lawseraData.legalUpdates.labels?.getLatestInsights}</p>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 border border-gray-200 rounded-sm text-base focus:outline-none focus:border-[#cda872] focus:ring-1 focus:ring-[#cda872] transition-colors"
            required
          />
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3 bg-[#0a2f2c] text-white text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-[#0d3b38] transition-colors"
          >
            SUBSCRIBE <ArrowRight size={14} />
          </button>
        </form>
        <div className="flex items-start gap-2 mt-4 text-[11px] text-gray-400">
          <Lock size={12} className="mt-0.5 shrink-0" />
          <span>{lawseraData.legalUpdates.labels?.respectPrivacy}</span>
        </div>
      </div>

      {/* Practice Areas Widget */}
      <div className="bg-white border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] rounded-md p-8">
        <h3 className="text-xl font-serif font-bold text-[#111111] mb-6">{lawseraData.legalUpdates.labels?.practiceAreas}</h3>
        <ul className="space-y-3">
          {legalUpdates.practiceAreas.map((area, index) => (
            <li key={index}>
              <Link
                href="#"
                className="flex items-center justify-between py-2 text-base text-gray-600 font-medium hover:text-[#cda872] transition-colors group"
              >
                {area}
                <ChevronRight
                  size={16}
                  className="text-gray-400 group-hover:text-[#cda872] transition-colors"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Popular Posts Widget */}
      <div className="bg-white border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] rounded-md p-8">
        <h3 className="text-xl font-serif font-bold text-[#111111] mb-6">{lawseraData.legalUpdates.labels?.popularPosts}</h3>
        <div className="space-y-6">
          {legalUpdates.popularPosts.map((post) => (
            <Link
              href={`/legal-updates/${post.slug}`}
              key={post.id}
              className="flex gap-4 group"
            >
              <div className="relative w-20 h-20 shrink-0 rounded-md overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex flex-col justify-center">
                <h4 className="text-[13px] sm:text-base font-bold text-[#111111] mb-2 leading-snug group-hover:text-[#cda872] transition-colors line-clamp-2">
                  {post.title}
                </h4>
                <span className="text-[11px] text-gray-400 font-medium">
                  {post.date}
                </span>
              </div>
            </Link>
          ))}
        </div>
        <Link
          href={legalUpdates.viewAllHref}
          className="inline-flex items-center gap-2 text-[11px] font-bold text-[#0a2f2c] uppercase tracking-wider hover:text-[#cda872] transition-colors mt-8"
        >{lawseraData.legalUpdates.labels?.viewAllPosts}<ArrowRight
            size={14}
            className="text-[#0a2f2c] group-hover:text-[#cda872] transition-colors"
          />
        </Link>
      </div>
    </aside>
  );
}
