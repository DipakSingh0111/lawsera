"use client";

import Image from "next/image";
import { site as lawseraData } from "@/data";
import { Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";
import type { CaseStudyItem } from "@/data";

export default function CaseStudyDetailContent({
  caseStudy,
}: {
  caseStudy: CaseStudyItem;
}) {
  const details = caseStudy.details || lawseraData.caseStudyDetail.shared;

  const { overview, approach, result } = details;

  return (
    <div className="w-full bg-[#fcfbfa] font-sans">
      <section className="ls-container ls-section">
        {/* Top Section: Title & Need Help */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-x-12 lg:gap-x-16 gap-y-8 mb-16">
          {/* Left: Title Intro (Row 1) */}
          <div className="lg:col-start-1 lg:col-end-2">
            <span className="ls-tagline mb-4 block">{lawseraData.caseStudies.labels?.caseStudy}</span>
            <div className="w-10 h-[2px] bg-[#c5a059] mb-6"></div>
            <h2 className="text-3xl md:text-4xl lg:text-[40px] font-serif font-bold text-[#0a2f2c] mb-0 leading-tight">
              {caseStudy.title}
            </h2>
          </div>

          {/* Left: Image (Row 2) */}
          <div className="lg:col-start-1 lg:col-end-2 lg:row-start-2">
            <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[450px] rounded-xl overflow-hidden shadow-lg">
              <Image
                src={caseStudy.image}
                alt={caseStudy.title}
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: Need Help Card (Row 2) */}
          <div className="lg:col-start-2 lg:col-end-3 lg:row-start-2">
            <div className="bg-[#0f1f2e] text-white rounded-xl p-8 sticky top-8">
              <h3 className="text-2xl font-serif font-bold mb-2">{lawseraData.ui.contactWidget.needHelp}</h3>
              <p className="text-gray-300 text-sm mb-10">{lawseraData.ui.contactWidget.needHelpDesc}</p>
              <div className="w-10 h-[2px] bg-[#c5a059] mb-8"></div>
              <div className="space-y-8">
                {/* Phone */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center shrink-0">
                    <Phone className="text-[#c5a059] w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm mb-1">{lawseraData.ui.contactWidget.callUs}</h5>
                    <a
                      href={`tel:${lawseraData.contact.phones[0].replace(/[^0-9+]/g, "")}`}
                      className="text-gray-300 text-sm hover:text-[#c5a059] transition-colors"
                    >
                      {lawseraData.contact.phones[0]}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center shrink-0">
                    <Mail className="text-[#c5a059] w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm mb-1">{lawseraData.ui.contactWidget.mailUs}</h5>
                    <a
                      href={`mailto:${lawseraData.contact.emails[0]}`}
                      className="text-gray-300 text-sm hover:text-[#c5a059] transition-colors"
                    >
                      {lawseraData.contact.emails[0]}
                    </a>
                  </div>
                </div>

                {/* Office */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center shrink-0">
                    <MapPin className="text-[#c5a059] w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm mb-1">{lawseraData.ui.contactWidget.officeAddress}</h5>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {lawseraData.contact.addressLines.join(", ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sections Wrapper */}
        <div className="w-full">
          {/* Overview Section */}
          <div className="relative py-12 border-b border-gray-200">
            {/* Faint Background Image */}
            <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-[0.15] z-0 pointer-events-none mix-blend-multiply [mask-image:linear-gradient(to_right,transparent,black_20%)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_20%)]">
              <Image
                src={
                  lawseraData.caseStudyDetail.decorativeImages?.overview ||
                  lawseraData.ui.watermarks.justice
                }
                alt=""
                fill
                className="object-cover object-right"
              />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-10">
              <div className="shrink-0">
                <div className="w-16 h-16 rounded-full bg-[#0a1f1c] flex items-center justify-center border-4 border-[#faf8f5] shadow-sm">
                  <div className="w-6 h-6 border-2 border-[#c5a059] rounded-sm relative">
                    <div className="absolute top-1 left-1 right-1 h-0.5 bg-[#c5a059]"></div>
                    <div className="absolute top-3 left-1 right-1 h-0.5 bg-[#c5a059]"></div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-[26px] font-serif font-bold text-[#0a2f2c] mb-4">
                  {overview.title}
                </h3>
                <div className="w-10 h-[2px] bg-[#c5a059] mb-6"></div>
                <p className="text-gray-500 w-2xl text-sm leading-[1.8] text-justify">
                  {overview.description}
                </p>
              </div>
            </div>
          </div>

          {/* Approach Section */}
          <div className="relative py-12 border-b border-gray-200">
            <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-10">
              <div className="shrink-0">
                <div className="w-16 h-16 rounded-full bg-[#0a1f1c] flex items-center justify-center border-4 border-[#faf8f5] shadow-sm">
                  <div className="w-7 h-7 flex items-center justify-center text-[#c5a059]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-[26px] font-serif font-bold text-[#0a2f2c] mb-4">
                  {approach.title}
                </h3>
                <div className="w-10 h-[2px] bg-[#c5a059] mb-6"></div>
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.8fr] gap-10">
                  <p className="text-gray-500 text-sm leading-[1.8]">
                    {approach.description}
                  </p>
                  <ul className="space-y-4">
                    {approach.items.map((item: any, idx: number) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-sm text-gray-500"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#c5a059] shrink-0" />
                        <span className="leading-tight pt-0.5">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Result Section */}
          <div className="relative py-12 border-b border-gray-200">
            {/* Faint Background Image */}
            <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20 z-0 pointer-events-none mix-blend-multiply [mask-image:linear-gradient(to_right,transparent,black_20%)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_20%)]">
              <Image
                src={
                  lawseraData.caseStudyDetail.decorativeImages?.result ||
                  lawseraData.ui.watermarks.gavel
                }
                alt=""
                fill
                className="object-cover object-right"
              />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-10">
              <div className="shrink-0">
                <div className="w-16 h-16 rounded-full bg-[#0a1f1c] flex items-center justify-center border-4 border-[#faf8f5] shadow-sm">
                  <div className="w-7 h-7 flex items-center justify-center text-[#c5a059]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                      <polyline points="14 2 14 8 20 8" />
                      <path d="m9 15 2 2 4-4" />
                    </svg>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-[26px] font-serif font-bold text-[#0a2f2c] mb-4">
                  {result.title}
                </h3>
                <div className="w-10 h-[2px] bg-[#c5a059] mb-6"></div>
                <div className="space-y-5">
                  {result.paragraphs.map((para: any, idx: number) => (
                    <p
                      key={idx}
                      className="text-gray-500 text-sm leading-[1.8] max-w-2xl text-justify"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
