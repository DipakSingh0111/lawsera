"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import {
  Scale,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { FaQuoteLeft } from "react-icons/fa";
import { useEffect, useRef } from "react";
import { getIcon, site, SectionProps, TestimonialsData } from "@/data";
import { Reveal } from "@/components/ui/Reveal";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

interface TestimonialsProps {
  hideFunFacts?: boolean;
}

const parseCount = (value: string) => {
  if (!value) return { prefix: "", num: 0, suffix: "" };
  const match = value.match(/^(\D*)(\d+)(\D*)$/);
  if (match) {
    return { prefix: match[1], num: parseInt(match[2], 10), suffix: match[3] };
  }
  return { prefix: "", num: 0, suffix: value };
};

function StatCounter({ value }: { value: string }) {
  const { prefix, num, suffix } = parseCount(value);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 40, stiffness: 80 });

  useEffect(() => {
    if (inView && num > 0) motionValue.set(num);
  }, [inView, num, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${Intl.NumberFormat("en-US").format(
          Math.floor(latest),
        )}`;
      }
    });
  }, [springValue, prefix]);

  if (num <= 0) return <>{value}</>;

  return (
    <span className="inline-flex items-baseline justify-center">
      <span ref={ref}>
        {prefix}0
      </span>
      {suffix ? <span className="text-[#cda872]">{suffix}</span> : null}
    </span>
  );
}

export default function Testimonials({
  data: data,
  hideFunFacts = false,
  className: className
}: SectionProps<TestimonialsData> & TestimonialsProps) {
  const testimonials = data || site.testimonials;
  return (
    <section className="relative w-full bg-[#f7f4ef] font-sans select-none overflow-hidden">
      {!hideFunFacts && (
        <>
          <div className="relative bg-[#0c1010] text-white pt-14 lg:pt-20 pb-36">
            {/* Dark Scales Background Overlay */}
            <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
              <Image
                src={testimonials.decorativeImage || site.ui.watermarks.justice}
                alt="Scales Overlay"
                fill
                className="object-cover mix-blend-luminosity"
              />
            </div>

            <div className="ls-container relative z-10">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-16">
                {/* Header Left Title */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="ls-tagline">
                      {testimonials.funFactsTagline}
                    </span>
                    <span className="w-6 h-[1px] bg-[#cda872]"></span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-6xl font-serif font-bold text-white leading-tight">
                    {testimonials.funFactsTitle}{" "}
                    <span className="text-[#cda872] italic font-normal">
                      {testimonials.funFactsTitleHighlight}
                    </span>
                  </h2>
                </motion.div>

                {/* Header Right Button */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <Link
                    href={testimonials.funFactsCta.href}
                    className="inline-flex items-center gap-3 pl-6 pr-2 py-2 border border-[#cda872]/60 rounded-full hover:border-[#cda872] transition-all duration-300 group"
                  >
                    <span className="whitespace-nowrap text-xs font-bold tracking-widest text-white uppercase group-hover:text-[#cda872] transition-colors">
                      {testimonials.funFactsCta.label}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#cda872] text-[#0c1010] flex items-center justify-center group-hover:bg-[#be9862] transition-colors">
                      <ArrowRight size={14} />
                    </span>
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>

          {/* ================= OVERLAPPING STATS CARDS ================= */}
          <div className="ls-container relative z-20 -mt-24">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {testimonials.stats.map((stat: any, index: number) => {
                const isCustomIcon =
                  typeof stat.icon === "string" && stat.icon.startsWith("/");
                const IconComp = !isCustomIcon ? getIcon(stat.icon) : null;
                return (
                  <motion.div
                    key={stat.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative bg-white rounded-xl px-6 pb-8 pt-12 border border-[#e8e2d8] flex flex-col items-center text-center group hover:border-[#cda872]/50 hover:shadow-[0_16px_36px_rgba(5,40,33,0.08)] transition-all duration-300"
                  >
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-[#052821] text-[#cda872] flex items-center justify-center border border-[#cda872]/40 shadow-[0_8px_20px_rgba(5,40,33,0.25)] group-hover:scale-105 transition-transform duration-300">
                      {isCustomIcon ? (
                        <Image
                          src={stat.icon}
                          alt=""
                          width={26}
                          height={26}
                          className="w-[26px] h-[26px] object-contain brightness-0 invert sepia saturate-[8] hue-rotate-[5deg]"
                        />
                      ) : (
                        IconComp && <IconComp size={24} strokeWidth={1.4} />
                      )}
                    </div>

                    <h3 className="text-[40px] sm:text-[42px] font-serif font-bold text-[#0a2f2c] mb-3 mt-1 leading-none tracking-tight">
                      <StatCounter value={stat.count} />
                    </h3>

                    <span className="mb-3 block h-[2px] w-8 bg-[#cda872]/70" />

                    <p className="font-serif text-sm text-[#3d3d3d] font-medium">
                      {stat.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* ================= SECTION 2: TESTIMONIALS CAROUSEL ================= */}
      <div
        className={`relative ${
          hideFunFacts ? "ls-section" : "pt-12 lg:pt-16 pb-14 lg:pb-20"
        } ls-container z-10 bg-[#f7f4ef]`}
      >
        {/* Background Subtle Watermark - Left large quote mark */}
        <div className="absolute left-0 top-[20%] opacity-[0.06] pointer-events-none text-[#cda872]">
          <FaQuoteLeft size={180} />
        </div>
        {/* Right watermark - scales/column */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none text-[#cda872]">
          <Scale size={300} strokeWidth={0.5} />
        </div>

        {/* Section Header — tagline, heading, divider only */}
        <Reveal direction="up" className="text-center max-w-3xl mx-auto mb-6 space-y-4">
          {/* Tagline: lines + scale icon + text */}
          <div className="flex items-center justify-center gap-3">
            <span className="w-10 h-[1px] bg-[#cda872]"></span>
            <Scale size={20} className="text-[#cda872]" strokeWidth={1.5} />
            <span className="ls-tagline">
              {testimonials.tagline}
            </span>
            <span className="w-10 h-[1px] bg-[#cda872]"></span>
          </div>

          {/* Main Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold text-[#111111]">
            {testimonials.title}
          </h2>
        </Reveal>

        {/* Description + Arrows */}
        <Reveal direction="up" delay={0.1} className="flex flex-col sm:flex-row items-center gap-4 mb-12 lg:mb-14 w-full">
          <div className="hidden sm:block flex-1" />
          <p className="text-[#3d3d3d] text-base sm:text-[17px] font-medium text-center max-w-xl leading-relaxed">
            {testimonials.description}
          </p>
          <div className="flex-1 flex justify-center sm:justify-end gap-3">
            <button
              id="test-prev"
              type="button"
              className="w-10 h-10 rounded-full border border-[#cda872] text-[#cda872] hover:bg-[#cda872] hover:text-white flex items-center justify-center transition-colors duration-300 z-10 cursor-pointer"
              aria-label="Previous Slide"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              id="test-next"
              type="button"
              className="w-10 h-10 rounded-full border border-[#cda872] text-[#cda872] hover:bg-[#cda872] hover:text-white flex items-center justify-center transition-colors duration-300 z-10 cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </Reveal>

        {/* Carousel wrapper */}
        <Reveal direction="up" delay={0.2} className="relative">
          <Swiper
            modules={[Navigation]}
            spaceBetween={32}
            slidesPerView={1}
            navigation={{
              prevEl: "#test-prev",
              nextEl: "#test-next",
            }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 2 },
            }}
            className="w-full"
          >
            {testimonials.items.map((item: any) => (
              <SwiperSlide key={item.id} className="!h-auto pb-6">
                <div className="relative bg-white rounded-2xl px-8 pt-8 pb-10 border border-gray-100 border-b-4 border-b-[#cda872] shadow-[0_8px_30px_rgba(0,0,0,0.05)] flex flex-col gap-4 h-full">
                  {/* Top: Quote icon left, faded watermark right */}
                  <div className="flex items-start justify-between">
                    <FaQuoteLeft
                      size={30}
                      className="text-[#cda872] opacity-90"
                    />
                    <FaQuoteLeft
                      size={56}
                      className="text-gray-100 opacity-80"
                    />
                  </div>

                  {/* Avatar + Name + Role */}
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-[#cda872]/40">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-serif font-bold text-[#111111] leading-tight">
                        {item.name}
                      </h3>
                      <p className="ls-tagline mt-0.5">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  {/* Quote text */}
                  <p className="text-[#1a1a1a] text-base sm:text-[17px] leading-[1.75] font-serif font-medium text-justify flex-1 overflow-hidden line-clamp-7">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
}
