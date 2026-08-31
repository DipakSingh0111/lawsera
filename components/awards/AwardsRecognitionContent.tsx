import Image from "next/image";
import Link from "next/link";
import { Trophy, ArrowRight, Award } from "lucide-react";
import { getIcon, site, SectionProps, AwardsRecognitionData } from "@/data";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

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

export default function AwardsRecognitionContent(
  {
    data: data,
    className: className
  }: SectionProps<AwardsRecognitionData> = {}
) {
  const awardsRecognition = data || site.awardsRecognition;
  const { intro, stats, recentAwards, memberships } = awardsRecognition;

  return (
    <div className="w-full bg-[#fdfbf7] font-sans select-none">
      {/* Intro */}
      <section className="w-full ls-section">
        <div className="ls-container">
          <Reveal direction="up" className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div className="lg:pr-8">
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
                {intro.paragraphs.map((paragraph: any) => (
                  <p
                    key={paragraph}
                    className="text-[#4a5560] text-[15px] leading-[1.75] font-light"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="relative w-full aspect-[4/3] lg:aspect-[4/3] rounded-2xl overflow-hidden border-[3px] border-[#c5a059] shadow-[0_12px_40px_rgba(10,31,28,0.08)]">
              <Image
                src={intro.image}
                alt={intro.imageAlt}
                fill
                className="object-cover"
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

      {/* Recent Awards */}
      <section className="w-full pb-14 lg:pb-20">
        <div className="ls-container">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0a1f1c]">
                {recentAwards.title}
              </h2>
              <span className="mt-3 block w-12 h-[2px] bg-[#c5a059]" />
            </div>
            <Link
              href={recentAwards.viewAllHref}
              className="inline-flex items-center gap-2 text-base font-semibold text-[#c5a059] hover:text-[#b08d45] transition-colors"
            >
              {recentAwards.viewAllLabel}
              <ArrowRight size={15} />
            </Link>
          </div>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {recentAwards.items.map((award: any) => (
              <StaggerItem
                key={award.id}
                className="group bg-white rounded-xl border border-[#ebe6dc] shadow-[0_6px_20px_rgba(10,31,28,0.04)] px-4 py-6 flex flex-col items-center text-center hover:shadow-[0_10px_28px_rgba(197,160,89,0.14)] transition-shadow"
              >
                <div className="mb-5 flex justify-center w-full">
                  {award.image ? (
                    <div className="relative w-full h-[140px] rounded-lg overflow-hidden bg-[#fbfbfb] border border-gray-100 flex items-center justify-center p-3">
                      <Image
                        src={award.image}
                        alt={award.title}
                        fill
                        className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ) : (
                    <AwardSeal
                      label={award.badgeLabel}
                      sub={award.badgeSub}
                      year={award.year}
                    />
                  )}
                </div>
                <h3 className="text-[15px] font-bold text-[#0a1f1c] leading-snug">
                  {award.title}
                </h3>
                <p className="mt-1.5 text-xs text-gray-500 font-light leading-snug">
                  {award.organization}
                </p>
                <p className="mt-4 text-base font-semibold text-[#c5a059]">
                  {award.year}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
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
                    <div className="pt-0.5">
                      <h3 className="text-base sm:text-lg font-serif font-bold text-[#0a1f1c] mb-1">
                        {item.title}
                      </h3>
                      <p className="text-[13px] sm:text-base text-gray-500 font-light leading-relaxed">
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
