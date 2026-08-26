"use client";

import { getIcon, site, SectionProps, ConsultationData } from "@/data";

export default function ConsultationSteps(
  {
    data: data,
    className: className
  }: SectionProps<ConsultationData> = {}
) {
  const consultation = data || site.consultation;
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-8 sm:p-12 shadow-sm">
      
      {/* Title */}
      <div className="flex flex-col items-center text-center mb-10">
        <h3 className="text-xl md:text-[22px] font-serif font-bold text-[#111111] mb-3">
          {consultation.steps.title}
        </h3>
        <div className="w-10 h-[1px] bg-[#cda872]"></div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 relative">
        
        {/* Subtle connecting line for desktop (optional, visual enhancement) */}
        <div className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-[1px] bg-gray-100 z-0 pointer-events-none"></div>

        {consultation.steps.items.map((step: any) => {
          const IconComponent = getIcon(step.icon as any);
          return (
            <div key={step.id} className="flex flex-col items-center text-center relative z-10 px-2 group">
              
              {/* Icon */}
              <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-[#cda872] mb-5 border-2 border-dashed border-gray-200 group-hover:border-[#cda872] transition-colors duration-300">
                {IconComponent && <IconComponent size={32} strokeWidth={1} />}
              </div>

              {/* Title */}
              <h4 className="text-[14px] font-bold text-[#111111] mb-3 leading-tight">
                {step.title}
              </h4>

              {/* Description */}
              <p className="text-gray-500 text-[13px] font-medium leading-relaxed max-w-[220px]">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
      
    </div>
  );
}
