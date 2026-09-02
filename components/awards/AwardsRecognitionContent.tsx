"use client";

import Image from "next/image";
import { Trophy, Award, ChevronLeft, ChevronRight } from "lucide-react";
import { getIcon, site, SectionProps, AwardsRecognitionData } from "@/data";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

function AwardSeal({
  label,
  sub,
  year,
}: {
  label: string;
  sub: string;
  year: string;
}) {
  return (
    <div
      className="relative w-[92px] h-[92px] rounded-full flex flex-col items-center justify-center text-center"
      style={{
        background:
          "radial-gradient(circle at 35% 30%, #f5ecd8 0%, #e8d5b0 45%, #c5a059 100%)",
        boxShadow:
          "inset 0 0 0 3px #0a1f1c, inset 0 0 0 6px #c5a059, 0 4px 12px rgba(10,31,28,0.12)",
      }}
    >
      <Award size={16} className="text-[#0a1f1c] mb-0.5" strokeWidth={1.75} />
      <span className="text-[9px] font-extrabold tracking-wide text-[#0a1f1c] leading-none uppercase">
        {label}
      </span>
      <span className="text-[8px] font-bold tracking-wider text-[#0a1f1c]/80 leading-tight uppercase mt-0.5">
        {sub}
      </span>
      <span className="text-[8px] font-semibold text-[#0a1f1c]/70 mt-0.5">
        {year}
      </span>
    </div>
  );
}

export default function AwardsRecognitionContent({
  data,
}: SectionProps<AwardsRecognitionData> = {}) {
  const awardsRecognition = data || site.awardsRecognition;
  const { intro, stats, recentAwards, memberships } = awardsRecognition;

  return (
    <div className="w-full bg-[#fdfbf7] font-sans select-none">
      {/* Intro */}
      <section className="w-full ls-section">
        <div className="ls-container">
          <Reveal
            direction="up"
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-stretch"
          >
            <div className="lg:pr-8 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <Trophy
                  size={15}
                  className="text-[#c5a059] flex-shrink-0"
                  strokeWidth={1.75}
                />
                <span className="ls-tagline whitespace-nowrap">
                  {intro.tagline}
                </span>
                <span className="w-12 sm:w-20 h-[1px] bg-[#c5a059]/40" />
              </div>

              <h2 className="text-[32px] sm:text-4xl lg:text-[44px] font-serif font-bold text-[#0a1f1c] leading-[1.2]">
                {intro.title}
                <br />
                {intro.titleHighlight}
              </h2>

              <div className="mt-5 space-y-4 max-w-lg">
                {intro.paragraphs.map((paragraph: string) => (
                  <p
                    key={paragraph}
                    className="text-[#4a5560] text-[15px] leading-[1.75] font-light text-justify"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="relative w-full min-h-[280px] sm:min-h-[340px] lg:min-h-full rounded-2xl overflow-hidden border-[3px] border-[#c5a059] shadow-[0_12px_40px_rgba(10,31,28,0.08)] isolate">
              <Image
                src={intro.image}
                alt={intro.imageAlt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats bar */}
      <section className="w-full pb-14 lg:pb-20">
        <div className="ls-container">
          <div className="bg-[#0a1f1c] rounded-2xl px-4 sm:px-6 py-8 sm:py-10">
            <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat: any, index: number) => {
                const Icon = getIcon(stat.icon);
                return (
                  <StaggerItem
                    key={stat.id}
                    className={`flex flex-col items-center text-center px-4 py-4 sm:py-2 ${
                      index < stats.length - 1
                        ? "lg:border-r lg:border-[#c5a059]/45"
                        : ""
                    }`}
                  >
                    <Icon
                      size={28}
                      className="text-[#c5a059] mb-3"
                      strokeWidth={1.4}
                    />
                    <p className="text-3xl sm:text-[34px] font-bold text-[#c5a059] leading-none tracking-tight">
                      {stat.value}
                    </p>
                    <p className="mt-3 text-white/90 text-xs sm:text-[13px] font-light leading-snug max-w-[160px]">
                      {stat.label}
                    </p>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Recent Awards — slider */}
      <section className="w-full pb-14 lg:pb-20">
        <div className="ls-container">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0a1f1c]">
                {recentAwards.title}
              </h2>
              <span className="mt-3 block w-12 h-[2px] bg-[#c5a059]" />
            </div>
            <div className="flex items-center gap-3">
              <button
                id="awards-prev"
                type="button"
                aria-label="Previous award"
                className="w-10 h-10 rounded-full border border-[#c5a059]/50 text-[#c5a059] flex items-center justify-center hover:bg-[#c5a059] hover:text-white transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                id="awards-next"
                type="button"
                aria-label="Next award"
                className="w-10 h-10 rounded-full border border-[#c5a059]/50 text-[#c5a059] flex items-center justify-center hover:bg-[#c5a059] hover:text-white transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            loop={recentAwards.items.length > 3}
            speed={700}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            navigation={{
              prevEl: "#awards-prev",
              nextEl: "#awards-next",
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="!pb-2"
          >
            {recentAwards.items.map((award: any) => (
              <SwiperSlide key={award.id} className="!h-auto">
                <div className="group h-full bg-white rounded-xl border border-[#ebe6dc] shadow-[0_6px_20px_rgba(10,31,28,0.04)] px-4 pt-5 pb-5 flex flex-col items-center text-center overflow-hidden hover:shadow-[0_10px_28px_rgba(197,160,89,0.14)] transition-shadow">
                  <div className="mb-3 flex justify-center w-full shrink-0">
                    {award.image ? (
                      <div className="relative w-full h-[120px] rounded-lg overflow-hidden bg-[#fbfbfb] border border-gray-100">
                        <Image
                          src={award.image}
                          alt={award.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ) : (
                      <div className="h-[120px] flex items-center justify-center">
                        <AwardSeal
                          label={award.badgeLabel}
                          sub={award.badgeSub}
                          year={award.year}
                        />
                      </div>
                    )}
                  </div>

                  <h3 className="text-[15px] font-bold text-[#0a1f1c] leading-snug line-clamp-2 w-full">
                    {award.title}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500 font-light leading-snug line-clamp-2 w-full">
                    {award.organization}
                  </p>
                  <p className="mt-2 text-base font-semibold text-[#c5a059]">
                    {award.year}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Memberships */}
      <section className="w-full pb-14 lg:pb-20">
        <div className="ls-container">
          <div className="mb-8 lg:mb-10">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0a1f1c]">
              {memberships.title}
            </h2>
            <span className="mt-3 block w-12 h-[2px] bg-[#c5a059]" />
          </div>

          <div className="rounded-2xl border border-[#e8e2d6] bg-[#f7f4ef]/70 px-5 sm:px-8 lg:px-10 py-8 lg:py-10">
            <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 lg:gap-y-10">
              {memberships.items.map((item: any) => {
                const Icon = getIcon(item.icon);
                return (
                  <StaggerItem key={item.id} className="flex items-start gap-4">
                    <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#0a1f1c] text-[#c5a059] flex items-center justify-center flex-shrink-0">
                      <Icon size={22} strokeWidth={1.35} />
                    </span>
                    <div className="pt-0.5 min-w-0 flex-1">
                      <h3 className="text-base sm:text-lg font-serif font-bold text-[#0a1f1c] mb-1 leading-snug line-clamp-2 min-h-[1.75rem] sm:min-h-[2.25rem]">
                        {item.title}
                      </h3>
                      <p className="text-[13px] sm:text-base text-gray-500 font-light leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </div>
      </section>
    </div>
  );
}
