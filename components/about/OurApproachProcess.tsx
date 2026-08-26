"use client";

import type { SVGProps } from "react";
import { motion } from "framer-motion";
import { site, type SectionProps, type OurApproachData } from "@/data";

const GOLD = "#c5a059";
const GREEN = "#0a2f2c";

type IconProps = SVGProps<SVGSVGElement>;

/** Document + magnifying glass — matches screenshot step 01 */
function IconListen(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden {...props}>
      <rect
        x="10"
        y="8"
        width="20"
        height="28"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M15 16h10M15 21h10M15 26h6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="30" cy="30" r="7" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M35 35l5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Strategy board with X / O / arrow — matches screenshot step 02 */
function IconStrategize(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden {...props}>
      <rect
        x="9"
        y="9"
        width="30"
        height="30"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M18 18l5 5M23 18l-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="30" cy="20" r="3.2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M16 32c6-1 10-4 14-10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M27 20l3.5 2.5L34 18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/** Scales of justice — matches screenshot step 03 */
function IconAction(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden {...props}>
      <path
        d="M24 10v24"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M14 16h20"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M14 16l-6 12h12L14 16zM34 16l-6 12h12L34 16z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="16" r="1.8" fill="currentColor" />
      <circle cx="34" cy="16" r="1.8" fill="currentColor" />
      <rect
        x="19"
        y="34"
        width="10"
        height="3"
        rx="0.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M16 40h16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Trophy cup — matches screenshot step 04 */
function IconResults(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden {...props}>
      <path
        d="M16 12h16v10c0 5.5-3.6 10-8 10s-8-4.5-8-10V12z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M16 14H12c0 5 2.5 7.5 6 8.5M32 14h4c0 5-2.5 7.5-6 8.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M24 32v4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M18 40h12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M20 36h8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

const stepIcons = [IconListen, IconStrategize, IconAction, IconResults];

export default function OurApproachProcess({
  data,
}: SectionProps<OurApproachData> = {}) {
  const ourApproach = data || site.ourApproach;

  return (
    <section className="relative w-full bg-[#faf8f5] pt-14 lg:pt-14 pb-16 lg:pb-16 font-sans select-none overflow-hidden">
      {/* Corner dot grids */}
      <div
        className="absolute top-6 left-6 w-36 h-36 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(${GOLD} 1px, transparent 1px)`,
          backgroundSize: "12px 12px",
        }}
      />
      <div
        className="absolute bottom-6 right-6 w-36 h-36 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(${GOLD} 1px, transparent 1px)`,
          backgroundSize: "12px 12px",
        }}
      />

      <div className="ls-container relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
          <div className="inline-flex flex-col items-center">
            <span className="ls-tagline">{ourApproach.tagline}</span>
            <span className="ls-tagline-divider" />
          </div>

          <h2 className="ls-title">
            {ourApproach.title}{" "}
            <span className="ls-title-highlight">
              {ourApproach.titleHighlight}
            </span>
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Dashed connector through icon centers */}
          <div
            className="hidden lg:block absolute top-[52px] left-[11%] right-[11%] border-t border-dashed z-0"
            style={{ borderColor: `${GOLD}99` }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {ourApproach.steps.map((step, index) => {
              const Icon = stepIcons[index] ?? IconAction;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center"
                >
                  {/* Icon circle + tip */}
                  <div className="relative mb-5">
                    <div
                      className="w-[104px] h-[104px] rounded-full bg-[#faf8f5] flex items-center justify-center"
                      style={{ border: `1.75px solid ${GOLD}` }}
                    >
                      <Icon width={40} height={40} className="text-[#c5a059]" />
                    </div>
                    <span
                      className="absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[7px] border-l-transparent border-r-transparent"
                      style={{ borderTopColor: GOLD }}
                    />
                  </div>

                  <span
                    className="mt-3 text-[18px] font-serif font-bold leading-none"
                    style={{ color: GOLD }}
                  >
                    {step.number}
                  </span>
                  <h3 className="mt-2.5 text-[20px] font-serif font-bold text-[#1a1a1a] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] text-[#6b7280] font-normal leading-relaxed max-w-[220px]">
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
