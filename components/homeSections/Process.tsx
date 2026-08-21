"use client";

import { motion } from "framer-motion";
import { Scale, Briefcase, ShieldCheck, Landmark } from "lucide-react";

const GOLD = "#c9a06a";
const BG = "#032e2d";

const processSteps = [
  {
    number: "01",
    title: "Discovery Call",
    description:
      "The focus is on aligning the company's vision with actionable plans, ensuring sustainable growth",
    icon: Scale,
    isHigh: false,
  },
  {
    number: "02",
    title: "Case Research",
    description:
      "This process is dedicated to enhancing overall business efficiency and effectiveness.",
    icon: Landmark,
    isHigh: true,
  },
  {
    number: "03",
    title: "Budgeting",
    description:
      "This includes exploring new markets, product diversification, and leveraging innovation to drive business",
    icon: Briefcase,
    isHigh: false,
  },
  {
    number: "04",
    title: "Finished Case",
    description:
      "By enhancing operational efficiency, businesses can achieve better performance.",
    icon: ShieldCheck,
    isHigh: true,
  },
];

export default function Process() {
  return (
    <section
      className="relative w-full text-white py-20 lg:py-28 font-sans overflow-hidden select-none"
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
          <path d="M100 20v180M100 40h-55M100 40h55" stroke="currentColor" strokeWidth="3" fill="none" />
          <path d="M45 40 L20 110 L70 110 Z M155 40 L130 110 L180 110 Z" />
          <circle cx="45" cy="40" r="5" />
          <circle cx="155" cy="40" r="5" />
          <rect x="85" y="195" width="30" height="8" rx="1" />
          <path d="M70 210h60v6H70z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex flex-col items-center mb-5">
            <span
              className="font-serif text-lg sm:text-xl tracking-wide"
              style={{ color: GOLD }}
            >
              Working Process
            </span>
            {/* Gold underline with centered dot */}
            <span className="relative mt-1.5 w-[140px] h-px" style={{ backgroundColor: GOLD }}>
              <span
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: GOLD }}
              />
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-serif font-bold leading-[1.25] tracking-tight text-white">
            We Use The Most Effective Methods to{" "}
            <span style={{ color: GOLD }}>Build a Brand</span>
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
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, delay: index * 0.12 }}
                  className={`flex flex-col items-center text-center ${
                    step.isHigh
                      ? "lg:pt-0 lg:pb-16"
                      : "lg:pt-24 lg:pb-0"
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

                  <p className="text-white/65 text-[13px] sm:text-sm font-light leading-relaxed max-w-[230px]">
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
