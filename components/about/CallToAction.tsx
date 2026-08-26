"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site, SectionProps, ContactData, CallToActionData } from "@/data";

export default function CallToAction({
  data: data,
  className: className,
}: SectionProps<CallToActionData> = {}) {
  const contact = site.contact;
  const callToAction = site.callToAction;
  return (
    <section className="relative w-full bg-[#f7f4ef] py-12 lg:py-18 font-sans select-none overflow-hidden">
      <div
        className="absolute bottom-6 right-6 w-48 h-48 opacity-25 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#0a2f2c 1.5px, transparent 1.5px)",
          backgroundSize: "14px 14px",
        }}
      />

      <div className="ls-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#0a2f2c]" />
              <span className="ls-tagline text-ink">
                {callToAction.tagline}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[54px] font-serif font-bold text-[#111111] leading-[1.2]">
              {callToAction.title}{" "}
              <span className="text-[#cda872]">
                {callToAction.titleHighlight}
              </span>
            </h2>

            <p className="text-gray-600 text-[15px] sm:text-base font-light leading-relaxed max-w-md">
              {callToAction.description}
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Link
                href={callToAction.buttonHref}
                className="inline-flex items-center gap-4 pl-7 pr-2 py-2 bg-[#0a2f2c] text-white rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#0d3b38] transition-all shadow-md group"
              >
                <span>{callToAction.buttonLabel}</span>
                <span className="w-10 h-10 rounded-full bg-[#cda872] text-[#0a2f2c] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight size={16} strokeWidth={2.5} />
                </span>
              </Link>

              <div className="flex items-center gap-3">
                <a
                  href={contact.ctaPhoneHref}
                  className="w-12 h-12 rounded-full border border-[#cda872] flex items-center justify-center text-[#cda872] hover:bg-[#cda872] hover:text-white transition-colors"
                  aria-label="Call Us"
                >
                  <Phone size={20} />
                </a>
                <div>
                  <p className="text-xs font-medium text-gray-700">
                    {callToAction.phoneLabel}
                  </p>
                  <a
                    href={contact.ctaPhoneHref}
                    className="text-base font-bold text-[#111111] hover:text-[#cda872] transition-colors"
                  >
                    {contact.ctaPhone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              className="relative w-full h-[300px] sm:h-[380px] lg:h-[420px] rounded-2xl overflow-hidden shadow-xl"
              style={{ border: "4px solid rgba(205,168,114,0.55)" }}
            >
              <Image
                src={callToAction.image}
                alt={callToAction.imageAlt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
