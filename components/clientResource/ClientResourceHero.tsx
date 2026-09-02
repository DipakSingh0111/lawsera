"use client";

import Image from "next/image";
import { getIcon, site, SectionProps, ClientResourceData } from "@/data";

export default function ClientResourceHero({
  data,
}: SectionProps<ClientResourceData> = {}) {
  const clientResource = data || site.clientResource;
  const ScaleIcon = getIcon("scale");
  const paragraphs =
    (clientResource as { paragraphs?: string[] }).paragraphs ?? [
      clientResource.description,
    ];

  return (
    <div className="w-full bg-[#fdfcfb] pt-14 pb-8 lg:pt-16 lg:pb-10">
      <div className="ls-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-stretch">
          {/* Left Content */}
          <div className="flex flex-col justify-center text-left lg:pr-4">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-10 h-[1px] bg-[#cda872]" />
              <div className="flex items-center gap-2 ls-tagline">
                {ScaleIcon && <ScaleIcon size={16} />}
                {clientResource.tagline}
              </div>
              <div className="w-10 h-[1px] bg-[#cda872]" />
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-[52px] font-serif font-bold text-[#0a2f2c] leading-[1.15] mb-5">
              {clientResource.titleLine1}
              <br />
              {clientResource.titleLine2}
            </h2>

            <div className="flex items-center gap-2 w-16 mb-6">
              <div className="h-[1px] bg-[#cda872] flex-1" />
              <div className="w-1.5 h-1.5 bg-[#cda872] rotate-45" />
              <div className="h-[1px] bg-[#cda872] flex-1" />
            </div>

            <div className="space-y-4 max-w-lg">
              {paragraphs.map((paragraph: string) => (
                <p
                  key={paragraph}
                  className="text-[#4a5560] font-medium text-[15px] leading-[1.75] text-justify"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Right Image — top-aligned with text */}
          <div className="relative w-full min-h-[260px] sm:min-h-[320px] lg:min-h-full rounded-2xl overflow-hidden border-[3px] border-[#cda872] shadow-sm isolate self-stretch">
            <Image
              src={clientResource.image}
              alt="Client Resources"
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
