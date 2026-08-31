"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import { getIcon, site, SectionProps, ClientResourceData } from "@/data";

export default function DownloadsTools(
  {
    data: data,
    className: className
  }: SectionProps<ClientResourceData> = {}
) {
  const clientResource = data || site.clientResource;
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {clientResource.downloads.map((item: any) => {
        const IconComponent = getIcon(item.icon as any);
        return (
          <a
            key={item.id}
            href="/dummy.pdf"
            download={`${item.title.replace(/\s+/g, '-').toLowerCase()}.pdf`}
            className="bg-white border border-gray-100 rounded-lg p-5 flex items-center gap-4 group shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md hover:border-[#cda872]/40 transition-all"
          >
            {/* Left Icon */}
            <div className="w-10 h-10 rounded-full bg-[#0a2f2c] text-[#cda872] flex items-center justify-center shrink-0">
              {IconComponent && <IconComponent size={18} />}
            </div>

            {/* Title */}
            <div className="flex-1">
              <h4 className="text-[13px] font-bold text-[#111111] leading-tight pr-2">
                {item.title}
              </h4>
            </div>

            {/* Download Icon */}
            <div className="text-[#cda872] shrink-0 group-hover:-translate-y-0.5 transition-transform">
              <Download size={18} strokeWidth={2} />
            </div>
          </a>
        );
      })}
    </div>
  );
}
