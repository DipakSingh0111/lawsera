"use client";

import Image from "next/image";
import { getIcon, site, SectionProps, ClientResourceData } from "@/data";

export default function ClientResourceHero(
  {
    data: data,
    className: className
  }: SectionProps<ClientResourceData> = {}
) {
  const clientResource = data || site.clientResource;
  const ScaleIcon = getIcon("scale");

  return (
    <div className="w-full bg-[#fdfcfb] pt-16 pb-20 lg:pt-24 lg:pb-28">
      <div className="ls-container">
        
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left Content */}
          <div className="flex-1 w-full flex flex-col items-start text-left">
            
            {/* Tagline */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-[1px] bg-[#cda872]"></div>
              <div className="flex items-center gap-2 ls-tagline">
                {ScaleIcon && <ScaleIcon size={16} />}
                {clientResource.tagline}
              </div>
              <div className="w-10 h-[1px] bg-[#cda872]"></div>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#0a2f2c] leading-[1.1] mb-6">
              {clientResource.titleLine1} <br />
              {clientResource.titleLine2}
            </h2>

            {/* Diamond Divider */}
            <div className="flex items-center gap-2 w-16 mb-8">
              <div className="h-[1px] bg-[#cda872] flex-1"></div>
              <div className="w-1.5 h-1.5 bg-[#cda872] rotate-45"></div>
              <div className="h-[1px] bg-[#cda872] flex-1"></div>
            </div>

            {/* Description */}
            <p className="text-gray-600 font-medium text-[15px] leading-relaxed max-w-lg">
              {clientResource.description}
            </p>
            
          </div>

          {/* Right Image */}
          <div className="flex-1 w-full">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#cda872] shadow-sm p-1.5">
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                <Image
                  src={clientResource.image}
                  alt="Client Resources"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

        </div>
        
      </div>
    </div>
  );
}
