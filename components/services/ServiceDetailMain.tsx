"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { ServiceItem } from "@/data";

interface ServiceDetailMainProps {
  service: ServiceItem;
}

export default function ServiceDetailMain({ service }: ServiceDetailMainProps) {
  if (!service) return null;
  const details /* fixme */ = service.details /* fixme */;
  if (!details /* fixme */) return null;

  return (
    <div className="w-full">
      {/* Main Image */}
      <div className="relative w-full aspect-[16/10] md:aspect-[16/9] mb-10 overflow-hidden rounded-xl">
        <Image
          src={details /* fixme */.mainImage}
          alt={service.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Main Content */}
      <h2 className="text-3xl md:text-4xl lg:text-[42px] font-serif font-bold text-[#0a2f2c] mb-6">
        {service.title}
      </h2>

      <div className="space-y-6 mb-12">
        {details /* fixme */.paragraphs.map((para: any, idx: number) => (
          <p
            key={idx}
            className="text-gray-500 text-[15px] md:text-[16px] leading-relaxed"
          >
            {para}
          </p>
        ))}
      </div>

      {/* Secondary Section */}
      <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#0a2f2c] mb-6">
        {details /* fixme */.secondarySection.title}
      </h3>

      <p className="text-gray-500 text-[15px] md:text-[16px] leading-relaxed mb-8">
        {details /* fixme */.secondarySection.description}
      </p>

      {/* Checkmarks Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 mb-8">
        {details /* fixme */.secondarySection.listItems.map((item: any, idx: number) => (
          <div key={idx} className="flex items-center gap-3">
            <Check size={18} className="text-[#cda872] shrink-0" strokeWidth={3} />
            <span className="text-gray-600 font-medium text-[15px]">
              {item}
            </span>
          </div>
        ))}
      </div>

      <p className="text-gray-500 text-[15px] md:text-[16px] leading-relaxed">
        {details /* fixme */.secondarySection.conclusion}
      </p>
    </div>
  );
}
