"use client";

import Link from "next/link";
import { Bookmark, Briefcase, MapPin, Clock } from "lucide-react";
import type { JobItem } from "@/data";
import { getIcon } from "@/data";

interface JobCardProps {
  job: JobItem;
}

export default function JobCard({ job }: JobCardProps) {
  const IconComponent = getIcon(job.icon as any);

  return (
    <div className="relative group flex flex-col md:flex-row gap-5 md:gap-6 p-6 sm:p-7 bg-[#faf8f5]/60 hover:bg-[#faf8f5] border-b border-[#e8e2d6] md:border md:border-transparent md:rounded-2xl md:hover:border-[#cda872]/35 transition-all duration-300">
      <button
        type="button"
        className="absolute top-6 right-6 text-gray-300 hover:text-[#cda872] transition-colors"
        aria-label="Save job"
      >
        <Bookmark size={18} />
      </button>

      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#0a2f2c] rounded-full flex items-center justify-center text-[#cda872] shrink-0">
        {IconComponent && <IconComponent size={22} strokeWidth={1.4} />}
      </div>

      <div className="flex-1 flex flex-col min-w-0 pr-6">
        <h3 className="text-[22px] sm:text-[24px] font-serif font-bold text-[#0a2f2c] mb-3 leading-snug group-hover:text-[#cda872] transition-colors">
          {job.title}
        </h3>

        <div className="flex flex-wrap gap-x-5 gap-y-2 mb-4">
          <div className="flex items-center gap-2 text-[13px] sm:text-[14px] font-medium text-[#555]">
            <Briefcase size={15} className="text-[#cda872] shrink-0" />
            {job.department}
          </div>
          <div className="flex items-center gap-2 text-[13px] sm:text-[14px] font-medium text-[#555]">
            <Clock size={15} className="text-[#cda872] shrink-0" />
            {job.experience}
          </div>
          <div className="flex items-center gap-2 text-[13px] sm:text-[14px] font-medium text-[#555]">
            <MapPin size={15} className="text-[#cda872] shrink-0" />
            {job.location}
          </div>
          <div className="flex items-center gap-2 text-[13px] sm:text-[14px] font-medium text-[#555]">
            <Briefcase size={15} className="text-[#cda872] shrink-0" />
            {job.type}
          </div>
        </div>

        <p className="text-[#5a6270] text-[15px] sm:text-base font-light leading-[1.7] mb-5 flex-1 line-clamp-3">
          {job.description}
        </p>

        <div className="flex justify-start mt-auto">
          <Link
            href={`/careers/${job.slug}`}
            className="inline-flex items-center px-6 py-2.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[#0a2f2c] border-b-2 border-[#cda872] hover:text-[#cda872] transition-colors"
          >
            Apply Now
          </Link>
        </div>
      </div>
    </div>
  );
}
