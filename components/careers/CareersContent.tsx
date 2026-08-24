"use client";

import { careers, getIcon } from "@/data";
import JobCard from "./JobCard";
import CareersCTA from "./CareersCTA";
import CareersFeatures from "./CareersFeatures";

export default function CareersContent() {
  const IconComponent = getIcon("scale");
  const BriefcaseIcon = getIcon("briefcase");

  return (
    <div className="w-full bg-[#ffffff] pt-20 lg:pt-28 pb-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-20">
          
          {/* Subtitle */}
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[1px] bg-[#cda872]"></div>
            <div className="flex items-center gap-2 text-[#cda872] uppercase tracking-[0.2em] text-xs font-bold">
              {IconComponent && <IconComponent size={16} />}
              {careers.tagline}
            </div>
            <div className="w-12 h-[1px] bg-[#cda872]"></div>
          </div>

          {/* Main Title */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#111111] leading-[1.15] mb-8">
            {careers.titleLine1} <br />
            {careers.titleLine2}
          </h2>

          {/* Briefcase Badge */}
          <div className="flex flex-col items-center relative w-full max-w-4xl">
            <div className="w-12 h-12 bg-[#cda872] rounded-full flex items-center justify-center text-white mb-8 relative z-10">
              {BriefcaseIcon && <BriefcaseIcon size={20} className="fill-current" />}
            </div>
            {/* Horizontal Line behind badge */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-48 h-[1px] bg-[#cda872]/40"></div>
          </div>

          <p className="text-gray-500 font-medium text-[16px] max-w-2xl leading-relaxed">
            {careers.description}
          </p>
        </div>

        {/* Jobs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-10">
          {careers.jobs.map((job) => (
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
