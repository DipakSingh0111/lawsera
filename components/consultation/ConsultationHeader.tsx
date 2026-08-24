"use client";

import { consultation, getIcon } from "@/data";

export default function ConsultationHeader() {
  const ScaleIcon = getIcon("scale");

  return (
    <div className="flex flex-col items-center text-center mb-10 px-4">
      {/* Tagline & Diamond Divider */}
      <div className="flex flex-col items-center mb-4">
        <div className="text-[#cda872] uppercase tracking-[0.2em] text-[13px] font-bold mb-2">
          {consultation.tagline}
        </div>
        <div className="flex items-center gap-2 w-16 justify-center">
          <div className="h-[1px] bg-[#cda872] flex-1"></div>
          <div className="w-1.5 h-1.5 bg-[#cda872] rotate-45"></div>
          <div className="h-[1px] bg-[#cda872] flex-1"></div>
        </div>
      </div>

      {/* Main Title */}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#0a2f2c] mb-6">
        {consultation.title}
      </h2>

      {/* Decorative Divider */}
      <div className="flex items-center gap-3 mb-8 w-full max-w-[200px] justify-center">
        <div className="h-[1px] bg-[#cda872] flex-1 relative">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#cda872]"></div>
        </div>
        <div className="text-[#cda872]">
          {ScaleIcon && <ScaleIcon size={24} strokeWidth={1.5} />}
        </div>
        <div className="h-[1px] bg-[#cda872] flex-1 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#cda872]"></div>
        </div>
      </div>

      {/* Description */}
      <p className="text-[#333333] font-medium text-[15px] max-w-2xl leading-relaxed">
        {consultation.description}
      </p>
    </div>
  );
}
