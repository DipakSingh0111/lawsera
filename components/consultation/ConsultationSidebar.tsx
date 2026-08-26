"use client";

import { getIcon, site, SectionProps, ConsultationData } from "@/data";

export default function ConsultationSidebar(
  {
    data: data,
    className: className
  }: SectionProps<ConsultationData> = {}
) {
  const consultation = data || site.consultation;
  return (
    <div className="bg-[#fcf9f5] border border-[#f0e8dc] rounded-lg p-8 sm:p-10 h-full flex flex-col">
      
      {/* Title */}
      <h3 className="text-[22px] font-serif font-bold text-[#111111] mb-2">
        {consultation.sidebar.title}
      </h3>
      <div className="w-10 h-0.5 bg-[#cda872] mb-10"></div>

      {/* Features */}
      <div className="flex-1 space-y-8">
        {consultation.sidebar.features.map((feature: any) => {
          const IconComponent = getIcon(feature.icon as any);
          return (
            <div key={feature.id} className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-full bg-[#0a2f2c] text-[#cda872] flex items-center justify-center shrink-0">
                {IconComponent && <IconComponent size={20} strokeWidth={1.5} />}
              </div>
              <div className="flex-1">
                <h4 className="text-[15px] font-serif font-bold text-[#111111] mb-1.5">
                  {feature.title}
                </h4>
                <p className="text-gray-600 text-[13px] font-medium leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Text */}
      <div className="mt-12 pt-8 border-t border-[#f0e8dc]">
        <p className="text-[#333333] text-[13px] font-medium leading-relaxed whitespace-pre-line">
          {consultation.sidebar.footer}
        </p>
      </div>

    </div>
  );
}
