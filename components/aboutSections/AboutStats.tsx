"use client";

import { motion } from "framer-motion";
import { getIcon, site, SectionProps, AboutStatsData } from "@/data";

export default function AboutStats(
  {
    data: data,
    className: className
  }: SectionProps<AboutStatsData> = {}
) {
  const aboutStats = data || site.aboutStats;
  return (
    <section className="relative w-full bg-[#0a2f2c] text-white py-14 lg:py-16 overflow-hidden select-none">
      <div className="ls-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {aboutStats.items.map((stat: any, index: number) => {
            const Icon = getIcon(stat.icon);
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`flex flex-col items-center text-center px-6 py-6 lg:py-2 ${
                  index < aboutStats.length - 1
                    ? "lg:border-r lg:border-white/15"
                    : ""
                }`}
              >
                <Icon
                  size={36}
                  strokeWidth={1.4}
                  className="text-[#cda872] mb-4"
                />
                <p className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-2 text-base text-white/80 font-light">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
