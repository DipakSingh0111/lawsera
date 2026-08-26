"use client";

import { Users, ShieldCheck, Award, History, type LucideIcon } from "lucide-react";
import { site } from "@/data";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const iconMap: Record<string, LucideIcon> = {
  Users,
  ShieldCheck,
  Award,
  History,
};

export default function FeaturesList() {
  const features = site.contact.features;

  return (
    <div className="w-full">
      <Stagger
        fast
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      >
        {features.map((item, index) => {
          const IconComponent = iconMap[item.icon] || Users;
          return (
            <StaggerItem
              key={item.title}
              className={[
                "flex flex-col items-center text-center px-6 py-2",
                index < features.length - 1
                  ? "lg:border-r lg:border-gray-200"
                  : "",
              ].join(" ")}
            >
              <div className="text-[#cda872] mb-4">
                <IconComponent size={34} strokeWidth={1.25} />
              </div>
              <h4 className="text-[15px] font-sans font-bold text-[#c59a63] leading-none mb-2">
                {item.title}
              </h4>
              <p className="text-[13px] text-gray-500 font-light max-w-[200px] leading-relaxed">
                {item.description}
              </p>
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  );
}
