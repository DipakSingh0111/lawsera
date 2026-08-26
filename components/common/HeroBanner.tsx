"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Scale, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { site, SectionProps, HeroData } from "@/data";
import { easeOut } from "@/lib/motion";

const slidesData = site.hero.slides;

export default function HeroBanner({
  data,
}: SectionProps<HeroData> = {}) {
  const hero = data || site.hero;
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = useCallback(() => {
    setCurrentSlide((prev) => (prev === slidesData.length - 1 ? 0 : prev + 1));
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slidesData.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    const timer = setInterval(handleNext, 6000);
    return () => clearInterval(timer);
  }, [currentSlide, handleNext]);

  const slide = slidesData[currentSlide];

  return (
    <section className="relative w-full min-h-[70vh] sm:min-h-[75vh] lg:min-h-[90vh] bg-[#080c0c] text-white overflow-hidden flex items-center justify-center py-10 sm:py-12 lg:py-0 select-none">
      <div className="absolute inset-0 z-0">
        <Image
          src={slide.bgImage}
          alt="Legal Background"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
      </div>

      <div className="relative z-10 ls-container py-6 sm:py-10 flex flex-col justify-between min-h-[60vh] sm:min-h-[65vh] lg:min-h-[75vh]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={`copy-${currentSlide}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0, transition: { duration: 0.5, ease: easeOut } }}
              exit={{ opacity: 0, x: -50, transition: { duration: 0.3 } }}
              className="lg:col-span-7 space-y-4 sm:space-y-6"
            >
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#cda872] shrink-0" />
              <span className="ls-tagline">{slide.tagline}</span>
            </div>

            <h1 className="text-[28px] sm:text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.2] tracking-tight">
              {slide.titleLine1}
              <span className="text-[#cda872] italic font-normal">
                {slide.titleGold1}
              </span>
              {slide.titleLine2}
              <br className="hidden sm:block" />
              {slide.titleLine3}
              <span className="text-[#cda872] italic font-normal">
                {slide.titleGold2}
              </span>
            </h1>

            <div className="relative w-full max-w-xs h-[1px] bg-gradient-to-r from-[#cda872] via-[#cda87266] to-transparent my-2 sm:my-4">
              <div className="absolute left-1/4 -top-[3px] w-1.5 h-1.5 bg-[#cda872] rotate-45" />
            </div>

            <div className="space-y-2 max-w-xl">
              <p className="text-gray-200 text-sm sm:text-base leading-relaxed font-sans font-light">
                {slide.description}
              </p>
              <p className="text-[#cda872] font-semibold text-sm sm:text-base font-sans">
                {slide.highlightText}
              </p>
            </div>

            <div className="pt-2 sm:pt-4 flex flex-row flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href={slide.ctaPrimary.href}
                className="group inline-flex items-center justify-center gap-3 px-5 sm:px-6 py-3 sm:py-3.5 bg-gradient-to-r from-[#d8a45f] to-[#be8a48] hover:from-[#c29352] hover:to-[#aa783a] text-[#050808] font-bold text-xs sm:text-sm tracking-wider uppercase rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Scale size={18} className="text-[#050808] shrink-0" />
                <span>{slide.ctaPrimary.label}</span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform shrink-0"
                />
              </Link>

              <Link
                href={slide.ctaSecondary.href}
                className="group inline-flex items-center justify-center gap-3 px-5 sm:px-6 py-3 sm:py-3.5 bg-transparent border border-[#cda872]/60 hover:border-[#cda872] text-white hover:text-[#cda872] font-semibold text-xs sm:text-sm tracking-wider uppercase rounded-lg transition-all duration-300"
              >
                <span>{slide.ctaSecondary.label}</span>
                <ArrowRight
                  size={16}
                  className="text-[#cda872] group-hover:translate-x-1 transition-transform shrink-0"
                />
              </Link>
            </div>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`side-${currentSlide}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0, transition: { duration: 0.5, ease: easeOut } }}
              exit={{ opacity: 0, x: -50, transition: { duration: 0.3 } }}
              className="hidden lg:flex lg:col-span-5 justify-end"
            >
            <div className="relative p-3 rounded-[32px] border-2 border-[#cda872]/80 bg-[#080c0c]/40 backdrop-blur-sm shadow-[0_0_30px_rgba(205,168,114,0.15)] max-w-md w-full">
              <div className="relative w-full h-[420px] rounded-[24px] overflow-hidden border border-[#cda872]/30">
                <Image
                  src={slide.sideImage}
                  alt="Legal Scales & Gavel"
                  fill
                  priority
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center items-center gap-3 pt-6 sm:pt-8">
          <button
            type="button"
            onClick={handlePrev}
            className="lg:hidden w-9 h-9 rounded-full border border-[#cda872]/40 bg-black/40 text-white flex items-center justify-center"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex items-center gap-2">
            {slidesData.map((_: any, index: number) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentSlide(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "w-8 bg-[#cda872]"
                    : "w-6 bg-gray-700 hover:bg-gray-500"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="lg:hidden w-9 h-9 rounded-full border border-[#cda872]/40 bg-black/40 text-white flex items-center justify-center"
            aria-label="Next Slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={handlePrev}
        className="hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-[#cda872]/40 bg-black/40 hover:bg-[#cda872] text-white hover:text-[#050808] items-center justify-center transition-all duration-300 backdrop-blur-md group"
        aria-label="Previous Slide"
      >
        <ChevronLeft
          size={22}
          className="group-hover:-translate-x-0.5 transition-transform"
        />
      </button>

      <button
        type="button"
        onClick={handleNext}
        className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-[#cda872]/40 bg-black/40 hover:bg-[#cda872] text-white hover:text-[#050808] items-center justify-center transition-all duration-300 backdrop-blur-md group"
        aria-label="Next Slide"
      >
        <ChevronRight
          size={22}
          className="group-hover:translate-x-0.5 transition-transform"
        />
      </button>
    </section>
  );
}
