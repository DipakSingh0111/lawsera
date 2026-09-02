"use client";

import Image from "next/image";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Fragment, useEffect, useRef } from "react";
import { getIcon, site, SectionProps, AboutStatsData } from "@/data";

const parseValue = (value: string) => {
  if (!value) return { prefix: "", num: 0, suffix: "" };
  const match = value.match(/^(\D*)(\d+)(\D*)$/);
  if (match) {
    return { prefix: match[1], num: parseInt(match[2], 10), suffix: match[3] };
  }
  return { prefix: "", num: 0, suffix: value };
};

function AnimatedCounter({
  value,
  prefix,
  suffix,
}: {
  value: number;
  prefix: string;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 40,
    stiffness: 80,
  });

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, value, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${Intl.NumberFormat("en-US").format(
          Math.floor(latest),
        )}`;
      }
    });
  }, [springValue, prefix]);

  return (
    <span className="inline-flex items-baseline justify-center gap-0.5">
      <span ref={ref}>
        {prefix}0
      </span>
      {suffix ? (
        <span className="text-[#cda872] font-serif font-bold">{suffix}</span>
      ) : null}
    </span>
  );
}

export default function AboutStats({
  data,
}: SectionProps<AboutStatsData> = {}) {
  const aboutStats = data || site.aboutStats;
  const items = aboutStats.items ?? [];

  return (
    <section className="relative w-full overflow-hidden bg-[#052821] text-white select-none">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute inset-0 opacity-[0.08] bg-[url('/images/bannerbg.svg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031a17] via-transparent to-[#031a17]" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#cda872]/50 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#cda872]/40 to-transparent" />
      </div>

      <div className="ls-container relative z-10 py-10 sm:py-12 lg:py-14">
        <div className="flex flex-col lg:flex-row lg:items-stretch">
          {items.map((stat: any, index: number) => {
            const isCustomIcon =
              typeof stat.icon === "string" && stat.icon.startsWith("/");
            const Icon = !isCustomIcon ? getIcon(stat.icon) : null;
            const parsed = parseValue(stat.value);

            return (
              <Fragment key={`${stat.label}-${index}`}>
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className={`group flex flex-1 flex-col items-center justify-center text-center px-5 sm:px-6 py-6 lg:py-2 ${
                    index < items.length - 1
                      ? "border-b border-[#cda872]/25 lg:border-b-0"
                      : ""
                  }`}
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#cda872]/45 bg-[#0a3530] text-[#cda872] shadow-[0_0_0_4px_rgba(205,168,114,0.08)] transition-transform duration-300 group-hover:scale-105">
                    {isCustomIcon ? (
                      <Image
                        src={stat.icon}
                        alt=""
                        width={26}
                        height={26}
                        className="h-[26px] w-[26px] object-contain brightness-0 invert sepia saturate-[8] hue-rotate-[5deg]"
                      />
                    ) : (
                      Icon && <Icon size={26} strokeWidth={1.35} />
                    )}
                  </div>

                  <p className="text-[42px] sm:text-[46px] lg:text-[52px] font-serif font-bold text-white tracking-tight leading-none">
                    {parsed.num > 0 ? (
                      <AnimatedCounter
                        value={parsed.num}
                        prefix={parsed.prefix}
                        suffix={parsed.suffix}
                      />
                    ) : (
                      stat.value
                    )}
                  </p>

                  <span className="mt-3 mb-3 block h-[2px] w-8 bg-[#cda872]/70" />

                  <p className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-white/75 font-medium leading-snug">
                    {stat.label}
                  </p>
                </motion.div>

                {index < items.length - 1 && (
                  <div
                    className="hidden lg:flex items-center shrink-0 px-1"
                    aria-hidden
                  >
                    <div className="w-px h-24 bg-gradient-to-b from-transparent via-[#cda872]/55 to-transparent" />
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
