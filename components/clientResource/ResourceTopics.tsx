"use client";

import { getIcon, site, SectionProps, ClientResourceData } from "@/data";

export default function ResourceTopics(
  {
    data: data,
    className: className
  }: SectionProps<ClientResourceData> = {}
) {
  const clientResource = data || site.clientResource;
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
      {clientResource.topics.map((topic: any) => {
        const IconComponent = getIcon(topic.icon as any);
        return (
          <div
            key={topic.id}
            className="bg-white border border-gray-100 rounded-lg p-6 flex flex-col items-center justify-center text-center shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md hover:border-[#cda872]/30 transition-all cursor-pointer group h-full"
          >
            <div className="mb-4 text-[#cda872] group-hover:scale-110 transition-transform duration-300">
              {IconComponent && <IconComponent size={32} strokeWidth={1.5} />}
            </div>
            <span className="text-[13px] font-bold text-[#111111] leading-tight">
              {topic.title}
            </span>
          </div>
        );
      })}
    </div>
  );
}
