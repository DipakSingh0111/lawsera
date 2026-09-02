"use client";

import { ServiceItem } from "@/data";
import ServiceDetailMain from "./ServiceDetailMain";
import ServiceDetailSidebar from "./ServiceDetailSidebar";

interface ServiceDetailContentProps {
  service: ServiceItem;
  currentSlug?: string;
  onSelectService?: (service: ServiceItem) => void;
}

export default function ServiceDetailContent({
  service,
  currentSlug,
  onSelectService,
}: ServiceDetailContentProps) {
  return (
    <div className="w-full bg-[#f7f5f2] ls-section font-sans">
      <div className="ls-container">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          <div className="w-full lg:w-[65%] xl:w-[70%]">
            <ServiceDetailMain service={service} />
          </div>

          <div className="w-full lg:w-[35%] xl:w-[30%]">
            <ServiceDetailSidebar
              currentSlug={currentSlug || service.slug}
              onSelectService={onSelectService}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
