"use client";

import { getIcon, site, SectionProps, ConsultationData } from "@/data";

export default function ConsultationHeader({
  data,
}: SectionProps<ConsultationData> = {}) {
  const consultation = data || site.consultation;
  const ScaleIcon = getIcon("scale");

  return (
    <div className="flex flex-col items-center text-center mb-10 lg:mb-12">
      <div className="flex items-center justify-center gap-4 mb-4">
        <span className="w-10 sm:w-14 h-px bg-[#c5a059]" />
        <span className="text-[12px] sm:text-[13px] font-bold tracking-[0.22em] uppercase text-[#c5a059]">
          {consultation.tagline}
        </span>
        <span className="w-10 sm:w-14 h-px bg-[#c5a059]" />
      </div>

      <h2 className="text-[36px] sm:text-5xl lg:text-[52px] font-serif font-bold text-[#0a2f2c] leading-tight mb-5">
        {consultation.title}
      </h2>

      <div className="text-[#c5a059] mb-6">
        {ScaleIcon && <ScaleIcon size={28} strokeWidth={1.35} />}
      </div>

      <p className="text-[#555555] text-[15px] sm:text-base font-normal leading-[1.75] max-w-2xl">
        {consultation.description}
      </p>
    </div>
  );
}
