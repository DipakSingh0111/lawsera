"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Scale,
  Landmark,
  Gavel,
  Mail,
  Phone,
  UserPlus,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";

// Swiper React components & Modules
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const teamMembers = [
  {
    id: 1,
    name: "Sumona Aktar",
    role: "SENIOR ADVOCATE",
    description:
      "Over 25 years of experience in criminal law and constitutional matters. Known for her strategic approach and courtroom expertise.",
    icon: Scale,
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    linkedin: "#",
    email: "mailto:sumona@example.com",
    phone: "tel:+1234567890",
  },
  {
    id: 2,
    name: "Sumon Raza",
    role: "MANAGING PARTNER",
    description:
      "Specializes in corporate law, mergers & acquisitions, and legal advisory for businesses. Trusted by leading companies nationwide.",
    icon: Landmark,
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",
    linkedin: "#",
    email: "mailto:sumon@example.com",
    phone: "tel:+1234567890",
  },
  {
    id: 3,
    name: "Sarah Rahman",
    role: "ASSOCIATE ADVOCATE",
    description:
      "Expert in family law, divorce, and child custody cases. Passionate about helping families and protecting their rights.",
    icon: Gavel,
    image:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=800&auto=format&fit=crop",
    linkedin: "#",
    email: "mailto:sarah@example.com",
    phone: "tel:+1234567890",
  },
  {
    id: 4,
    name: "Sumona Aktar",
    role: "SENIOR ADVOCATE",
    description:
      "Over 25 years of experience in criminal law and constitutional matters. Known for her strategic approach and courtroom expertise.",
    icon: Scale,
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    linkedin: "#",
    email: "mailto:sumona@example.com",
    phone: "tel:+1234567890",
  },
  {
    id: 5,
    name: "Sumon Raza",
    role: "MANAGING PARTNER",
    description:
      "Specializes in corporate law, mergers & acquisitions, and legal advisory for businesses. Trusted by leading companies nationwide.",
    icon: Landmark,
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",
    linkedin: "#",
    email: "mailto:sumon@example.com",
    phone: "tel:+1234567890",
  },
  {
    id: 6,
    name: "Sarah Rahman",
    role: "ASSOCIATE ADVOCATE",
    description:
      "Expert in family law, divorce, and child custody cases. Passionate about helping families and protecting their rights.",
    icon: Gavel,
    image:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=800&auto=format&fit=crop",
    linkedin: "#",
    email: "mailto:sarah@example.com",
    phone: "tel:+1234567890",
  },
];

export default function Team() {
  return (
    <section className="relative w-full bg-[#fcfbf9] text-[#1a1a1a] py-12 lg:py-16 overflow-hidden font-sans select-none">
      {/* Background Watermarks */}
      <div className="absolute left-[-5%] top-0 w-[350px] lg:w-[480px] h-[600px] opacity-[0.04] pointer-events-none z-0">
        <Image
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop"
          alt="Lady Justice Watermark"
          fill
          className="object-contain object-left-top mix-blend-multiply"
        />
      </div>

      <div className="absolute right-[-5%] top-0 w-[350px] lg:w-[480px] h-[600px] opacity-[0.04] pointer-events-none z-0">
        <Image
          src="https://images.unsplash.com/photo-1589578527966-fdac0f44566c?q=80&w=800&auto=format&fit=crop"
          alt="Court Pillars Watermark"
          fill
          className="object-contain object-right-top mix-blend-multiply"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-10 space-y-3"
        >
          <div className="flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-[#c5b08b]"></span>
            <span className="text-xs font-bold tracking-[0.25em] text-[#c5b08b] uppercase">
              OUR TEAM
            </span>
            <span className="w-8 h-[1px] bg-[#c5b08b]"></span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#1a1a1a] leading-tight">
            Meet Our <span className="text-[#c5b08b]">Legal</span> Experts
          </h2>

          <div className="flex justify-center items-center py-1">
            <Scale size={22} className="text-[#c5b08b]" strokeWidth={1.5} />
          </div>

          <p className="text-gray-500 text-sm sm:text-base font-light leading-relaxed max-w-xl mx-auto">
            Our team of experienced lawyers is committed to providing
            exceptional legal solutions with integrity, dedication, and a
            client-first approach.
          </p>
        </motion.div>

        {/* Swiper Container */}
        <div className="relative mb-14">
          {/* Arrows Control Container (Cards ke bilkul upar right side me) */}
          <div className="flex items-center justify-end gap-3 mb-6 pr-2">
            <button
              id="team-prev"
              aria-label="Previous Slide"
              className="w-10 h-10 rounded-full bg-white border border-[#c5b08b]/40 text-[#c5b08b] flex items-center justify-center shadow-sm hover:bg-[#c5b08b] hover:text-white transition-all duration-300"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              id="team-next"
              aria-label="Next Slide"
              className="w-10 h-10 rounded-full bg-white border border-[#c5b08b]/40 text-[#c5b08b] flex items-center justify-center shadow-sm hover:bg-[#c5b08b] hover:text-white transition-all duration-300"
            >
              <ChevronRight size={20} />
            </button>
          </div>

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
            className="!pb-14"
          >
            {teamMembers.map((member, index) => {
              const BadgeIcon = member.icon;
              return (
                <SwiperSlide
                  key={`${member.id}-${index}`}
                  className="!h-auto flex"
                >
                  <div className="w-full bg-white rounded-2xl border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.04)] overflow-hidden flex flex-col justify-between hover:shadow-[0_15px_40px_rgba(197,176,139,0.15)] transition-all duration-300">
                    {/* Image Container */}
                    <div className="relative w-full h-[280px] sm:h-[300px] bg-gray-100 shrink-0">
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
                    </div>

                    {/* Card Content */}
                    <div className="pt-10 pb-8 px-6 sm:px-8 text-center flex flex-col items-center flex-grow justify-between">
                      <div>
                        <h3 className="text-2xl font-serif font-bold text-[#1a1a1a]">
                          {member.name}
                        </h3>

                        <p className="text-xs font-bold tracking-[0.15em] text-[#c5b08b] uppercase mt-1 mb-3">
                          {member.role}
                        </p>

                        <div className="w-8 h-[1px] bg-[#c5b08b]/40 my-1 mx-auto" />

                        <p className="text-gray-500 text-xs sm:text-sm font-light leading-relaxed my-4 max-w-xs">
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
        </div>

        {/* Bottom CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center"
        >
          <Link
            href="/careers"
            className="inline-flex items-center gap-4 px-4 py-3 bg-white border border-[#c5b08b]/80 hover:border-[#c5b08b] rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group"
          >
            <UserPlus size={18} className="text-[#c5b08b]" />
            <span className="text-xs font-bold tracking-widest text-[#1a1a1a] uppercase group-hover:text-[#c5b08b] transition-colors">
              JOIN OUR TEAM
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
