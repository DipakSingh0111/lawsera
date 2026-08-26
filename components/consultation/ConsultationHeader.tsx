"use client";

import { getIcon, site, SectionProps, ConsultationData } from "@/data";

export default function ConsultationHeader(
  {
    data: data,
    className: className
  }: SectionProps<ConsultationData> = {}
) {
  const consultation = data || site.consultation;
  const ScaleIcon = getIcon("scale");

  return (
    <div className="flex flex-col items-center text-center mb-10 px-4">
      <div className="flex flex-col items-center mb-4">
        <span className="ls-tagline">{consultation.tagline}</span>
        <span className="ls-tagline-divider" />
      </div>

      <h2 className="ls-title-lg mb-6">{consultation.title}</h2>

      {/* Decorative Divider */}
      <div className="flex items-center gap-3 mb-8 w-full max-w-[200px] justify-center">
        <div className="h-[1px] bg-[#cda872] flex-1 relative">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#cda872]"></div>
        </div>
        <div className="text-[#cda872]">
          {ScaleIcon && <ScaleIcon size={24} strokeWidth={1.5} />}
        </div>
        <div className="h-[1px] bg-[#cda872] flex-1 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#cda872]"></div>
        </div>
      </div>

      {/* Description */}
      <p className="text-[#333333] font-medium text-[15px] max-w-2xl leading-relaxed">
        {consultation.description}
      </p>
    </div>
  );
}
