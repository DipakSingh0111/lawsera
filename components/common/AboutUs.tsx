"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Scale, Play, ArrowRight } from "lucide-react";
import { getIcon, site, SectionProps, AboutUsData } from "@/data";

type AboutUsProps = {
  ctaHref?: string;
  ctaLabel?: string;
};

export default function AboutUs({
  data: data,
  ctaHref,
  ctaLabel,
  className: className
}: SectionProps<AboutUsData> & AboutUsProps) {
  const aboutUs = data || site.aboutUs;
  const href = ctaHref ?? aboutUs.cta.href;
  const label = ctaLabel ?? aboutUs.cta.label;

  return (
    <section className="relative w-full bg-white text-ink py-14 lg:py-20 overflow-hidden font-sans select-none">
      {/* Soft scale watermarks */}
      <div className="absolute left-[-6%] top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none hidden lg:block">
        <Scale size={420} strokeWidth={0.4} className="text-gold" />
      </div>
      <div className="absolute right-[-5%] top-1/2 -translate-y-1/2 opacity-[0.05] pointer-events-none hidden lg:block">
        <Scale size={520} strokeWidth={0.4} className="text-gold" />
      </div>

      <div className="ls-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center">
          {/* LEFT — image collage (matches reference) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[500px] aspect-[4/5] sm:aspect-[5/6]">
              {/* Thin gold geometric frame behind */}
              <span
                aria-hidden
                className="absolute -left-3 top-6 bottom-16 w-px bg-gold/50 z-0 hidden sm:block"
              />
              <span
                aria-hidden
                className="absolute -left-3 top-6 w-10 h-px bg-gold/50 z-0 hidden sm:block"
              />
              <span
                aria-hidden
                className="absolute right-8 -top-3 left-10 h-px bg-gold/40 z-0 hidden sm:block"
              />
              <span
                aria-hidden
                className="absolute right-8 -top-3 w-px h-10 bg-gold/40 z-0 hidden sm:block"
              />

              {/* Main large image */}
              <div className="absolute top-0 left-0 w-full sm:w-[84%] h-[70%] sm:h-[72%] rounded-[18px] sm:rounded-[22px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.14)] z-[1]">
                <Image
                  src={aboutUs.mainImage}
                  alt={aboutUs.mainImageAlt}
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 80vw, 420px"
                />
              </div>

              {/* Stats badge — top right of main image */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.3 }}
                className="absolute top-[4%] right-2 sm:top-[7%] sm:right-0 z-30 flex items-center gap-2 sm:gap-3 bg-[#faf8f4] pl-2.5 pr-3 sm:pl-3.5 sm:pr-5 py-2 sm:py-2.5 rounded-full shadow-[0_12px_32px_rgba(0,0,0,0.12)] border border-[#e8dfd0] max-w-[70%] sm:max-w-none"
              >
                <Scale
                  size={20}
                  strokeWidth={1.35}
                  className="text-[#c5a059] shrink-0"
                />
                <div className="leading-none min-w-0">
                  <p className="text-lg sm:text-[22px] sm:text-2xl font-serif font-bold text-[#1a1512]">
                    {aboutUs.badge.value}
                  </p>
                  <p className="text-[10px] sm:text-[12px] text-[#5c6570] font-medium mt-1 truncate">
                    {aboutUs.badge.label}
                  </p>
                </div>
              </motion.div>

              {/* Secondary image — bottom right, gold border */}
              <div className="absolute bottom-16 sm:bottom-20 right-0 w-[55%] sm:w-[58%] h-[42%] sm:h-[48%] rounded-[16px] sm:rounded-[20px] overflow-hidden z-[2] border-[3px] border-[#c5a059] shadow-[0_16px_40px_rgba(0,0,0,0.12)]">
                <Image
                  src={aboutUs.secondaryImage}
                  alt={aboutUs.secondaryImageAlt}
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 55vw, 280px"
                />
              </div>

              {/* Play button — sits on bottom-left corner of secondary */}
              <motion.button
                type="button"
                aria-label="Play Video"
                whileHover={{ scale: 1.06 }}
                transition={{ duration: 0.2 }}
                className="absolute z-40 left-[30%] sm:left-[34%] bottom-[20%] sm:bottom-[22%] w-[48px] h-[48px] sm:w-[64px] sm:h-[64px] rounded-full bg-[#f3eee6] shadow-[0_10px_28px_rgba(0,0,0,0.16)] flex items-center justify-center cursor-pointer"
              >
                <span className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <Play
                    size={13}
                    className="fill-[#1a1512] text-[#1a1512] ml-0.5"
                  />
                </span>
              </motion.button>
            </div>
          </motion.div>

          {/* RIGHT — content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-5 lg:space-y-6"
          >
            {/* Tagline */}
            <div className="inline-flex flex-col items-start">
              <span className="ls-tagline">{aboutUs.tagline}</span>
              <span className="ls-tagline-divider !mx-0" />
            </div>

            {/* Title */}
            <h2 className="ls-title max-w-xl">
              {aboutUs.titleLine1}
              <br />
              {aboutUs.titleLine2}{" "}
              <span className="ls-title-highlight">
                {aboutUs.titleHighlight}
              </span>
            </h2>

            {/* Description */}
            <p className="ls-desc max-w-lg text-[#6b7280]">
              {aboutUs.description}
            </p>

            {/* 2×2 features with cross dividers */}
            <div className="pt-2 sm:pt-3">
              <div className="grid grid-cols-1 sm:grid-cols-2">
                {aboutUs.features.map((feature: any, index: number) => {
                  const Icon = getIcon(feature.icon);
                  const isLeft = index % 2 === 0;
                  const isTop = index < 2;

                  return (
                    <div
                      key={feature.title}
                      className={[
                        "flex items-start gap-3.5 py-5 sm:py-6",
                        isLeft ? "sm:pr-6 lg:pr-8" : "sm:pl-6 lg:pl-8",
                        isTop ? "sm:border-b sm:border-gray-200" : "",
                        isLeft ? "sm:border-r sm:border-gray-200" : "",
                      ].join(" ")}
                    >
                      <span className="text-gold shrink-0 mt-0.5">
                        <Icon size={26} strokeWidth={1.35} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-serif font-bold text-[17px] sm:text-[18px] text-ink leading-snug mb-1.5">
                          {feature.title}
                        </h3>
                        <p className="text-[13px] sm:text-sm text-[#6b7280] font-normal leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* LEARN MORE pill CTA */}
            <div className="pt-2">
              <Link
                href={href}
                className="inline-flex items-center gap-4 pl-7 pr-1.5 py-1.5 bg-white border border-gray-300 rounded-full hover:border-gold transition-all duration-300 group shadow-sm hover:shadow-md"
              >
                <span className="text-[12px] font-bold tracking-[0.18em] text-ink uppercase group-hover:text-gold transition-colors">
                  {label}
                </span>
                <span className="w-10 h-10 rounded-full bg-gold text-white flex items-center justify-center group-hover:bg-gold-hover transition-colors shrink-0">
                  <ArrowRight size={15} />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
