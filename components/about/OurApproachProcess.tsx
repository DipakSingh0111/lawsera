"use client";

import { motion } from "framer-motion";
import { FileSearch, Workflow, Scale, Trophy } from "lucide-react";
import { ourApproach } from "@/data";

const stepIcons = [FileSearch, Workflow, Scale, Trophy];

export default function OurApproachProcess() {
  return (
    <section className="relative w-full bg-[#fdfcfb] pt-10 lg:pt-16 pb-0 lg:pb-9 font-sans select-none overflow-hidden">
      {/* Background Dots/Texture (subtle) */}
      <div
        className="absolute top-8 left-8 w-40 h-40 opacity-30 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#cda872 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />
      <div
        className="absolute bottom-8 right-8 w-40 h-40 opacity-30 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#cda872 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-10 h-[1px] bg-[#cda872]" />
            <span className="text-xs font-bold tracking-[0.2em] text-[#cda872] uppercase">
              {ourApproach.tagline}
            </span>
            <span className="w-10 h-[1px] bg-[#cda872]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold text-[#111111] leading-[1.25]">
            {ourApproach.title}{" "}
            <span className="text-[#cda872] italic font-normal">
              {ourApproach.titleHighlight}
            </span>
          </h2>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-[52px] left-[12%] right-[12%] h-px border-t border-dashed border-[#cda872]/55 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-6 relative z-10">
            {ourApproach.steps.map((step, index) => {
              const Icon = stepIcons[index] ?? Scale;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative mb-6">
                    <div className="w-[104px] h-[104px] rounded-full bg-[#f7f4ef] border-2 border-[#cda872] flex items-center justify-center shadow-sm">
                      <div className="w-[84px] h-[84px] rounded-full bg-white flex items-center justify-center text-[#cda872]">
                        <Icon size={34} strokeWidth={1.4} />
                      </div>
                    </div>
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[7px] border-r-[7px] border-t-[8px] border-l-transparent border-r-transparent border-t-[#cda872]" />
                  </div>

                  <span className="mt-3 text-lg font-serif font-bold text-[#cda872]">
                    {step.number}
                  </span>
                  <h3 className="mt-2 text-xl font-serif font-bold text-[#111111] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-base text-gray-500 font-light leading-relaxed max-w-[230px]">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
