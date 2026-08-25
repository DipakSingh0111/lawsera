"use client";

import Image from "next/image";
import lawseraData from "@/data/lawsera.json";
import Link from "next/link";
import { User, Calendar, Clock, ArrowRight } from "lucide-react";
import type { LegalUpdateItem } from "@/data";

interface Props {
  post: LegalUpdateItem;
  relatedPosts: LegalUpdateItem[];
}

export default function LegalUpdateDetailContent({ post, relatedPosts }: Props) {
  if (!post.legalDetails) return null;

  return (
    <div className="w-full bg-white font-sans py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-12 lg:gap-16">
          
          {/* Left Column: Main Content */}
          <div>
            {/* Category */}
            <span className="ls-tagline mb-4 block">
              {post.category}
            </span>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-[42px] font-serif font-bold text-[#0a2f2c] leading-tight mb-6">
              {post.title}
            </h1>

            {/* Description Subtitle */}
            <p className="text-gray-600 leading-[1.8] text-[15px] mb-6">
              {post.description}
            </p>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 text-gray-500 text-sm mb-8 font-medium">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#c5a059]" />
                <span>{post.date}</span>
              </div>
              <span className="text-gray-300">|</span>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#c5a059]" />
                <span>By {post.author || "Admin"}</span>
              </div>
              <span className="text-gray-300">|</span>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#c5a059]" />
                <span>{post.readTime}</span>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative w-full h-[300px] sm:h-[400px] rounded-xl overflow-hidden mb-8">
              <Image 
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Intro Paragraph */}
            <p className="text-gray-600 leading-[1.8] text-[15px] mb-10 text-justify">
              {post.legalDetails.introParagraph}
            </p>

            {/* Dynamic Sections */}
            <div className="space-y-10">
              {post.legalDetails.sections.map((section, idx) => (
                <div key={idx} className="space-y-4">
                  {/* Section Title */}
                  <h2 className="text-2xl font-serif font-bold text-[#0a2f2c]">
                    {section.title}
                  </h2>
                  
                  {/* Paragraphs */}
                  {section.paragraphs && (
                    <div className="space-y-4 text-gray-600 leading-[1.8] text-[15px] text-justify">
                      {section.paragraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                  )}

                  {/* Bulleted List */}
                  {section.listItems && (
                    <ul className="space-y-3 pt-2">
                      {section.listItems.map((item, iIdx) => (
                        <li key={iIdx} className="flex gap-3 text-gray-600 text-[15px] leading-[1.8]">
                          {/* Golden Bullet */}
                          <div className="w-1.5 h-1.5 rounded-full bg-[#c5a059] shrink-0 mt-2.5"></div>
                          <div>
                            <span className="font-bold text-[#111111]">{item.bold}</span>
                            <span>{item.text}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-10">
            {/* Related Posts Widget */}
            <div className="border border-gray-100 rounded-xl p-6 shadow-sm sticky top-8">
              <h3 className="font-serif font-bold text-xl text-[#0a2f2c] mb-6">{lawseraData.legalUpdates.labels?.relatedPosts}</h3>
              <div className="space-y-6 mb-6">
                {relatedPosts.slice(0, 3).map((rp) => (
                  <div key={rp.id} className="flex gap-4 group">
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
                      <Image 
                        src={rp.image} 
                        alt={rp.title} 
                        fill 
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-[#0a2f2c] text-[15px] leading-tight mb-2 group-hover:text-[#c5a059] transition-colors line-clamp-2">
                        <Link href={`/legal-updates/${rp.slug}`}>{rp.title}</Link>
                      </h4>
                      <p className="text-gray-500 text-xs">{rp.date}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center border-t border-gray-100 pt-5">
                <Link 
                  href="/legal-updates" 
                  className="inline-flex items-center gap-2 text-[#111111] text-xs font-bold uppercase tracking-wider hover:text-[#c5a059] transition-colors"
                >{lawseraData.legalUpdates.labels?.viewAllPosts}<ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
