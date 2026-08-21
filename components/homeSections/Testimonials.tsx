"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scale,
  Users,
  Briefcase,
  Trophy,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";
import { FaQuoteLeft } from "react-icons/fa";

// Hardcoded Stats Data
const statsData = [
  {
    id: 1,
    count: "879+",
    label: "Successful Case",
    icon: Scale,
  },
  {
    id: 2,
    count: "650+",
    label: "Satisfied Clients",
    icon: Users,
  },
  {
    id: 3,
    count: "650+",
    label: "Expert Attorneys",
    icon: Briefcase,
  },
  {
    id: 4,
    count: "89+",
    label: "Award Winning",
    icon: Trophy,
  },
];

// Hardcoded Carousel Testimonials Data
const testimonialsData = [
  {
    id: 1,
    name: "Teresa Hamilton",
    role: "UI/UX DESIGNER",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
    rating: 5,
    quote:
      "I had been facing challenges with family law for months until I discovered abc. They not only resolved my issues effectively but also guided me on how to avoid similar problems in the future. Their team is highly skilled, patient, and always prioritizes customer satisfaction. I truly appreciate their support okay this is right for it and would highly recommend them to others.",
  },
  {
    id: 2,
    name: "Monks Millar",
    role: "UI/UX DESIGNER",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop",
    rating: 5,
    quote:
      "I was struggling with family law for months before I found abc. They not only provided me with the solution I needed, but they also educated me on how to prevent the issue from happening again. Their team is incredibly knowledgeable and patient, and they always go the extra mile to ensure customer satisfaction. I am so grateful for their help and would recommend them to anyone.",
  },
  {
    id: 3,
    name: "Robert Fox",
    role: "BUSINESS OWNER",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
    rating: 5,
    quote:
      "Exceptional corporate legal advice! Their proactive strategy and deep industry understanding helped protect our business assets seamlessly during a complex acquisition. Highly reliable and professional.",
  },
  {
    id: 4,
    name: "Eleanor Pena",
    role: "FINANCIAL ANALYST",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop",
    rating: 5,
    quote:
      "The legal counsel provided was top notch. Clear communication, straightforward options, and a prompt resolution. I felt completely supported throughout the entire legal process.",
  },
];

export default function Testimonials() {
  // Carousel Pagination Index
  const [currentIndex, setCurrentIndex] = useState(0);

  // Items visible per slide
  const itemsPerPage = 2;
  const totalPages = Math.ceil(testimonialsData.length / itemsPerPage);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  // Get current slide pairs
  const visibleTestimonials = testimonialsData.slice(
    currentIndex * itemsPerPage,
    currentIndex * itemsPerPage + itemsPerPage,
  );

  return (
    <section className="relative w-full bg-[#fcfbf9] font-sans select-none overflow-hidden">
      {/* ================= SECTION 1: TOP FUN FACTS BANNER ================= */}
      <div className="relative bg-[#0c1010] text-white pt-20 lg:pt-28 pb-36 px-4 sm:px-6 lg:px-8">
        {/* Dark Scales Background Overlay */}
        <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
          <Image
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop"
            alt="Scales Overlay"
            fill
            className="object-cover mix-blend-luminosity"
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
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
                <span className="text-xs font-bold tracking-widest text-[#cda872] uppercase">
                  Fun Facts
                </span>
                <span className="w-6 h-[1px] bg-[#cda872]"></span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white leading-tight">
                Hundreds of Customers Trust <br />
                in Our{" "}
                <span className="text-[#cda872] italic font-normal">
                  Expert Attorneys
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
                href="/about"
                className="inline-flex items-center gap-3 pl-6 pr-2 py-2 border border-[#cda872]/60 rounded-full hover:border-[#cda872] transition-all duration-300 group"
              >
                <span className="text-xs font-bold tracking-widest text-white uppercase group-hover:text-[#cda872] transition-colors">
                  LEARN MORE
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, index) => {
            const IconComp = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative bg-white rounded-2xl p-8 pt-12 shadow-[0_15px_30px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col items-center text-center group hover:shadow-[0_20px_40px_rgba(205,168,114,0.15)] transition-all duration-300"
              >
                {/* Top Circular Gold Badge Overlay */}
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-[#cda872] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <IconComp size={24} strokeWidth={1.5} />
                </div>

                {/* Big Counter Value */}
                <h3 className="text-4xl font-serif font-bold text-[#111111] mb-3 mt-1">
                  {stat.count}
                </h3>

                {/* Label Box */}
                <div className="px-4 py-1.5 rounded-md bg-[#faf8f5] text-xs font-semibold text-gray-600 tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ================= SECTION 2: TESTIMONIALS CAROUSEL ================= */}
      <div className="relative pt-20 lg:pt-28 pb-20 lg:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 bg-[#fcfbf9]">
        {/* Background Subtle Watermark - Left large quote mark */}
        <div className="absolute left-0 top-[20%] opacity-[0.06] pointer-events-none text-[#cda872]">
          <FaQuoteLeft size={180} />
        </div>
        {/* Right watermark - scales/column */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none text-[#cda872]">
          <Scale size={300} strokeWidth={0.5} />
        </div>

        {/* Section Header — tagline, heading, divider only */}
        <div className="text-center max-w-3xl mx-auto mb-6 space-y-4">
          {/* Tagline: lines + scale icon + text */}
          <div className="flex items-center justify-center gap-3">
            <span className="w-10 h-[1px] bg-[#cda872]"></span>
            <Scale size={20} className="text-[#cda872]" strokeWidth={1.5} />
            <span className="text-[20px] font-bold tracking-[0.25em] text-[#cda872] uppercase">
              CLIENT TESTIMONIALS
            </span>
            <span className="w-10 h-[1px] bg-[#cda872]"></span>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-[#111111]">
            What Our Clients Say
          </h2>

          {/* Gold circle divider */}
          <div className="flex items-center justify-center gap-3">
            <span className="w-14 h-[1px] bg-[#cda872]/50"></span>
            <div className="w-8 h-8 rounded-full bg-[#cda872] text-white flex items-center justify-center">
              <FaQuoteLeft size={11} />
            </div>
            <span className="w-14 h-[1px] bg-[#cda872]/50"></span>
          </div>
        </div>

        {/* Description + Arrows*/}
        <div className="flex items-center mb-14 w-full">
          <div className="flex-1" />
          <p className="text-gray-500 text-[22px] sm:text-[25px] font-light text-center">
            Real stories from real clients who trusted us and achieved the
            justice they deserved.
          </p>
          <div className="flex-1 flex justify-end gap-3">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-[#cda872] text-[#cda872] hover:bg-[#cda872] hover:text-white flex items-center justify-center transition-colors duration-300"
              aria-label="Previous Slide"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-[#cda872] text-[#cda872] hover:bg-[#cda872] hover:text-white flex items-center justify-center transition-colors duration-300"
              aria-label="Next Slide"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Carousel wrapper */}
        <div className="relative">
          {/* Slide animation container */}
          <div className="overflow-hidden bg-[#fcfbf9]">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch"
              >
                {visibleTestimonials.map((item) => (
                  <div
                    key={item.id}
                    className="relative bg-white rounded-2xl px-8 pt-8 pb-10 border border-gray-100 border-b-4 border-b-[#cda872] shadow-[0_8px_30px_rgba(0,0,0,0.05)] flex flex-col gap-4 h-[400px] overflow-hidden"
                  >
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

                    {/* Avatar + Name + Role + Stars */}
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
                        <p className="text-[11px] font-bold tracking-widest text-[#cda872] uppercase mt-0.5 mb-2">
                          {item.role}
                        </p>
                        <div className="flex items-center gap-0.5 text-[#cda872]">
                          {[...Array(item.rating)].map((_, i) => (
                            <Star key={i} size={14} className="fill-current" />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Quote text */}
                    <p className="text-gray-600 text-sm leading-relaxed font-light flex-1 overflow-hidden line-clamp-7">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
