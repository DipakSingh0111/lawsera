"use client";

import { getIcon, site, SectionProps, CareersData } from "@/data";
import JobCard from "./JobCard";
import CareersCTA from "./CareersCTA";
import CareersFeatures from "./CareersFeatures";

export default function CareersContent({
  data,
}: SectionProps<CareersData> = {}) {
  const careers = data || site.careers;
  const IconComponent = getIcon("scale");
  const BriefcaseIcon = getIcon("briefcase");

  return (
    <div className="w-full bg-white ls-section font-sans">
      <div className="ls-container">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14 lg:mb-16">
          <div className="mb-3 text-[#cda872]">
            {IconComponent && <IconComponent size={36} strokeWidth={1.4} />}
          </div>

          <div className="flex flex-col items-center mb-5">
            <span className="ls-tagline">{careers.tagline}</span>
            <span className="ls-tagline-divider" />
          </div>

          <h2 className="text-[32px] sm:text-4xl lg:text-[48px] font-serif font-bold text-[#0a2f2c] leading-[1.15] tracking-tight mb-8">
            {careers.titleLine1}
            <br />
            <span className="text-[#cda872]">{careers.titleLine2}</span>
          </h2>

          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-7">
            <span className="w-12 sm:w-16 h-px bg-[#cda872]/70" />
            <span className="w-12 h-12 rounded-full bg-[#cda872]/15 text-[#cda872] flex items-center justify-center">
              {BriefcaseIcon && <BriefcaseIcon size={22} strokeWidth={1.4} />}
            </span>
            <span className="w-12 sm:w-16 h-px bg-[#cda872]/70" />
          </div>

          <p className="text-[#555] text-base sm:text-[17px] font-normal leading-[1.75] max-w-2xl">
            {careers.description}
          </p>
        </div>

        {/* Jobs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-6 mb-12">
          {careers.jobs.map((job: any) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        <CareersCTA />
        <CareersFeatures />
      </div>
    </div>
  );
}
