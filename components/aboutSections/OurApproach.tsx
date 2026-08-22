"use client";

import { motion } from "framer-motion";
import { Search, Lightbulb, Scale, Trophy } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Listen & Understand",
    description:
      "We begin by carefully listening to your situation and understanding your goals.",
    icon: Search,
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "Our team builds a clear, tailored legal strategy designed for the best outcome.",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "Take Action",
    description:
      "We move decisively with skilled advocacy, filings, and courtroom representation.",
    icon: Scale,
  },
  {
    number: "04",
    title: "Deliver Results",
    description:
      "We stay focused until we secure results that protect your rights and future.",
    icon: Trophy,
  },
];

export default function OurApproach() {
  return (
    <section className="relative w-full bg-[#f7f4ef] text-[#222222] py-10 lg:py-10 overflow-hidden font-sans select-none">
      {/* Subtle dotted pattern */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, #cda872 0.8px, transparent 0.8px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-10 h-[1px] bg-[#cda872]" />
            <span className="text-[15px] font-bold tracking-[0.2em] text-[#cda872] uppercase">
              Our Approach
            </span>
            <span className="w-10 h-[1px] bg-[#cda872]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold text-[#111111] leading-[1.25]">
            A Proven Process.{" "}
            <span className="text-[#cda872] italic font-normal">
              Powerful Results.
            </span>
          </h2>
        </div>

        <div className="relative">
          {/* Desktop connecting dotted line */}
          <div className="hidden lg:block absolute top-[52px] left-[12%] right-[12%] h-px border-t border-dashed border-[#cda872]/50 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative mb-5">
                    <div
                      className="w-[104px] h-[104px] rounded-full bg-white flex items-center justify-center shadow-md"
                      style={{ border: "2px solid #cda872" }}
                    >
                      <Icon
                        size={36}
                        strokeWidth={1.4}
                        className="text-[#cda872]"
                      />
                    </div>
                    {/* Number badge under icon */}
                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
                      <span className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-[#cda872]" />
                      <span className="mt-0.5 text-xs font-bold tracking-wider text-[#cda872]">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-4 text-xl font-serif font-bold text-[#111111] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-500 font-light leading-relaxed max-w-[220px]">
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
