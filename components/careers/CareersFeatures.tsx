"use client";

import { getIcon, site, SectionProps, CareersData } from "@/data";

export default function CareersFeatures({
  data,
}: SectionProps<CareersData> = {}) {
  const careers = data || site.careers;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pt-4 pb-8">
      {careers.features.map((feature: any, index: number) => {
        const IconComponent = getIcon(feature.icon as any);
        return (
          <div key={index} className="flex gap-4 group">
            <div className="w-12 h-12 rounded-full bg-[#cda872]/12 flex items-center justify-center shrink-0 group-hover:bg-[#cda872] transition-colors duration-300">
              {IconComponent && (
                <IconComponent
                  size={22}
                  strokeWidth={1.4}
                  className="text-[#cda872] group-hover:text-white transition-colors duration-300"
                />
              )}
            </div>

            <div className="flex-1 min-w-0 pt-0.5">
              <h4 className="text-[17px] sm:text-lg font-serif font-bold text-[#0a2f2c] mb-1.5 leading-snug">
                {feature.title}
              </h4>
              <p className="text-[#5a6270] text-[14px] sm:text-[15px] font-normal leading-[1.65]">
                {feature.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
