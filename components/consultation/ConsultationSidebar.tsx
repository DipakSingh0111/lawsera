"use client";

import { getIcon, site, SectionProps, ConsultationData } from "@/data";

export default function ConsultationSidebar({
  data,
}: SectionProps<ConsultationData> = {}) {
  const consultation = data || site.consultation;

  return (
    <div className="h-full bg-[#faf8f5] p-6 sm:p-8 lg:p-10 flex flex-col">
      <h3 className="text-[22px] sm:text-2xl font-serif font-bold text-[#0a2f2c] mb-2">
        {consultation.sidebar.title}
      </h3>
      <div className="w-10 h-[2px] bg-[#c5a059] mb-8" />

      <div className="flex-1 space-y-6">
        {consultation.sidebar.features.map((feature: any) => {
          const IconComponent = getIcon(feature.icon);
          return (
            <div key={feature.id} className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#0a2f2c] text-[#c5a059] flex items-center justify-center shrink-0">
                {IconComponent && (
                  <IconComponent size={20} strokeWidth={1.4} />
                )}
              </div>
              <div className="min-w-0 pt-0.5">
                <h4 className="text-[15px] sm:text-base font-serif font-bold text-[#0a2f2c] mb-1 leading-snug">
                  {feature.title}
                </h4>
                <p className="text-[#555555] text-[13px] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 pt-6 border-t border-[#e8e2d6]">
        <p className="text-[#444] text-[13px] leading-relaxed whitespace-pre-line">
          {consultation.sidebar.footer}
        </p>
      </div>
    </div>
  );
}
