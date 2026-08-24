"use client";

import { offices, getIcon } from "@/data";
import OfficeCard from "./OfficeCard";

export default function OfficesContent() {
  const ScaleIcon = getIcon("scale");

  return (
    <div className="w-full bg-[#fcfbf9] py-20 lg:py-28 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16">
          
          {/* Subtitle */}
          <div className="flex flex-col items-center mb-4">
            <div className="text-[#cda872] uppercase tracking-[0.2em] text-xs font-bold mb-2">
              {offices.tagline}
            </div>
            {/* Diamond Divider */}
            <div className="flex items-center gap-2 w-16 justify-center">
              <div className="h-[1px] bg-[#cda872] flex-1"></div>
              <div className="w-1.5 h-1.5 bg-[#cda872] rotate-45"></div>
              <div className="h-[1px] bg-[#cda872] flex-1"></div>
            </div>
          </div>
          
          {/* Main Title */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#0a2f2c] mb-6">
            {offices.title}
          </h2>

          {/* Decorative Divider */}
          <div className="flex items-center gap-3 mb-8 w-full max-w-[200px] justify-center">
            <div className="h-[1px] bg-[#cda872] flex-1 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#cda872]"></div>
            </div>
            <div className="text-[#cda872]">
              {ScaleIcon && <ScaleIcon size={20} />}
            </div>
            <div className="h-[1px] bg-[#cda872] flex-1 relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#cda872]"></div>
            </div>
          </div>

          <p className="text-gray-600 font-medium text-[15px] max-w-2xl leading-relaxed">
            {offices.description}
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {offices.items.map((office) => (
            <OfficeCard key={office.id} office={office} />
          ))}
        </div>

      </div>
    </div>
  );
}
