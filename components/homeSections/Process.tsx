"use client";

import { motion } from "framer-motion";
import { getIcon, site, SectionProps, ProcessData } from "@/data";

const GOLD = "#c9a06a";
const BG = "#032e2d";

export default function Process(
  {
    data: data,
    className: className
  }: SectionProps<ProcessData> = {}
) {
  const process = data || site.process;
  return (
    <section
      className="relative w-full text-white py-5 lg:py-15 font-sans overflow-hidden select-none"
      style={{ backgroundColor: BG }}
    >
      {/* Faint scales watermark — left */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none opacity-[0.045] text-white"
        aria-hidden
      >
        <svg
          viewBox="0 0 200 240"
          className="w-[280px] lg:w-[420px] h-auto"
          fill="currentColor"
        >
          <path
            d="M100 20v180M100 40h-55M100 40h55"
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
          />
          <path d="M45 40 L20 110 L70 110 Z M155 40 L130 110 L180 110 Z" />
          <circle cx="45" cy="40" r="5" />
          <circle cx="155" cy="40" r="5" />
          <rect x="85" y="195" width="30" height="8" rx="1" />
          <path d="M70 210h60v6H70z" />
        </svg>
      </div>

      <div className="ls-container relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex flex-col items-center">
            <span className="ls-tagline">{process.tagline}</span>
            <span className="ls-tagline-divider !bg-gold after:!bg-gold" />
          </div>

          <h2 className="ls-title-on-dark mt-1">
            {process.title}{" "}
            <span className="ls-title-highlight">{process.titleHighlight}</span>
          </h2>
        </div>

        {/* Process zigzag */}
        <div className="relative mt-4 lg:mt-8">
          {/* Desktop dotted zigzag line through icon centers */}
          <div className="hidden lg:block absolute top-0 inset-x-[6%] h-[200px] pointer-events-none z-0">
            <svg
              className="w-full h-full overflow-visible"
              viewBox="0 0 1000 200"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M 80 150 L 320 40 L 620 150 L 900 40"
                stroke="#ffffff"
                strokeOpacity="0.5"
                strokeWidth="1.75"
                strokeDasharray="3 7"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14 sm:gap-10 lg:gap-6 relative z-10">
            {process.steps.map((step: any, index: number) => {
              const Icon = getIcon(step.icon);
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, delay: index * 0.12 }}
                  className={`flex flex-col items-center text-center ${
                    step.isHigh ? "lg:pt-0 lg:pb-16" : "lg:pt-24 lg:pb-0"
                  }`}
                >
                  {/* Icon + number badge */}
                  <div className="relative mb-6">
                    <div
                      className="absolute -top-1 -left-1 z-20 w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-semibold shadow-sm"
                      style={{ backgroundColor: GOLD }}
                    >
                      {step.number}
                    </div>

                    <div
                      className="w-[100px] h-[100px] sm:w-[110px] sm:h-[110px] rounded-full bg-white flex items-center justify-center shadow-[0_8px_30px_rgba(0,0,0,0.18)]"
                      style={{ border: `2px solid ${GOLD}` }}
                    >
                      <Icon
                        size={38}
                        strokeWidth={1.3}
                        style={{ color: GOLD }}
                      />
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-[22px] font-serif font-bold text-white mb-3">
                    {step.title}
                  </h3>

                  <p className="text-white/65 text-[13px] sm:text-base font-light leading-relaxed max-w-[230px]">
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
