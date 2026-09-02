"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/data";

type IndustryDetailContentProps = {
  industry: {
    title: string;
    slug?: string;
    details?: typeof site.industryDetail.shared;
  };
};

export default function IndustryDetailContent({
  industry,
}: IndustryDetailContentProps) {
  const details = industry.details || site.industryDetail.shared;
  const { about, services, partner } = details;
  const aboutTitle =
    (about as { title?: string }).title ??
    `About Our ${industry.title} Practice`;

  return (
    <div className="w-full bg-white font-sans select-none">
      {/* 1. About the Practice */}
      <section className="ls-container py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center pr-0 lg:pr-6">
            <span className="ls-tagline mb-4 block">{about.tagline}</span>
            <h2 className="text-[28px] sm:text-[32px] lg:text-[34px] font-serif font-bold text-[#0a2f2c] mb-6 leading-[1.2]">
              {aboutTitle}
            </h2>
            <div className="space-y-4">
              {about.paragraphs.map((para: string, index: number) => (
                <p
                  key={index}
                  className="text-[#555555] text-[14px] sm:text-[15px] leading-[1.75] font-normal"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 relative min-h-[260px] sm:min-h-[320px] lg:min-h-[360px] w-full">
            <Image
              src={about.image}
              alt={aboutTitle}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>

          <div className="lg:col-span-3 flex flex-col justify-center gap-8 lg:pl-4 py-2">
            {about.highlights.map((highlight: string, index: number) => (
              <div key={index}>
                <div className="w-10 h-[2px] bg-[#c5a059] mb-4" />
                <h4 className="font-bold text-[11px] sm:text-[12px] tracking-[0.12em] uppercase text-[#c5a059] leading-snug max-w-[220px]">
                  {highlight}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="ls-container">
        <hr className="border-gray-100" />
      </div>

      {/* 2. Our Services */}
      <section className="ls-container py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-start">
          <div>
            <span className="ls-tagline mb-4 block">{services.tagline}</span>
            <h2 className="text-[28px] sm:text-[32px] lg:text-[34px] font-serif font-bold text-[#0a2f2c] mb-5 leading-[1.2]">
              {services.title}
            </h2>
            <div className="space-y-4 mb-6 max-w-md">
              {(services as { paragraphs?: string[] }).paragraphs?.length ? (
                (services as { paragraphs: string[] }).paragraphs.map(
                  (para: string, index: number) => (
                    <p
                      key={index}
                      className="text-[#555555] text-[14px] sm:text-[15px] leading-[1.75]"
                    >
                      {para}
                    </p>
                  ),
                )
              ) : (
                <p className="text-[#555555] text-[14px] sm:text-[15px] leading-[1.75]">
                  {services.description}
                </p>
              )}
            </div>

            {(services as { supportPoints?: string[] }).supportPoints?.length ? (
              <ul className="space-y-3 mb-8 max-w-md">
                {(services as { supportPoints: string[] }).supportPoints.map(
                  (point: string, index: number) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-[#555555] text-[14px] leading-relaxed"
                    >
                      <span className="mt-2 w-6 h-px bg-[#c5a059] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ),
                )}
              </ul>
            ) : null}

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-[#0a1f1c] hover:bg-[#0a2f2c] text-white px-7 py-3.5 rounded-sm text-[13px] font-semibold tracking-wide transition-colors duration-300 group"
            >
              {site.ui.buttons.getInTouch}
              <ArrowRight
                size={16}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </Link>

            {(services as { ctaNote?: string }).ctaNote ? (
              <p className="mt-5 text-[#555555] text-[13px] sm:text-[14px] leading-relaxed max-w-md">
                {(services as { ctaNote: string }).ctaNote}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col">
            {services.items.map(
              (
                item: {
                  number: string;
                  title: string;
                  description: string;
                },
                idx: number,
              ) => (
                <div
                  key={idx}
                  className="flex gap-5 sm:gap-6 border-b border-gray-100 py-6 first:pt-0 last:border-0 last:pb-0"
                >
                  <div className="text-[26px] sm:text-[28px] font-serif font-medium text-[#c5a059] shrink-0 leading-none min-w-[36px]">
                    {item.number}
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-[17px] sm:text-[18px] text-[#0a1f1c] mb-2 leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-[#555555] text-[13px] sm:text-[14px] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 3. Why Partner With Us */}
      <section className="w-full bg-[#faf8f5] py-12 lg:py-16">
        <div className="ls-container">
          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-14 xl:gap-16 items-center">
            <div className="relative h-[280px] sm:h-[320px] lg:h-[360px] w-full">
              <Image
                src={partner.image}
                alt={partner.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>

            <div>
              <span className="ls-tagline mb-4 block">{partner.tagline}</span>
              <h2 className="text-[28px] sm:text-[32px] lg:text-[34px] font-serif font-bold text-[#0a1f1c] mb-5 leading-[1.2]">
                {partner.title}
              </h2>
              <p className="text-[#555555] text-[14px] sm:text-[15px] leading-[1.75] mb-10 max-w-xl">
                {partner.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 border-t border-gray-200/80 pt-8">
                {partner.features.map(
                  (
                    feature: { number: string; title: string },
                    idx: number,
                  ) => (
                    <div
                      key={idx}
                      className={`px-3 sm:px-4 ${
                        idx > 0 ? "sm:border-l sm:border-gray-200/90" : ""
                      } ${idx >= 2 ? "mt-6 sm:mt-0" : ""}`}
                    >
                      <div className="text-[22px] sm:text-[24px] font-serif font-medium text-[#c5a059] mb-2 leading-none">
                        {feature.number}
                      </div>
                      <h5 className="font-bold text-[13px] sm:text-[14px] text-[#0a1f1c] leading-snug">
                        {feature.title}
                      </h5>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
