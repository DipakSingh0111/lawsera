"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  UserPlus,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { getIcon, site, SectionProps, TeamData } from "@/data";
import SectionHeader from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

// Swiper React components & Modules
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function Team(
  {
    data: data,
    className: className
  }: SectionProps<TeamData> = {}
) {
  const team = data || site.team;
  return (
    <section className="relative w-full bg-cream text-ink ls-section overflow-hidden font-sans select-none">
      {/* Background Watermarks */}
      <div className="absolute left-[-5%] top-0 w-[350px] lg:w-[480px] h-[600px] opacity-[0.04] pointer-events-none z-0">
        <Image
          src={team.decorativeImages?.left || site.ui.watermarks.justice}
          alt={site.ui.watermarks.justiceAlt}
          fill
          className="object-contain object-left-top mix-blend-multiply"
        />
      </div>

      <div className="absolute right-[-5%] top-0 w-[350px] lg:w-[480px] h-[600px] opacity-[0.04] pointer-events-none z-0">
        <Image
          src={team.decorativeImages?.right || site.ui.watermarks.pillars}
          alt={site.ui.watermarks.pillarsAlt}
          fill
          className="object-contain object-right-top mix-blend-multiply"
        />
      </div>

      <div className="ls-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-12 lg:mb-14"
        >
          <SectionHeader
            tagline={team.tagline}
            titleBefore={team.titleBefore}
            titleHighlight={team.titleHighlight}
            titleAfter={team.titleAfter}
            align="center"
            size="lg"
            className="!max-w-full"
          >
            <div className="relative w-full flex flex-col lg:flex-row items-center justify-center mt-6">
              {/* Centered Description */}
              <p className="text-gray-500 text-center max-w-2xl leading-relaxed text-[15px]">
                {team.description}
              </p>
              
              {/* Arrow Controls on the right */}
              <div className="flex items-center gap-3 mt-6 lg:mt-0 lg:absolute lg:right-0">
                <button
                  id="team-prev"
                  aria-label="Previous Slide"
                  className="w-10 h-10 rounded-full bg-white border border-gold/40 text-gold flex items-center justify-center shadow-sm hover:bg-gold hover:text-white transition-all duration-300"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  id="team-next"
                  aria-label="Next Slide"
                  className="w-10 h-10 rounded-full bg-white border border-gold/40 text-gold flex items-center justify-center shadow-sm hover:bg-gold hover:text-white transition-all duration-300"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </SectionHeader>
        </motion.div>

        {/* Swiper Container */}
        <Reveal direction="up" delay={0.2} className="relative mb-8">

          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            speed={800}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              el: "#team-pagination",
            }}
            navigation={{
              nextEl: "#team-next",
              prevEl: "#team-prev",
            }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-8"
          >
            {team.members.map((member: any, index: number) => {
              const BadgeIcon = getIcon(member.icon);
              return (
                <SwiperSlide
                  key={`${member.id}-${index}`}
                  className="!h-auto flex"
                >
                  <div className="h-full w-full bg-white rounded-2xl border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.04)] overflow-hidden flex flex-col justify-between hover:shadow-[0_15px_40px_rgba(197,176,139,0.15)] transition-all duration-300">
                    {/* Image Container */}
                    <Link
                      href={`/team/${member.slug}`}
                      className="relative w-full h-[280px] sm:h-[300px] bg-gray-100 shrink-0 block"
                    >
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-top"
                      />

                      {/* Icon Badge */}
                      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#faf7f2] border-2 border-[#c5b08b]/40 shadow-md flex items-center justify-center text-[#c5b08b] z-10">
                        <BadgeIcon size={22} strokeWidth={1.5} />
                      </div>
                    </Link>

                    {/* Card Content */}
                    <div className="pt-10 pb-8 px-6 sm:px-8 text-center flex flex-col items-center flex-grow justify-between">
                      <div>
                        <h3 className="text-2xl font-serif font-bold text-[#1a1a1a]">
                          <Link
                            href={`/team/${member.slug}`}
                            className="hover:text-[#c5b08b] transition-colors"
                          >
                            {member.name}
                          </Link>
                        </h3>

                        <p className="ls-tagline mt-1 mb-3">
                          {member.role}
                        </p>

                        <div className="w-8 h-[1px] bg-[#c5b08b]/40 my-1 mx-auto" />

                        <p className="text-gray-500 text-xs sm:text-base font-light leading-relaxed my-4 max-w-xs">
                          {member.description}
                        </p>
                      </div>

                      {/* Social Action Buttons */}
                      <div className="flex items-center justify-center gap-3 pt-2">
                        <a
                          href={member.linkedin}
                          className="w-9 h-9 rounded-full bg-[#faf7f2] text-[#c5b08b] hover:bg-[#c5b08b] hover:text-white flex items-center justify-center transition-colors duration-300 border border-[#c5b08b]/20"
                          aria-label="LinkedIn Profile"
                        >
                          <FaLinkedinIn size={14} />
                        </a>
                        <a
                          href={member.email}
                          className="w-9 h-9 rounded-full bg-[#faf7f2] text-[#c5b08b] hover:bg-[#c5b08b] hover:text-white flex items-center justify-center transition-colors duration-300 border border-[#c5b08b]/20"
                          aria-label="Send Email"
                        >
                          <Mail size={15} />
                        </a>
                        <a
                          href={member.phone}
                          className="w-9 h-9 rounded-full bg-[#faf7f2] text-[#c5b08b] hover:bg-[#c5b08b] hover:text-white flex items-center justify-center transition-colors duration-300 border border-[#c5b08b]/20"
                          aria-label="Call Phone"
                        >
                          <Phone size={14} />
                        </a>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </Reveal>

        {/* Bottom CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center"
        >
          <Link
            href={team.cta.href}
            className="inline-flex items-center gap-4 px-4 py-3 bg-white border border-[#c5b08b]/80 hover:border-[#c5b08b] rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group"
          >
            <UserPlus size={18} className="text-[#c5b08b]" />
            <span className="text-xs font-bold tracking-widest text-[#1a1a1a] uppercase group-hover:text-[#c5b08b] transition-colors">
              {team.cta.label}
            </span>
            <ArrowRight
              size={16}
              className="text-gray-400 group-hover:text-[#c5b08b] group-hover:translate-x-1 transition-all"
            />
          </Link>
        </motion.div>
      </div>

      {/* Pagination Styles */}
      <style jsx global>{`
        #team-pagination .swiper-pagination-bullet {
          background: #c5b08b !important;
          opacity: 0.4;
          width: 8px;
          height: 8px;
          transition: all 0.3s ease;
        }
        #team-pagination .swiper-pagination-bullet-active {
          opacity: 1;
          width: 24px;
          border-radius: 4px;
        }
      `}</style>
    </section>
  );
}
