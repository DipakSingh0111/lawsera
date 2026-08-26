"use client";

import { getIcon, site, SectionProps, CareersData } from "@/data";

export default function CareersFeatures(
  {
    data: data,
    className: className
  }: SectionProps<CareersData> = {}
) {
  const careers = data || site.careers;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pb-16">
      {careers.features.map((feature: any, index: number) => {
        const IconComponent = getIcon(feature.icon as any);
        return (
          <div key={index} className="flex gap-5 group">
            {/* Left Icon (Gold Circle outline/background) */}
            <div className="w-14 h-14 rounded-full bg-[#fcf9f5] border border-[#f0e8dc] flex items-center justify-center shrink-0 group-hover:bg-[#cda872] group-hover:border-[#cda872] transition-colors duration-300">
              {IconComponent && (
                <IconComponent size={24} className="text-[#cda872] group-hover:text-white transition-colors duration-300" />
              )}
            </div>
            
            {/* Right Text */}
            <div className="flex-1 pt-1">
              <h4 className="text-[15px] font-serif font-bold text-[#111111] mb-2 leading-snug">
                {feature.title}
              </h4>
              <p className="text-gray-500 text-[13px] font-medium leading-[1.6]">
                {feature.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
