"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  FaGavel,
  FaBriefcase,
  FaUsers,
  FaHome,
  FaUserInjured,
  FaHeartbeat,
} from "react-icons/fa";

// Hardcoded Services Data with Unsplash Dummy Images
const servicesData = [
  {
    id: 1,
    title: "Criminal Law",
    description:
      "Defense representation for various criminal charges. Investigations, evidence analysis, bail applications and more.",
    icon: FaGavel,
    link: "/services/criminal-law",
    bgImage:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Corporate Law",
    description:
      "Legal advocacy for businesses and corporations. Contracts, compliance, mergers, and strategic legal guidance.",
    icon: FaBriefcase,
    link: "/services/corporate-law",
    bgImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Family Law",
    description:
      "Compassionate legal support for family matters including divorce, custody, support, and property settlements.",
    icon: FaUsers,
    link: "/services/family-law",
    bgImage:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Real Estate Law",
    description:
      "Assistance with property transactions, leases, agreements, and real estate disputes. Secure your property rights with confidence.",
    icon: FaHome,
    link: "/services/real-estate-law",
    bgImage:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Personal Injury Law",
    description:
      "Fight for the compensation you deserve. We handle accident claims, negligence cases, and injury-related disputes.",
    icon: FaUserInjured,
    link: "/services/personal-injury-law",
    bgImage:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Health Care Policy",
    description:
      "Expert guidance on healthcare regulations, compliance, and legal challenges in the healthcare industry.",
    icon: FaHeartbeat,
    link: "/services/health-care-policy",
    bgImage:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=800&auto=format&fit=crop",
  },
];

export default function Services() {
  return (
    <section className="relative w-full bg-[#050808] text-white py-20 lg:py-28 overflow-hidden font-sans select-none">
      {/* Background Statue & Gavel Decorative Images */}
      <div className="absolute left-[-2%] top-0 w-[300px] sm:w-[420px] h-[550px] opacity-25 pointer-events-none z-0">
        <Image
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop"
          alt="Lady Justice Statue"
          fill
          className="object-contain object-left-top mix-blend-luminosity"
        />
      </div>

      <div className="absolute right-[-2%] top-0 w-[300px] sm:w-[420px] h-[550px] opacity-25 pointer-events-none z-0">
        <Image
          src="https://images.unsplash.com/photo-1589578527966-fdac0f44566c?q=80&w=800&auto=format&fit=crop"
          alt="Gavel and Books"
          fill
          className="object-contain object-right-top mix-blend-luminosity"
        />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-3"
        >
          {/* Subtitle / Tagline */}
          <div className="flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-[#cda872]"></span>
            <span className="text-xs font-semibold tracking-[0.25em] text-[#cda872] uppercase">
              WHAT WE DO
            </span>
            <span className="w-8 h-[1px] bg-[#cda872]"></span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal leading-tight">
            Legal Services <br />
            <span className="text-[#cda872] italic font-serif">We Offer</span>
          </h2>

          {/* Golden Diamond Divider */}
          <div className="flex justify-center items-center py-2">
            <div className="w-2 h-2 border border-[#cda872] rotate-45 bg-[#cda872]/20"></div>
          </div>

          {/* Description */}
          <p className="text-gray-400 text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto">
            Comprehensive legal solutions tailored to your needs. <br />
            We are committed to protecting your rights and achieving the best
            possible outcomes.
          </p>
        </motion.div>

        {/* 3x2 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesData.map((service, index) => {
            const IconComponent = service.icon;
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
                    <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Learn More Link */}
                <div className="relative z-10 pt-6 pl-21">
                  <Link
                    href={service.link}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#cda872] hover:text-white transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
