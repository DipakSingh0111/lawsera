"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site, SectionProps, CallToActionData } from "@/data";
import { Reveal } from "@/components/ui/Reveal";

export default function CallToAction({
  data,
}: SectionProps<CallToActionData> = {}) {
  const contact = site.contact;
  const callToAction = data || site.callToAction;

  return (
    <section className="relative w-full bg-[#fcfbf9] ls-section overflow-hidden">
      <div className="absolute -bottom-6 -right-6 w-48 h-48 opacity-20 pointer-events-none grid grid-cols-6 gap-2">
        {Array.from({ length: 36 }).map((_: any, i: number) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#0d1f19]" />
        ))}
      </div>

      <div className="ls-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <Reveal direction="left" className="lg:col-span-5 flex flex-col items-start">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-[#0d1f19]" />
            <span className="ls-tagline text-ink">{callToAction.tagline}</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-serif text-[#111111] leading-[1.15] mb-6">
            {callToAction.title} <br />
            <span className="text-[#b89552]">{callToAction.titleHighlight}</span>
          </h2>

          <p className="text-gray-600 text-base sm:text-lg mb-8 leading-relaxed max-w-md">
            {callToAction.description}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href={callToAction.buttonHref}
              className="inline-flex items-center gap-3 bg-[#072d23] text-white px-7 py-3.5 rounded-full font-medium text-base tracking-wide shadow-md hover:bg-[#0d1f19] transition-all group"
            >
              <span>{callToAction.buttonLabel}</span>
              <span className="w-7 h-7 rounded-full bg-[#b89552] flex items-center justify-center text-[#072d23] group-hover:translate-x-0.5 transition-transform">
                <ArrowRight size={16} strokeWidth={2.5} />
              </span>
            </Link>

            <div className="flex items-center gap-3">
              <a
                href={contact.ctaPhoneHref}
                className="w-12 h-12 rounded-full border border-[#b89552] flex items-center justify-center text-[#b89552] hover:bg-[#b89552] hover:text-white transition-colors"
                aria-label="Call Us"
              >
                <Phone size={20} />
              </a>
              <div className="flex flex-col">
                <span className="text-xs text-gray-700 font-medium">
                  {callToAction.phoneLabel}
                </span>
                <a
                  href={contact.ctaPhoneHref}
                  className="text-base font-bold text-[#111111] hover:text-[#b89552] transition-colors"
                >
                  {contact.ctaPhone}
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal direction="right" className="lg:col-span-7">
          <div className="relative w-full h-[320px] sm:h-[420px] rounded-2xl p-1.5 border border-[#b89552]/80 shadow-lg overflow-hidden">
            <div className="relative w-full h-full rounded-[10px] overflow-hidden">
              <Image
                src={callToAction.image}
                alt={callToAction.imageAlt}
                fill
                priority
                className="object-cover object-center"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
