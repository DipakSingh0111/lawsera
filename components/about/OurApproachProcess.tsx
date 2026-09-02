"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { getIcon, site, type SectionProps, type OurApproachData } from "@/data";

const GOLD = "#c5a059";

const defaultStepIcons = [
  "/icons/appro-listen.svg",
  "/icons/appro-strategize.svg",
  "/icons/appro-action.svg",
  "/icons/appro-results.svg",
];

export default function OurApproachProcess({
  data,
}: SectionProps<OurApproachData> = {}) {
  const ourApproach = data || site.ourApproach;

  return (
    <section className="relative w-full bg-[#faf8f5] ls-section font-sans select-none overflow-hidden">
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
            className="hidden lg:block absolute top-[56px] left-[11%] right-[11%] border-t border-dashed z-0"
            style={{ borderColor: `${GOLD}99` }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {ourApproach.steps.map((step, index) => {
              const iconSrc =
                typeof step.icon === "string" && step.icon.startsWith("/")
                  ? step.icon
                  : defaultStepIcons[index];
              const LucideIcon =
                typeof step.icon === "string" && !step.icon.startsWith("/")
                  ? getIcon(step.icon)
                  : null;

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
                      className="w-[112px] h-[112px] rounded-full bg-[#faf8f5] flex items-center justify-center"
                      style={{ border: `2px solid ${GOLD}` }}
                    >
                      {iconSrc ? (
                        <Image
                          src={iconSrc}
                          alt=""
                          width={52}
                          height={52}
                          className="w-[52px] h-[52px] object-contain"
                        />
                      ) : (
                        LucideIcon && (
                          <LucideIcon
                            size={52}
                            strokeWidth={1.75}
                            className="text-[#c5a059]"
                          />
                        )
                      )}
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
