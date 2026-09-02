"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Scale, Play, ArrowRight, X } from "lucide-react";
import { site, getIcon } from "@/data";

type AboutUsProps = {
  ctaHref?: string;
  ctaLabel?: string;
};

export default function AboutUs({ ctaHref, ctaLabel }: AboutUsProps) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const aboutUs = site.aboutUs;
  const href = ctaHref ?? aboutUs.cta.href;
  const label = ctaLabel ?? aboutUs.cta.label;
  const videoSrc =
    (aboutUs as { videoSrc?: string }).videoSrc || "/images/law-video.mp4";

  return (
    <section className="relative w-full bg-white text-ink ls-section overflow-hidden font-sans select-none">
      {/* Soft scale watermarks */}
      <div className="absolute left-[-4%] bottom-[-8%] opacity-[0.05] pointer-events-none hidden md:block">
        <Scale size={380} strokeWidth={0.4} className="text-[#cda872]" />
      </div>
      <div className="absolute right-[-6%] top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none">
        <Scale size={480} strokeWidth={0.4} className="text-[#cda872]" />
      </div>

      <div className="ls-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-16 xl:gap-20 items-center">
          {/* LEFT — image collage */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-start -mb-8 lg:mb-0"
          >
            <div className="relative w-full max-w-[520px] aspect-[4/5] sm:aspect-[5/6]">
              {/* Gold geometric frame */}
              <span
                aria-hidden
                className="absolute -left-2 sm:-left-3 top-8 bottom-20 w-px bg-[#cda872]/55 z-0"
              />
              <span
                aria-hidden
                className="absolute -left-2 sm:-left-3 top-8 w-8 sm:w-10 h-px bg-[#cda872]/55 z-0"
              />
              <span
                aria-hidden
                className="absolute right-10 -top-2 left-12 h-px bg-[#cda872]/40 z-0"
              />
              <span
                aria-hidden
                className="absolute right-10 -top-2 w-px h-8 sm:h-10 bg-[#cda872]/40 z-0"
              />

              {/* Main lawyers image */}
              <div className="absolute top-0 left-0 w-[82%] h-[70%] rounded-[20px] overflow-hidden shadow-[0_22px_50px_rgba(0,0,0,0.14)] z-[1]">
                <Image
                  src={aboutUs.mainImage}
                  alt={aboutUs.mainImageAlt}
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 80vw, 420px"
                />
              </div>

              {/* Stats badge */}
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.25 }}
                className="absolute top-[5%] right-0 z-30 flex items-center gap-2.5 sm:gap-3 bg-[#0a2f2c] pl-3 pr-4 sm:pl-3.5 sm:pr-5 py-2 sm:py-2.5 rounded-2xl shadow-[0_12px_32px_rgba(0,0,0,0.12)] border border-[#0a2f2c]"
              >
                <Scale
                  size={22}
                  strokeWidth={1.35}
                  className="text-[#cda872] shrink-0"
                />
                <div className="leading-none">
                  <p className="text-[20px] sm:text-[22px] font-serif font-bold text-white">
                    {aboutUs.badge.value}
                  </p>
                  <p className="text-[11px] sm:text-[12px] text-white/75 font-medium mt-1">
                    {aboutUs.badge.label}
                  </p>
                </div>
              </motion.div>

              {/* Secondary scales image — gold border */}
              <div className="absolute bottom-[14%] right-0 w-[56%] h-[46%] z-[2]">
                <div className="relative h-full w-full rounded-[18px] overflow-hidden border-[3px] border-[#cda872] shadow-[0_16px_40px_rgba(0,0,0,0.12)] bg-[#0a2f2c]">
                  <Image
                    src={aboutUs.secondaryImage}
                    alt={aboutUs.secondaryImageAlt}
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 55vw, 280px"
                  />
                </div>

                {/* Play button — centered on left edge of secondary image */}
                <motion.button
                  type="button"
                  onClick={() => setIsVideoOpen(true)}
                  aria-label="Play Video"
                  whileHover={{
                    scale: 1.06,
                    opacity: [1, 0.3, 1],
                    transition: { duration: 0.6, repeat: Infinity, ease: "easeInOut" }
                  }}
                  transition={{ duration: 0.2 }}
                  className="absolute z-40 left-0 top-[68%] -translate-x-1/2 -translate-y-1/2 w-[54px] h-[54px] sm:w-[60px] sm:h-[60px] rounded-full bg-white shadow-[0_10px_28px_rgba(0,0,0,0.18)] flex items-center justify-center cursor-pointer"
                >
                  <Play
                    size={16}
                    className="fill-[#1a1512] text-[#1a1512] ml-0.5"
                  />
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — content */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="space-y-5 lg:space-y-6"
          >
            {/* Tagline — gold + underline (screenshot style) */}
            <div className="inline-flex flex-col items-start gap-2.5">
              <span className="text-[13px] sm:text-[14px] font-bold tracking-[0.22em] uppercase text-[#cda872]">
                {aboutUs.tagline}
              </span>
              <span className="w-12 h-[2px] bg-[#cda872]" />
            </div>

            {/* Title */}
            <h2 className="font-serif font-bold text-[32px] sm:text-4xl lg:text-[46px] text-[#1a1a1a] leading-[1.2] tracking-tight max-w-xl">
              {aboutUs.titleLine1}
              <br />
              {aboutUs.titleLine2}{" "}
              <span className="text-[#cda872]">{aboutUs.titleHighlight}</span>
            </h2>

            {/* Description */}
            <p className="text-[15px] sm:text-base text-[#6b7280] leading-[1.75] max-w-lg font-normal">
              {aboutUs.description}
            </p>

            {/* 2×2 features with cross dividers */}
            <div className="pt-1 sm:pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2">
                {aboutUs.features.map((feature, index) => {
                  const Icon = getIcon(feature.icon);
                  const isLeft = index % 2 === 0;
                  const isTop = index < 2;

                  return (
                    <div
                      key={feature.title}
                      className={[
                        "flex items-start gap-3.5 py-5 sm:py-6",
                        isLeft ? "sm:pr-6 lg:pr-8" : "sm:pl-6 lg:pl-8",
                        isTop ? "sm:border-b sm:border-[#e8e8e8]" : "",
                        isLeft ? "sm:border-r sm:border-[#e8e8e8]" : "",
                      ].join(" ")}
                    >
                      <span className="text-[#cda872] shrink-0 mt-0.5">
                        <Icon size={26} strokeWidth={1.35} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-serif font-bold text-[17px] sm:text-[18px] text-[#1a1a1a] leading-snug mb-1.5">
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

            {/* LEARN MORE pill */}
            <div className="pt-2">
              <Link
                href={href}
                className="inline-flex items-center gap-4 pl-7 pr-1.5 py-1.5 bg-white border border-[#d1d5db] rounded-full hover:border-[#cda872] transition-all duration-300 group shadow-sm hover:shadow-md"
              >
                <span className="text-[12px] font-bold tracking-[0.18em] text-[#1a1a1a] uppercase group-hover:text-[#cda872] transition-colors">
                  {label}
                </span>
                <span className="w-10 h-10 rounded-full bg-[#cda872] text-white flex items-center justify-center group-hover:bg-[#b89661] transition-colors shrink-0">
                  <ArrowRight size={15} />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setIsVideoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors"
              >
                <X size={20} />
              </button>
              <video
                src={videoSrc}
                className="w-full h-full object-cover"
                autoPlay
                controls
                playsInline
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
