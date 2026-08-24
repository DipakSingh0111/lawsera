"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { IndustryItem } from "@/data";

export default function IndustryDetailContent({ industry }: { industry: IndustryItem }) {
  if (!industry.details) return null;

  const { about, services, partner } = industry.details;

  return (
    <div className="w-full bg-white font-sans">
      {/* 1. About the Practice Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr_0.8fr] gap-8 items-stretch">
          
          {/* Left: About Text */}
          <div className="flex flex-col justify-center pr-4">
            <span className="text-[#c5a059] font-bold text-xs tracking-[0.15em] uppercase mb-3 block">
              {about.tagline}
            </span>
            <h2 className="text-3xl md:text-[34px] font-serif font-bold text-[#0a2f2c] mb-5 leading-tight">
              {about.title}
            </h2>
            <div className="space-y-4">
              {about.paragraphs.map((para, index) => (
                <p key={index} className="text-gray-500 text-[14px] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* Middle: Image */}
          <div className="relative h-[250px] sm:h-[350px] lg:h-auto min-h-[300px] w-full">
            <Image
              src={about.image}
              alt={about.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Right: Highlights */}
          <div className="flex flex-col justify-center space-y-6 lg:pl-6 py-4">
            {about.highlights.map((highlight, index) => (
              <div key={index}>
                <h4 className="font-bold text-[12px] tracking-widest uppercase text-[#555] leading-snug">
                  {highlight}
                </h4>
                {index < about.highlights.length - 1 && (
                  <div className="w-8 h-[2px] bg-[#c5a059] mt-6"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <hr className="border-gray-100" />
      </div>

      {/* 2. Our Services Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* Left: Services Intro */}
          <div className="lg:sticky lg:top-8">
            <span className="text-[#c5a059] font-bold text-xs tracking-[0.15em] uppercase mb-3 block">
              {services.tagline}
            </span>
            <h2 className="text-3xl md:text-[34px] font-serif font-bold text-[#0a2f2c] mb-5 leading-tight">
              {services.title}
            </h2>
            <p className="text-gray-500 text-[14px] leading-relaxed mb-8">
              {services.description}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-[#0a1f1c] text-white px-7 py-3 rounded text-[13px] font-semibold hover:bg-[#c5a059] transition-colors"
            >
              Get in Touch <ArrowRight size={16} />
            </Link>
          </div>

          {/* Right: Services List */}
          <div className="flex flex-col space-y-6">
            {services.items.map((item, idx) => (
              <div key={idx} className="flex gap-5 border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                <div className="text-[26px] font-serif font-medium text-[#cda872] shrink-0 leading-none">
                  {item.number}
                </div>
                <div>
                  <h4 className="font-serif font-bold text-[17px] text-[#0a1f1c] mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-gray-500 text-[13px] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Why Partner With Us Section */}
      <section className="w-full bg-[#fcfbfa] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-10 lg:gap-16 items-center">
            
            {/* Left: Image */}
            <div className="relative h-[300px] md:h-[350px] w-full">
              <Image
                src={partner.image}
                alt={partner.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Right: Content & Grid */}
            <div>
              <span className="text-[#c5a059] font-bold text-xs tracking-[0.15em] uppercase mb-3 block">
                {partner.tagline}
              </span>
              <h2 className="text-3xl md:text-[34px] font-serif font-bold text-[#0a1f1c] mb-5 leading-tight">
                {partner.title}
              </h2>
              <p className="text-gray-500 text-[14px] leading-relaxed mb-10 max-w-xl">
                {partner.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {partner.features.map((feature, idx) => (
                  <div key={idx}>
                    <div className="text-[20px] font-serif font-medium text-[#c5a059] mb-1.5">
                      {feature.number}
                    </div>
                    <h5 className="font-bold text-[13px] text-[#0a1f1c] leading-snug">
                      {feature.title}
                    </h5>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
