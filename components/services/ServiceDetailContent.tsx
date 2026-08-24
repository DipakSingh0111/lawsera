"use client";

import { ServiceItem } from "@/data";
import ServiceDetailMain from "./ServiceDetailMain";
import ServiceDetailSidebar from "./ServiceDetailSidebar";

interface ServiceDetailContentProps {
  service: ServiceItem;
}

export default function ServiceDetailContent({ service }: ServiceDetailContentProps) {
  return (
    <div className="w-full bg-white py-16 lg:py-24 font-sans">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Left Main Content */}
          <div className="w-full lg:w-[65%] xl:w-[70%]">
            <ServiceDetailMain service={service} />
          </div>

          {/* Right Sidebar */}
          <div className="w-full lg:w-[35%] xl:w-[30%]">
            <ServiceDetailSidebar />
          </div>

        </div>
      </div>
    </div>
  );
}
