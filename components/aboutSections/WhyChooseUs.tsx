"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const points = [
  "Strategic legal solutions tailored to your needs",
  "Personalized attention and regular case updates",
  "Aggressive representation and courtroom advocacy",
  "Transparent fees and honest communication",
];

export default function WhyChooseUs() {
  return (
    <section className="relative w-full bg-white text-[#222222] py-10 lg:py-10 overflow-hidden font-sans select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#cda872]" />
              <span className="text-[15px] font-bold tracking-[0.2em] text-[#cda872] uppercase">
                Why Choose Us
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-bold text-[#111111] leading-[1.2]">
              Your Case is Our{" "}
              <span className="text-[#cda872] italic font-normal">
                Commitment
              </span>
            </h2>

            <p className="text-gray-500 text-sm sm:text-[15px] leading-relaxed max-w-lg font-light">
              We combine deep legal expertise with a client-first approach,
              ensuring every case receives the focus, strategy, and advocacy it
              deserves from start to finish.
            </p>

            <ul className="space-y-4 pt-2">
              {points.map((point, index) => (
                <motion.li
                  key={point}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + index * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-[#cda872] text-white flex items-center justify-center flex-shrink-0">
                    <Check size={14} strokeWidth={2.5} />
                  </span>
                  <span className="text-sm sm:text-[15px] text-[#333] leading-snug">
                    {point}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative w-full max-w-xl mx-auto lg:ml-auto"
          >
            <div
              className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-xl"
              style={{ border: "5px solid #cda872" }}
            >
              <Image
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop"
                alt="Professionals shaking hands"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
