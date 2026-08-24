"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industries, getIcon } from "@/data";

export default function IndustriesContent() {
  const ScaleIcon = getIcon("scale");

  return (
    <section className="w-full bg-[#faf8f5] py-14 px-4 sm:px-8 lg:px-12 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <ScaleIcon size={22} className="text-[#c5a059]" />
            <span className="text-[#c5a059] font-bold text-[15px] tracking-[0.15em] uppercase">
              {industries.tagline}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#0a2f2c] mb-6">
            {industries.title}
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-[#c5a059]"></div>
            <div className="w-2 h-2 border border-[#c5a059] rotate-45"></div>
            <div className="h-[1px] w-12 bg-[#c5a059]"></div>
          </div>
          <p className="text-gray-500 text-[16px] leading-relaxed">
            {industries.description}
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.items.map((industry) => {
            const IconComponent = getIcon(industry.icon as any);
            return (
              <div
                key={industry.id}
                className="group relative bg-white rounded-xl border border-gray-100 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col min-h-[380px] overflow-hidden"
              >
                {/* Absolute link overlay */}
                <Link href={industry.link} className="absolute inset-0 z-20">
                  <span className="sr-only">{industry.title}</span>
                </Link>

                {/* Top Section: Icon & Title */}
                <div className="flex items-center gap-4 mb-5 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-[#faf8f5] flex items-center justify-center border border-gray-100 group-hover:bg-[#c5a059] transition-colors duration-300 shrink-0">
                    <IconComponent
                      size={20}
                      className="text-[#0a2f2c] group-hover:text-white transition-colors duration-300"
                    />
                  </div>
                  <h3 className="font-serif font-bold text-[19px] text-[#0a2f2c] leading-tight group-hover:text-[#c5a059] transition-colors duration-300">
                    {industry.title}
                  </h3>
                </div>

                {/* Banner Image */}
                <div className="relative w-full h-40 rounded-lg overflow-hidden mb-5">
                  <Image
                    src={industry.image}
                    alt={industry.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Description */}
                <div className="relative z-10 flex-grow">
                  <p className="text-gray-500 text-[14px] leading-relaxed">
                    {industry.description}
                  </p>
                </div>

                {/* Right Arrow (Bottom Right) */}
                <div className="relative z-10 flex justify-end mt-4">
                  <span className="text-[#c5a059] group-hover:text-[#0a2f2c] transition-colors duration-300">
                    <ArrowRight
                      size={20}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
