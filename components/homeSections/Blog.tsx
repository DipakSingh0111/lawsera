"use client";

import Image from "next/image";
import { site as lawseraData } from "@/data";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { site, SectionProps, BlogData } from "@/data";
import SectionHeader from "@/components/ui/SectionHeader";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Blog(
  {
    data: data,
    className: className
  }: SectionProps<BlogData> = {}
) {
  const blog = data || site.blog;
  return (
    <section className="relative w-full bg-cream text-ink pt-10 lg:pt-12 pb-4 lg:pb-8 font-sans select-none overflow-hidden">
      <div className="ls-container relative z-10">
        {/* Top Header */}
        <div className="w-full mb-8 lg:mb-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-2 lg:mb-4"
          >
            <SectionHeader
              tagline={blog.tagline}
              title={
                <span className="whitespace-nowrap text-[28px] sm:text-4xl lg:text-[42px] tracking-tight block mt-2">
                  {blog.title}
                </span>
              }
              description={blog.description}
              align="center"
              size="lg"
            />
          </motion.div>

          <div className="flex justify-center lg:justify-end">
            <Link
              href={blog.viewAllHref}
              className="inline-flex items-center gap-3 px-6 py-2.5 border border-gold/80 rounded-full hover:border-gold hover:bg-gold/10 transition-all duration-300 group flex-shrink-0"
            >
              <span className="text-xs font-bold tracking-widest text-gold uppercase">
                {blog.viewAllLabel}
              </span>
              <ArrowRight
                size={14}
                className="text-gold group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>

        {/* Blog Slider */}
        <div className="w-full">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true, bulletActiveClass: "!bg-gold !w-6 !rounded-full transition-all duration-300" }}
            className="w-full !pb-12"
          >
            {blog.posts.map((post: any) => (
              <SwiperSlide key={post.id} className="h-auto">
                <div className="rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col justify-between hover:shadow-[0_20px_40px_rgba(197,176,139,0.15)] transition-all duration-300 group h-full bg-white">
                  <div>
                    {/* Image Wrapper */}
                    <div className="relative w-full h-[220px] overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Category Pill Badge */}
                      <div className="absolute top-4 left-4 bg-[#be8a48]/90 backdrop-blur-sm text-white px-3 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase shadow-sm">
                        {post.category}
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 sm:p-7 space-y-3">
                      {/* Meta Details: Date & Read Time */}
                      <div className="flex items-center gap-4 text-gray-400 text-xs font-medium">
                        <div className="flex items-center gap-1.5">
                          <Calendar size={14} className="text-[#c5b08b]" />
                          <span>{post.date}</span>
                        </div>
                        <span>•</span>
                        <div className="flex items-center gap-1.5">
                          <Clock size={14} className="text-[#c5b08b]" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-serif font-bold text-[#0f172a] group-hover:text-[#be8a48] transition-colors leading-snug">
                        <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                      </h3>

                      {/* Excerpt */}
                      <p className="text-gray-500 text-xs sm:text-base font-light leading-relaxed line-clamp-3">
                        {post.description}
                      </p>
                    </div>
                  </div>
                  {/* Read More Action */}
                  <div className="px-6 pb-6 pt-2">
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#be8a48] uppercase hover:text-[#9e6f32] transition-colors"
                    >
                      <span>{lawseraData.ui.buttons.readMore.toUpperCase()}</span>
                      <ArrowRight
                        size={14}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
