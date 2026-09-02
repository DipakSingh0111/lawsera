"use client";

import Link from "next/link";
import Image from "next/image";
import { Users, Send } from "lucide-react";
import { site, SectionProps, CareersData } from "@/data";

export default function CareersCTA(
  {
    data: data,
    className: className
  }: SectionProps<CareersData> = {}
) {
  const careers = data || site.careers;
  return (
    <div className="w-full bg-[#fcf9f5] border border-[#f0e8dc] rounded-md p-5 sm:p-6 md:p-8 relative overflow-hidden flex flex-col md:flex-row items-center gap-6 md:gap-8 mt-12 sm:mt-16 mb-16 sm:mb-20">
      
      {/* Subtle Background Pattern */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#cda872 1px, transparent 1px)', backgroundSize: '16px 16px' }}
      ></div>

      {/* Left Icon */}
      <div className="w-[84px] h-[84px] sm:w-[100px] sm:h-[100px] md:w-[120px] md:h-[120px] bg-[#0a2f2c] rounded-full flex items-center justify-center shrink-0 relative z-10 md:ml-4 lg:ml-12 shadow-sm">
        <Users size={40} strokeWidth={1.5} className="text-[#d87d2b]" />
      </div>

      {/* Text Content */}
      <div className="flex-1 text-center md:text-left relative z-10 md:ml-2 lg:ml-4 min-w-0">
        <h3 className="text-[24px] sm:text-[28px] font-serif font-bold text-[#0a2f2c] mb-2 leading-snug">
          {careers.cta.title}
        </h3>
        <p className="text-[#555] text-[15px] sm:text-base font-normal leading-[1.7] max-w-[380px] mx-auto md:mx-0">
          {careers.cta.description}
        </p>
      </div>

      {/* Button */}
      <div className="relative z-10 shrink-0 lg:mr-[280px]">
        <Link
          href={careers.cta.buttonHref}
          className="inline-flex items-center gap-3 px-5 sm:px-6 py-3.5 sm:py-4 bg-[#0a2f2c] text-white text-[11px] sm:text-[12px] font-bold uppercase tracking-wider rounded-sm hover:bg-[#0d3b38] transition-colors shadow-md"
        >
          {careers.cta.buttonLabel}
          <Send size={16} />
        </Link>
      </div>

      {/* Right Image (Courthouse Illustration) */}
      <div className="hidden lg:block absolute right-0 bottom-0 top-0 w-[280px] z-0 pointer-events-none">
        <div className="absolute inset-0 flex items-end justify-end opacity-[0.6]">
           <Image
            src="/careers-cta.jpg"
            alt="Careers at Lawsera"
            fill
            className="object-cover object-center"
          />
        </div>
        {/* Left fade overlay */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#fcf9f5] to-transparent z-10" />
      </div>

    </div>
  );
}
