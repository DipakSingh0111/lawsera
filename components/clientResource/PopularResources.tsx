"use client";

import Link from "next/link";
import { site as lawseraData } from "@/data";
import { ArrowRight } from "lucide-react";
import { getIcon, site, SectionProps, ClientResourceData } from "@/data";

export default function PopularResources(
  {
    data: data,
    className: className
  }: SectionProps<ClientResourceData> = {}
) {
  const clientResource = data || site.clientResource;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {clientResource.popularResources.map((resource: any) => {
        const IconComponent = getIcon(resource.icon as any);
        return (
          <div
            key={resource.id}
            className="bg-white border border-gray-100 rounded-lg p-8 flex flex-col h-full shadow-[0_2px_15px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow group"
          >
            {/* Top row: Icon + Title */}
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#0a2f2c] text-[#cda872] flex items-center justify-center shrink-0">
                {IconComponent && <IconComponent size={20} />}
              </div>
              <h4 className="text-[17px] font-serif font-bold text-[#111111] leading-snug pt-1 min-h-[2.75rem] line-clamp-2 group-hover:text-[#0a2f2c] transition-colors">
                {resource.title}
              </h4>
            </div>

            {/* Description */}
            <p className="text-gray-500 text-[13px] font-medium leading-relaxed min-h-[3.9rem] line-clamp-3 mb-6">
              {resource.description}
            </p>

            {/* Bottom Link */}
            <Link
              href={`/client-resource/${resource.slug}`}
              className="inline-flex items-center gap-2 text-[#d87d2b] text-[13px] font-bold hover:text-[#b86b24] transition-colors mt-auto"
            >{lawseraData.ui.buttons.readMore}<ArrowRight size={16} />
            </Link>
          </div>
        );
      })}
    </div>
  );
}
