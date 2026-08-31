"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { getIcon, site, SectionProps, AboutStatsData } from "@/data";

export default function AboutStats({
  data,
}: SectionProps<AboutStatsData> = {}) {
  const aboutStats = data || site.aboutStats;
  const items = aboutStats.items ?? [];

  return (
    <section className="relative w-full overflow-hidden select-none">
      {/* Split background: dark top / light bottom */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="h-[52%] bg-[#0c1010]" />
        <div className="h-[48%] bg-[#f7f4ef]" />
      </div>

      <div className="ls-container relative z-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 pt-8">
          {items.map((stat: any, index: number) => {
            const isCustomIcon =
              typeof stat.icon === "string" && stat.icon.startsWith("/");
            const Icon = !isCustomIcon ? getIcon(stat.icon) : null;

            return (
              <motion.div
                key={`${stat.label}-${index}`}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative bg-white rounded-2xl px-6 pt-12 pb-7 shadow-[0_12px_36px_rgba(0,0,0,0.08)] border border-black/[0.03] flex flex-col items-center text-center"
              >
                {/* Icon circle overlapping top edge */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-[64px] h-[64px] rounded-full bg-[#c9b89a] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(0,0,0,0.12)]">
                  {isCustomIcon ? (
                    <Image
                      src={stat.icon}
                      alt=""
                      width={30}
                      height={30}
                      className="w-[30px] h-[30px] object-contain"
                    />
                  ) : (
                    Icon && <Icon size={26} strokeWidth={1.5} />
                  )}
                </div>

                <p className="text-[34px] sm:text-[36px] font-bold text-[#111111] tracking-tight leading-none mt-1">
                  {stat.value}
                </p>

                <div className="mt-4 px-4 py-1.5 rounded-md bg-[#f3f1ed]">
                  <p className="font-serif text-[15px] sm:text-base text-[#1a1a1a] font-medium whitespace-nowrap">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
