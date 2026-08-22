"use client";

import { Users, ShieldCheck, Award, History } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Client Focused",
    desc: "Your case. Your goals. Our priority.",
  },
  {
    icon: ShieldCheck,
    title: "Confidential & Secure",
    desc: "We ensure complete privacy and data protection.",
  },
  {
    icon: Award,
    title: "Experienced Team",
    desc: "Decades of combined legal expertise on your side.",
  },
  {
    icon: History,
    title: "Quick Response",
    desc: "We respond promptly and are always here to help.",
  },
];

export default function FeaturesList() {
  return (
    <div className="w-full bg-[#faf6f0] border border-[#e8ded0] rounded-3xl py-10 px-6 my-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-gray-200/60">
        {features.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div
              key={index}
              className={`flex flex-col items-center text-center ${
                index !== 0 ? "pt-6 sm:pt-0" : ""
              }`}
            >
              <div className="text-[#c59a63] mb-3">
                <IconComponent size={32} strokeWidth={1.5} />
              </div>
              <h4 className="text-sm font-serif font-bold text-[#111111]">
                {item.title}
              </h4>
              <p className="text-xs text-gray-500 font-light max-w-[200px] mt-1 leading-relaxed">
                {item.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
