"use client";

import Image from "next/image";
import { site as lawseraData } from "@/data";
import Link from "next/link";
import { Calendar, Tag, ArrowRight, Lock, FileText, Download } from "lucide-react";
import type { PublicationItem } from "@/data";

interface Props {
  publication: PublicationItem;
  relatedPublications: PublicationItem[];
}

export default function PublicationDetailContent({ publication, relatedPublications }: Props) {
  if (!publication.details) {
    console.log("No details found for publication:", publication.slug);
    return null;
  }

  const { details } = publication;

  return (
    <div className="w-full bg-white font-sans ls-section">
      <div className="ls-container">
        
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-12 lg:gap-16 items-start">
          
          {/* Left Column (Main Content) */}
          <div className="space-y-10">
            
            {/* Header Area */}
            <div>
              <span className="ls-tagline mb-4 block">
                {publication.category}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-[42px] font-serif font-bold text-[#0a2f2c] leading-[1.2] mb-6">
                {publication.title}
              </h2>
              
              <div className="flex flex-wrap items-center gap-4 text-gray-500 text-sm font-medium mb-8">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#f16335]" />
                  <span>{publication.date}</span>
                </div>
                <span className="text-gray-300">|</span>
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-[#f16335]" />
                  <span>{details.subCategory}</span>
                </div>
              </div>

              {/* Main Image */}
              <div className="relative w-full h-[300px] sm:h-[450px] rounded-xl overflow-hidden mb-8">
                <Image 
                  src={publication.image}
                  alt={publication.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Subtitle */}
              {details.subtitle && (
                <p className="text-[#0a2f2c] font-medium leading-relaxed text-base mb-10">
                  {details.subtitle}
                </p>
              )}
              
              <div className="w-full h-px bg-gray-100 mb-10"></div>
            </div>

            {/* Dynamic Sections */}
            <div className="space-y-10">
              {details.sections.map((section: any, i: number) => (
                <section key={i}>
                  <h3 className="text-2xl font-serif font-bold text-[#0a2f2c] mb-4">
                    {section.heading}
                  </h3>
                  
                  {section.content && (
                    <p className="text-gray-600 leading-[1.8] text-[15px]">
                      {section.content}
                    </p>
                  )}

                  {section.listItems && section.listItems.length > 0 && (
                    <div className="mt-5 space-y-5 text-gray-600 text-[15px] leading-[1.8]">
                      {section.listItems.map((item: any, j: number) => (
                        <div key={j} className="flex items-start gap-2">
                          <span className="font-bold text-[#0a2f2c] shrink-0">{j + 1}.</span>
                          <div>
                            <strong className="text-[#0a2f2c] font-bold block mb-1">
                              {item.title}
                            </strong>
                            {item.description}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>

          </div>

          {/* Right Column (Sidebar) */}
          <aside className="space-y-8 sticky top-8">
            
            {/* Download Publication Widget */}
            <div className="bg-white border border-gray-100 shadow-[0_5px_30px_rgba(0,0,0,0.04)] rounded-xl p-8">
              <h3 className="text-xl font-serif font-bold text-[#0a2f2c] mb-6">{lawseraData.publications.labels?.downloadPublication}</h3>
              
              <div className="w-full h-px bg-gray-100 mb-6"></div>

              <div className="flex gap-4 items-start mb-6">
                <div className="relative">
                  <FileText className="w-10 h-10 text-gray-400" strokeWidth={1.5} />
                  <div className="absolute -bottom-1 -right-1 bg-[#f16335] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-sm">{lawseraData.publications.labels?.pdfBadge}</div>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0a2f2c] mb-1 line-clamp-2">
                    {publication.title}
                  </h4>
                  <p className="text-xs text-gray-500 font-medium">
                    PDF • {details.pdfSize}
                  </p>
                </div>
              </div>

              <a href="/dummy.pdf" download="publication.pdf" className="w-full bg-[#0a2f2c] hover:bg-[#0d3b38] text-white font-bold text-xs tracking-widest uppercase py-4 rounded transition-colors flex items-center justify-center gap-2 mb-4">
                <Download className="w-4 h-4" />{lawseraData.publications.labels?.downloadPDF}
              </a>

              <div className="flex items-start gap-2 text-gray-500">
                <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <p className="text-[11px] leading-snug">{lawseraData.publications.labels?.infoOnly}</p>
              </div>
            </div>

            {/* Related Publications Widget */}
            <div className="bg-white border border-gray-100 shadow-[0_5px_30px_rgba(0,0,0,0.04)] rounded-xl p-8">
              <h3 className="text-xl font-serif font-bold text-[#0a2f2c] mb-6">{lawseraData.publications.labels?.relatedPublications}</h3>
              
              <div className="h-[2px] bg-[#f16335] w-12 mb-6"></div>

              <div className="space-y-6">
                {relatedPublications.map((rp: any, i: number) => (
                  <div key={rp.id}>
                    <Link href={`/publications/${rp.slug}`} className="group block mb-4">
                      <h4 className="text-[15px] font-serif font-bold text-[#0a2f2c] leading-snug mb-2 group-hover:text-[#f16335] transition-colors">
                        {rp.title}
                      </h4>
                      <div className="flex flex-col gap-1 text-[11px] font-medium">
                        <span className="text-gray-500">{rp.date}</span>
                        <span className="text-gray-400 italic">{rp.details?.subCategory || "Corporate"}</span>
                      </div>
                    </Link>
                    {i < relatedPublications.length - 1 && (
                      <div className="w-full h-px bg-gray-100"></div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/publications"
                  className="w-full flex items-center justify-between border-2 border-gray-200 hover:border-[#0a2f2c] text-[#0a2f2c] text-xs font-bold uppercase tracking-widest px-6 py-3.5 rounded transition-colors group"
                >
                  <span className="flex-1 text-center">{lawseraData.publications.labels?.viewAllPublications}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

          </aside>

        </div>
      </div>
    </div>
  );
}
