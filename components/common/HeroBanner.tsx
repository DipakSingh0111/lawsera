"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Scale, ArrowRight } from "lucide-react";
import { site, SectionProps, HeroData } from "@/data";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slidesData = site.hero.slides;

export default function HeroBanner({ data }: SectionProps<HeroData> = {}) {
  const hero = data || site.hero;
  return (
    <section className="relative w-full h-[80vh] min-h-[600px] lg:h-[90vh] bg-[#080c0c] text-white overflow-hidden select-none">
      <Swiper
        modules={[Navigation, Autoplay]}
        speed={500}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation={{
          prevEl: "#hero-prev",
          nextEl: "#hero-next",
        }}
        loop={true}
        className="w-full h-full"
      >
        {slidesData.map((slide: any, index: number) => (
          <SwiperSlide
            key={index}
            className="w-full h-full relative flex items-center justify-center"
          >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src={slide.bgImage}
                alt="Legal Background"
                fill
                priority={index === 0}
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
            </div>

            {/* Content Container */}
            <div className="relative z-10 ls-container pt-16 pb-28 sm:pt-20 sm:pb-32 lg:pt-0 lg:pb-20 w-full h-full flex flex-col justify-center">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Content */}
                <div className="lg:col-span-7 space-y-4 sm:space-y-6">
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

                  <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
                    <Link
                      href={slide.ctaPrimary.href}
                      className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 px-5 sm:px-6 py-3 sm:py-3.5 bg-gradient-to-r from-[#d8a45f] to-[#be8a48] hover:from-[#c29352] hover:to-[#aa783a] text-[#050808] font-bold text-xs sm:text-sm tracking-wider uppercase rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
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
                      className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 px-5 sm:px-6 py-3 sm:py-3.5 bg-transparent border border-[#cda872]/60 hover:border-[#cda872] text-white hover:text-[#cda872] font-semibold text-xs sm:text-sm tracking-wider uppercase rounded-lg transition-all duration-300"
                    >
                      <span>{slide.ctaSecondary.label}</span>
                      <ArrowRight
                        size={16}
                        className="text-[#cda872] group-hover:translate-x-1 transition-transform shrink-0"
                      />
                    </Link>
                  </div>
                </div>

                {/* Right Image */}
                <div className="hidden lg:flex lg:col-span-5 justify-end">
                  <div className="relative p-3 rounded-[32px] border-2 border-[#cda872]/80 bg-[#080c0c]/40 backdrop-blur-sm shadow-[0_0_30px_rgba(205,168,114,0.15)] max-w-md w-full">
                    <div className="relative w-full h-[420px] rounded-[24px] overflow-hidden border border-[#cda872]/30">
                      <Image
                        src={slide.sideImage}
                        alt="Legal Scales & Gavel"
                        fill
                        priority={index === 0}
                        className="object-cover object-center"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation & Pagination Overlays */}
      <div className="absolute bottom-6 sm:bottom-10 left-0 right-0 z-20 pointer-events-none">
        <div className="ls-container flex justify-center items-center gap-4">
          <button
            id="hero-prev"
            type="button"
            className="lg:hidden w-9 h-9 rounded-full border border-[#cda872]/40 bg-black/40 text-white flex items-center justify-center pointer-events-auto"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            id="hero-next"
            type="button"
            className="lg:hidden w-9 h-9 rounded-full border border-[#cda872]/40 bg-black/40 text-white flex items-center justify-center pointer-events-auto"
            aria-label="Next Slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <button
        id="hero-prev"
        type="button"
        className="hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-[#cda872]/40 bg-black/40 hover:bg-[#cda872] text-white hover:text-[#050808] items-center justify-center transition-all duration-300 backdrop-blur-md group"
        aria-label="Previous Slide"
      >
        <ChevronLeft
          size={22}
          className="group-hover:-translate-x-0.5 transition-transform"
        />
      </button>

      <button
        id="hero-next"
        type="button"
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
