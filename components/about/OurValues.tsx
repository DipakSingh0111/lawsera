"use client";

import Image from "next/image";
import { getIcon, site, SectionProps, OurValuesData } from "@/data";

export default function OurValues(
  {
    data: data,
    className: className
  }: SectionProps<OurValuesData> = {}
) {
  const ourValues = data || site.ourValues;
  return (
    <section className="relative w-full bg-[#0a2f2c] text-white py-12 lg:py-18 font-sans select-none overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-[0.12] pointer-events-none">
        <Image
          src={ourValues.backgroundImage}
          alt=""
          fill
          className="object-cover mix-blend-luminosity"
        />
      </div>

      <div className="ls-container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-[#cda872]" />
            <span className="ls-tagline">
              {ourValues.tagline}
            </span>
            <span className="w-8 h-[1px] bg-[#cda872]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold text-white leading-[1.25]">
            {ourValues.title}{" "}
            <span className="text-[#cda872] italic font-normal">
              {ourValues.titleHighlight}
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/15">
          {ourValues.items.map((item: any) => {
            const Icon = getIcon(item.icon);
            return (
              <div
                key={item.title}
                className="flex flex-col items-center text-center px-6 py-8 lg:py-2"
              >
                <div className="text-[#cda872] mb-5">
                  <Icon size={42} strokeWidth={1.35} />
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-white/70 text-base font-light leading-relaxed max-w-[220px]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
