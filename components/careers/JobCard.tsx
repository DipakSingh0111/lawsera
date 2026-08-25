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
    <div className="bg-white border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] rounded-md p-6 flex flex-col md:flex-row gap-5 relative group hover:shadow-md transition-shadow duration-300">
      
      {/* Top Right Bookmark */}
      <button className="absolute top-6 right-6 text-gray-400 hover:text-[#cda872] transition-colors">
        <Bookmark size={20} />
      </button>

      {/* Left Icon */}
      <div className="w-16 h-16 bg-[#0a2f2c] rounded-full flex items-center justify-center text-[#cda872] shrink-0">
        {IconComponent && <IconComponent size={24} />}
      </div>

      {/* Right Content */}
      <div className="flex-1 flex flex-col">
        <h3 className="text-xl font-serif font-bold text-[#111111] pr-8 mb-3 group-hover:text-[#0a2f2c] transition-colors leading-snug">
          {job.title}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 mb-4">
          <div className="flex items-center gap-2 text-[12px] font-medium text-gray-600">
            <Briefcase size={14} className="text-[#cda872]" />
            {job.department}
          </div>
          <div className="flex items-center gap-2 text-[12px] font-medium text-gray-600">
            <Clock size={14} className="text-[#cda872]" />
            {job.experience}
          </div>
          <div className="flex items-center gap-2 text-[12px] font-medium text-gray-600">
            <MapPin size={14} className="text-[#cda872]" />
            {job.location}
          </div>
          <div className="flex items-center gap-2 text-[12px] font-medium text-gray-600">
            <Briefcase size={14} className="text-[#cda872]" />
            {job.type}
          </div>
        </div>

        <p className="text-gray-500 text-[13px] font-light leading-relaxed mb-5 flex-1 line-clamp-2">
          {job.description}
        </p>

        <div className="flex justify-end mt-auto">
          <Link
            href={`/careers/${job.slug}`}
            className="px-5 py-2 border border-[#cda872] text-[#cda872] text-[11px] font-bold uppercase tracking-wider rounded-sm hover:bg-[#cda872] hover:text-white transition-colors"
          >
            APPLY NOW
          </Link>
        </div>
      </div>
    </div>
  );
}
