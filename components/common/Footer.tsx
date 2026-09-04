"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaLinkedinIn,
  FaXTwitter,
  FaBehance,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import { site } from "@/data";

/** Screenshot 3-tone footer palette */
const FOOTER = {
  left: "#2a4f46",
  newsletter: "#0e352e",
  main: "#082621",
  bottom: "#041a16",
  iconBox: "#0d3830",
} as const;

const socialIconMap: Record<string, IconType> = {
  facebook: FaFacebookF,
  twitter: FaXTwitter,
  linkedin: FaLinkedinIn,
  behance: FaBehance,
  instagram: FaInstagram,
  pinterest: FaPinterestP,
};

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="font-serif text-[22px] font-semibold text-white leading-tight">
        {children}
      </h3>
      <span className="mt-2 block h-[2px] w-10 bg-[#c5a059]" />
    </div>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const footer = site.footer;
  const contact = site.contact;
  const socialLinks = site.social?.links ?? [];

  const phones = contact?.phones ?? [];
  const emails = contact?.emails ?? [];
  const addressLines = contact?.addressLines ?? [];
  const workingHours = footer?.workingHours ?? [];
  const quickLinks = footer?.quickLinks ?? [];
  const serviceLinks = footer?.serviceLinks ?? [];
  const bottomLinks = footer?.bottomLinks ?? [];

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full text-white font-sans">
      {/* Main — content in ls-container (aligns with navbar), colors bleed full-width */}
      <div className="relative overflow-hidden" style={{ backgroundColor: FOOTER.main }}>
        <div className="ls-container relative z-10 grid grid-cols-1 lg:grid-cols-12">
          {/* 1 — LEFT: mid green (bleeds to viewport left) */}
          <div className="relative lg:col-span-4 py-12 lg:py-16 lg:pr-10 xl:pr-14">
            <div
              aria-hidden
              className="absolute inset-y-0 right-[calc(50%-50vw)] left-[calc(50%-50vw)] lg:right-0 lg:left-[calc(50%-50vw)] -z-10"
              style={{ backgroundColor: FOOTER.left }}
            />

            <div className="relative mb-7 h-10 w-[130px] sm:h-12 sm:w-[168px] lg:h-14 lg:w-[190px]">
              {footer?.logo ? (
                <Image
                  src={footer.logo}
                  alt={footer.logoAlt || "Lawsera"}
                  fill
                  className="object-contain object-left"
                  sizes="190px"
                />
              ) : null}
            </div>

            <p className="mb-10 max-w-[340px] text-[15px] leading-[1.75] text-white/80">
              {footer?.description}
            </p>

            <h3 className="mb-4 font-serif text-[20px] font-bold text-white">
              {footer?.workingHoursTitle}
            </h3>

            <ul className="max-w-[340px] text-[15px]">
              {workingHours.map((item: any, index: number) => (
                <li key={`${item.day}-${index}`}>
                  <div className="flex items-center justify-between gap-4 py-3 text-white/90">
                    <span>{item.day}</span>
                    <span
                      className={
                        String(item.time).toLowerCase() === "closed"
                          ? "text-white/55"
                          : undefined
                      }
                    >
                      {item.time}
                    </span>
                  </div>
                  {index < workingHours.length - 1 ? (
                    <div className="border-b border-dashed border-white/25" />
                  ) : null}
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT stack */}
          <div className="lg:col-span-8 flex flex-col min-w-0">
            {/* 2 — NEWSLETTER (bleeds to viewport right) */}
            <div className="relative py-10 lg:py-12 lg:pl-8 xl:pl-12">
              <div
                aria-hidden
                className="absolute inset-y-0 right-[calc(50%-50vw)] left-[calc(50%-50vw)] lg:left-0 lg:right-[calc(50%-50vw)] -z-10"
                style={{ backgroundColor: FOOTER.newsletter }}
              />

              <div className="relative flex flex-col gap-5 lg:gap-6 xl:flex-row xl:items-center xl:justify-between xl:gap-8">
                <h2 className="max-w-[380px] font-serif text-[22px] sm:text-[24px] lg:text-[26px] font-semibold leading-[1.35] text-white">
                  {footer?.newsletterTitle}
                </h2>

                <form
                  className="flex w-full max-w-[300px] sm:max-w-[320px] shrink-0"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <input
                    type="email"
                    placeholder={footer?.newsletterPlaceholder || "Enter email"}
                    className="h-[52px] min-w-0 flex-1 rounded-l-full border-0 bg-black/25 px-5 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-[#c5a059]/40"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-[52px] shrink-0 items-center gap-2.5 rounded-r-full bg-white pl-5 pr-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#082621] transition-colors hover:bg-[#f5f0e8]"
                  >
                    <span>{footer?.newsletterButton || "Subscribe"}</span>
                    <span className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#c5a059] text-white">
                      <ArrowRight size={14} strokeWidth={2.5} />
                    </span>
                  </button>
                </form>
              </div>
            </div>

            {/* 3 — LINKS / INFO */}
            <div className="relative flex-1 py-12 lg:py-14 lg:pl-8 xl:pl-12">
              <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                <div>
                  <ColumnHeading>{footer?.quickLinksTitle}</ColumnHeading>
                  <ul className="space-y-3 text-[15px] text-white/75">
                    {quickLinks.map((link: any) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className={`transition-colors hover:text-[#c5a059] ${
                            pathname === link.href ? "text-[#c5a059]" : ""
                          }`}
                          onClick={scrollTop}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <ColumnHeading>{footer?.servicesTitle}</ColumnHeading>
                  <ul className="space-y-3 text-[15px] text-white/75">
                    {serviceLinks.map((link: any) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className={`transition-colors hover:text-[#c5a059] ${
                            pathname === link.href ? "text-[#c5a059]" : ""
                          }`}
                          onClick={scrollTop}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <ColumnHeading>{footer?.infoTitle}</ColumnHeading>
                  <div className="space-y-5 text-[14px] leading-relaxed text-white/75">
                    <div className="flex items-start gap-3.5">
                      <span
                        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] text-[#c5a059]"
                        style={{ backgroundColor: FOOTER.iconBox }}
                      >
                        <Phone size={17} strokeWidth={1.75} />
                      </span>
                      <div className="space-y-0.5 pt-0.5">
                        {phones.map((phone: string) => (
                          <p key={phone}>{phone}</p>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <span
                        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] text-[#c5a059]"
                        style={{ backgroundColor: FOOTER.iconBox }}
                      >
                        <Mail size={17} strokeWidth={1.75} />
                      </span>
                      <div className="space-y-0.5 pt-0.5">
                        {emails.map((email: string) => (
                          <p key={email}>{email}</p>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <span
                        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] text-[#c5a059]"
                        style={{ backgroundColor: FOOTER.iconBox }}
                      >
                        <MapPin size={17} strokeWidth={1.75} />
                      </span>
                      <div className="space-y-0.5 pt-0.5">
                        {addressLines.map((line: string) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 border-t border-dashed border-white/20 pt-8 lg:mt-14">
                <div className="flex justify-center">
                  <div className="flex items-center gap-3">
                    {socialLinks.map((link: any) => {
                      const Icon = socialIconMap[link.icon] ?? FaFacebookF;
                      return (
                        <a
                          key={link.platform}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/90 transition-colors hover:bg-[#c5a059] hover:text-white"
                          aria-label={link.platform}
                        >
                          <Icon size={14} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright — same container alignment */}
      <div style={{ backgroundColor: FOOTER.bottom }} className="py-4 text-[13px] text-white/50">
        <div className="ls-container flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p>{footer?.copyright}</p>
          <nav className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            {bottomLinks.map((link: { label: string; href: string }) => (
              <Link
                key={link.label}
                href={link.href}
                className={`transition-colors hover:text-[#c5a059] ${
                  pathname === link.href ? "text-[#c5a059]" : ""
                }`}
                onClick={scrollTop}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
