"use client";

import { motion } from "framer-motion";
import { site, SectionProps, TermsData } from "@/data";

export default function TermsContent(
  {
    data: data,
    className: className
  }: SectionProps<TermsData> = {}
) {
  const terms = data || site.terms;
  return (
    <div className="w-full bg-[#fdfcfb] py-16 lg:py-24 font-sans text-[#111111]">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#0a2f2c] mb-6">
            {terms.titleLine1} <span className="text-[#cda872]">{terms.titleLine2}</span>
          </h2>
          
          {/* Diamond Divider */}
          <div className="flex items-center gap-2 w-20 mb-8">
            <div className="h-[1px] bg-[#cda872] flex-1"></div>
            <div className="w-1.5 h-1.5 bg-[#cda872] rotate-45"></div>
            <div className="h-[1px] bg-[#cda872] flex-1"></div>
          </div>

          <p className="text-gray-500 text-[13px] font-medium tracking-wide mb-6">
            Last Updated: {terms.lastUpdated}
          </p>

          <p className="text-[#333333] text-[15px] font-medium leading-relaxed max-w-3xl">
            {terms.intro}
          </p>
        </motion.div>

        {/* Content Sections */}
        <div className="space-y-10">
          {terms.sections.map((section: any, index: number) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="border-t border-gray-200 pt-8"
            >
              <h3 className="text-xl font-serif font-bold text-[#111111] mb-3">
                {section.title}
              </h3>
              <p className="text-gray-600 text-[14px] font-medium leading-relaxed">
                {section.content}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
