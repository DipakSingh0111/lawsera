"use client";

import Image from "next/image";
import { site as lawseraData } from "@/data";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getIcon, site, SectionProps, ServicesData } from "@/data";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Services(
  {
    data: data,
    className: className
  }: SectionProps<ServicesData> = {}
) {
  const services = data || site.services;
  return (
    <section className="relative w-full bg-[#050808] text-white py-10 lg:py-18 overflow-hidden font-sans select-none">
      {/* Background Statue & Gavel Decorative Images */}
      <div className="absolute left-[-2%] top-0 w-[300px] sm:w-[420px] h-[550px] opacity-25 pointer-events-none z-0">
        <Image
          src={services.decorativeImages?.left || site.ui.watermarks.justice}
          alt={site.ui.watermarks.justiceAlt}
          fill
          className="object-contain object-left-top mix-blend-luminosity"
        />
      </div>

      <div className="absolute right-[-2%] top-0 w-[300px] sm:w-[420px] h-[550px] opacity-25 pointer-events-none z-0">
        <Image
          src={services.decorativeImages?.right || site.ui.watermarks.pillars}
          alt={site.ui.watermarks.pillarsAlt}
          fill
          className="object-contain object-right-top mix-blend-luminosity"
        />
      </div>

      {/* Main Container */}
      <div className="relative z-10 ls-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-16"
        >
          <SectionHeader
            tagline={services.tagline}
            title={
              <>
                {services.title} <br />
                <span className="ls-title-highlight">{services.titleHighlight}</span>
              </>
            }
            description={services.description}
            align="center"
            size="lg"
            tone="dark"
          />
        </motion.div>

        {/* 3x2 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.items.map((service: any, index: number) => {
            const IconComponent = getIcon(service.icon);
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl overflow-hidden border border-[#cda872]/30 hover:border-[#cda872] bg-[#0c1212] p-8 transition-all duration-300 shadow-xl flex flex-col justify-between min-h-[280px]"
              >
                {/* Absolute Link covering the entire card */}
                <Link
                  href={
                    service.slug ? `/services/${service.slug}` : service.link
                  }
                  className="absolute inset-0 z-20"
                >
                  <span className="sr-only">View {service.title} details /* fixme */</span>
                </Link>

                {/* Background Image with Dark Vignette Overlay */}
                <div className="absolute inset-0 z-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                  <Image
                    src={service.bgImage}
                    alt={service.title}
                    fill
                    className="object-cover object-center mix-blend-luminosity group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c1212] via-[#0c1212]/80 to-[#0c1212]/60"></div>
                </div>

                {/* Card Content */}
                <div className="relative z-10 flex items-start gap-5">
                  {/* Circular Gold Icon Wrapper */}
                  <div className="w-16 h-16 rounded-full border border-[#cda872] bg-[#0a0f0f]/80 flex items-center justify-center flex-shrink-0 text-[#cda872] group-hover:bg-[#cda872] group-hover:text-[#050808] transition-colors duration-300">
                    <IconComponent size={24} />
                  </div>

                  {/* Title & Text */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif font-medium text-white group-hover:text-[#cda872] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-400 font-light leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Learn More Link (changed to span since whole card is clickable) */}
                <div className="relative z-10 pt-6 pl-0 sm:pl-21">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#cda872] group-hover:text-white transition-colors">
                    <span>{lawseraData.ui.buttons.learnMore}</span>
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
