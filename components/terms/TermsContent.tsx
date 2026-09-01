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
    <div className="w-full bg-[#fdfcfb] ls-section font-sans text-[#111111]">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-5xl font-serif font-bold text-[#0a2f2c] mb-6"
          >
            {terms.titleLine1} <span className="text-[#cda872]">{terms.titleLine2}</span>
          </motion.h2>
          
          {/* Diamond Divider */}
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 80 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="flex items-center gap-2 mb-8 overflow-hidden"
            style={{ width: 80 }}
          >
            <div className="h-[1px] bg-[#cda872] flex-1"></div>
            <div className="w-1.5 h-1.5 bg-[#cda872] rotate-45"></div>
            <div className="h-[1px] bg-[#cda872] flex-1"></div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-gray-500 text-[13px] font-medium tracking-wide mb-6"
          >
            Last Updated: {terms.lastUpdated}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-[#333333] text-[15px] font-medium leading-relaxed max-w-3xl"
          >
            {terms.intro}
          </motion.p>
        </div>

        {/* Content Sections */}
        <div className="space-y-10">
          {terms.sections.map((section: any, index: number) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border-t border-gray-200 pt-8"
            >
              <motion.h3
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06 + 0.1,
                  ease: "easeOut",
                }}
                className="text-xl font-serif font-bold text-[#111111] mb-3"
              >
                {section.title}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.06 + 0.18 }}
                className="text-gray-600 text-[14px] font-medium leading-relaxed"
              >
                {section.content}
              </motion.p>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
