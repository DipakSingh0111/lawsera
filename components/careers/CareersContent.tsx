"use client";

import { getIcon, site, SectionProps, CareersData } from "@/data";
import JobCard from "./JobCard";
import CareersCTA from "./CareersCTA";
import CareersFeatures from "./CareersFeatures";

export default function CareersContent(
  {
    data: data,
    className: className
  }: SectionProps<CareersData> = {}
) {
  const careers = data || site.careers;
  const IconComponent = getIcon("scale");
  const BriefcaseIcon = getIcon("briefcase");

  return (
    <div className="w-full bg-[#ffffff] pt-10 lg:pt-18 pb-10 font-sans">
      <div className="ls-container">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16 lg:mb-20">
          {/* Top Scale Icon */}
          <div className="mb-3 text-[#cda872]">
            {IconComponent && <IconComponent size={40} strokeWidth={1.5} />}
          </div>
          
          <div className="flex flex-col items-center mb-6">
            <span className="ls-tagline">{careers.tagline}</span>
            <span className="ls-tagline-divider" />
          </div>

          <h2 className="ls-title-lg leading-[1.15] mb-10">
            {careers.titleLine1} <br />
            {careers.titleLine2}
          </h2>

          {/* Briefcase Badge with Side Lines */}
          <div className="flex items-center justify-center w-full mb-8">
            <div className="flex items-center gap-4 sm:gap-6">
              <div className="w-12 sm:w-20 h-[2px] bg-[#cda872]"></div>
              <div className="w-14 h-14 bg-[#cda872] rounded-full flex items-center justify-center text-white shrink-0">
                {BriefcaseIcon && (
                  <BriefcaseIcon size={24} strokeWidth={1.5} />
                )}
              </div>
              <div className="w-12 sm:w-20 h-[2px] bg-[#cda872]"></div>
            </div>
          </div>

          <p className="text-gray-500 font-medium text-[16px] max-w-2xl leading-relaxed">
            {careers.description}
          </p>
        </div>

        {/* Jobs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-10">
          {careers.jobs.map((job: any) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        {/* CTA Banner */}
        <CareersCTA />

        {/* Features Row */}
        <CareersFeatures />
      </div>
    </div>
  );
}
