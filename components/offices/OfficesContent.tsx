"use client";

import { getIcon, site, SectionProps, OfficesData } from "@/data";
import OfficeCard from "./OfficeCard";

export default function OfficesContent(
  {
    data: data,
    className: className
  }: SectionProps<OfficesData> = {}
) {
  const offices = data || site.offices;
  const ScaleIcon = getIcon("scale");

  return (
    <div className="w-full bg-[#fcfbf9] py-20 lg:py-28 font-sans">
      <div className="ls-container">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16">
          
          <div className="flex flex-col items-center mb-4">
            <span className="ls-tagline">{offices.tagline}</span>
            <span className="ls-tagline-divider" />
          </div>

          <h2 className="ls-title-lg mb-6">{offices.title}</h2>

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
          {offices.items.map((office: any) => (
            <OfficeCard key={office.id} office={office} />
          ))}
        </div>

      </div>
    </div>
  );
}
