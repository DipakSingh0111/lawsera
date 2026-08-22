"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Scale, Play, ArrowRight } from "lucide-react";
import { FaFileContract, FaGavel, FaGraduationCap } from "react-icons/fa";

type AboutUsProps = {
  ctaHref?: string;
  ctaLabel?: string;
};

export default function AboutUs({
  ctaHref = "/about",
  ctaLabel = "LEARN MORE",
}: AboutUsProps) {
  return (
    <section className="relative w-full bg-white text-[#222222] py-10 lg:py-16 overflow-hidden font-sans select-none">
      {/* Background Watermark - Scale Icon */}
      <div className="absolute right-[-4%] top-1/2 -translate-y-1/2 opacity-[0.05] pointer-events-none">
        <Scale size={520} strokeWidth={0.4} className="text-[#c5b08b]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT SIDE: Overlapping Dual Images with Badges */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[520px] h-[480px] sm:h-[540px]">
              {/* Back Main Image: Male & Female Lawyers */}
              <div className="absolute top-0 left-0 w-[72%] h-[65%] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/images/about-lawyers.jpg"
                  alt="Judges and Lawyers"
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>

              {/* Front Overlapping Image: Scales & Gavel with Golden Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute bottom-0 right-0 w-[58%] h-[60%] rounded-2xl overflow-hidden shadow-2xl"
                style={{ border: "6px solid #c5b08b" }}
              >
                <Image
                  src="/images/about-scales.jpg"
                  alt="Legal Scales Close Up"
                  fill
                  priority
                  className="object-cover"
                />
              </motion.div>

              {/* Floating Badge: 4356+ Satisfied Client */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="absolute top-[12%] right-[0%] sm:right-[9%] z-20 bg-white px-5 py-3.5 rounded-full shadow-2xl flex items-center gap-3"
                style={{ border: "1px solid rgba(197,176,139,0.35)" }}
              >
                <div className="text-[#c5b08b] flex-shrink-0">
                  <Scale size={28} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-xl font-bold text-[#111111] leading-none tracking-tight">
                    4356+
                  </p>
                  <p className="text-[11px] text-gray-500 font-medium mt-0.5 whitespace-nowrap">
                    Satisfied Client
                  </p>
                </div>
              </motion.div>

              {/* Play Video Button */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
                className="absolute z-30"
                style={{ bottom: "30%", left: "36%" }}
              >
                <button
                  type="button"
                  aria-label="Play Video"
                  className="w-14 h-14 rounded-full bg-white shadow-2xl flex items-center justify-center cursor-pointer"
                  style={{ border: "4px solid rgba(197,176,139,0.25)" }}
                >
                  <div className="w-10 h-10 rounded-full bg-[#f5f0e8] flex items-center justify-center">
                    <Play
                      size={16}
                      className="fill-current ml-0.5 text-[#111111]"
                    />
                  </div>
                </button>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Text Content & 2x2 Grid Features */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            {/* Tagline */}
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#c5b08b]" />
              <span className="text-xs font-bold tracking-widest text-[#c5b08b] uppercase">
                About Us
              </span>
              <span className="w-8 h-[1px] bg-[#c5b08b]" />
            </div>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-serif font-bold text-[#111111] leading-[1.2] tracking-tight">
              Judges That Fights <br />
              For Your{" "}
              <span className="text-[#c5b08b] font-normal italic">Freedom</span>
            </h2>

            {/* Description Paragraph */}
            <p className="text-gray-500 text-sm leading-relaxed max-w-lg font-light">
              Unlock your brand&apos;s full potential with our all-encompassing
              solutions, crafted to elevate visibility, drive growth, and
              bolster your market position. Our strategies go beyond boosting
              brand
            </p>

            {/* 2x2 Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-7 gap-x-8 pt-2">
              {/* Feature 1: Pre-File Investigation */}
              <div className="flex items-start gap-4">
                <div className="text-[#c5b08b] pt-0.5 flex-shrink-0">
                  <FaFileContract size={24} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-[15px] text-[#111111] mb-1">
                    Pre-File Investigation
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Lorem ipsum dolor sit amet,
                    <br />
                    consectetur adipiscing elit,
                  </p>
                </div>
              </div>

              {/* Feature 2: Illegal Search & Seizure */}
              <div className="flex items-start gap-4">
                <div className="text-[#c5b08b] pt-0.5 flex-shrink-0">
                  <Scale size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-[15px] text-[#111111] mb-1">
                    Illegal Search &amp; Seizure
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Lorem ipsum dolor sit amet,
                    <br />
                    consectetur adipiscing elit,
                  </p>
                </div>
              </div>

              {/* Feature 3: Probation Violations */}
              <div className="flex items-start gap-4">
                <div className="text-[#c5b08b] pt-0.5 flex-shrink-0">
                  <FaGavel size={22} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-[15px] text-[#111111] mb-1">
                    Probation Violations
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Lorem ipsum dolor sit amet,
                    <br />
                    consectetur adipiscing elit,
                  </p>
                </div>
              </div>

              {/* Feature 4: Professional Liability */}
              <div className="flex items-start gap-4">
                <div className="text-[#c5b08b] pt-0.5 flex-shrink-0">
                  <FaGraduationCap size={24} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-[15px] text-[#111111] mb-1">
                    Professional Liability
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Lorem ipsum dolor sit amet,
                    <br />
                    consectetur adipiscing elit,
                  </p>
                </div>
              </div>
            </div>

            {/* Learn More Button */}
            <div className="pt-4">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-4 pl-7 pr-2 py-2 border border-gray-300 rounded-full hover:border-[#c5b08b] transition-all duration-300 group shadow-sm hover:shadow-md"
              >
                <span className="text-xs font-bold tracking-widest text-[#111111] uppercase group-hover:text-[#c5b08b] transition-colors">
                  {ctaLabel}
                </span>
                <span className="w-9 h-9 rounded-full bg-[#c5b08b] text-white flex items-center justify-center group-hover:bg-[#a89470] transition-colors flex-shrink-0">
                  <ArrowRight size={14} />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
