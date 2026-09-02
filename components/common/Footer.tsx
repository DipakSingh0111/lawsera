"use client";

import Link from "next/link";
import Image from "next/image";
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

  return (
    <footer className="w-full text-white font-sans">
      {/* Main footer */}
      <div className="relative overflow-hidden bg-[#052821]">
        {/* Full-bleed left panel */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[34%] bg-[#153833] lg:block"
        />

        <div className="ls-container relative grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT — logo, tagline, working hours */}
          <div className="bg-[#153833] px-0 py-12 lg:bg-transparent lg:col-span-4 lg:py-16 lg:pr-10 xl:pr-14">
            <div className="relative mb-7 h-[58px] w-[200px]">
              {footer?.logo ? (
                <Image
                  src={footer.logo}
                  alt={footer.logoAlt || "Lawsera"}
                  fill
                  className="object-contain object-left"
                  sizes="200px"
                />
              ) : null}
            </div>

            <p className="mb-10 max-w-[320px] text-[15px] leading-[1.75] text-white/75">
              {footer?.description}
            </p>

            <h3 className="mb-4 font-serif text-[20px] font-bold text-white">
              {footer?.workingHoursTitle}
            </h3>

            <ul className="max-w-[320px] text-[15px]">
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

          {/* RIGHT — newsletter, columns, social */}
          <div className="px-0 py-12 lg:col-span-8 lg:py-16 lg:pl-8 xl:pl-12">
            {/* Newsletter */}
            <div className="mb-12 flex flex-col gap-6 xl:mb-14 xl:flex-row xl:items-center xl:justify-between">
              <h2 className="max-w-[420px] font-serif text-[26px] font-semibold leading-[1.35] text-white sm:text-[28px] lg:text-[30px]">
                {footer?.newsletterTitle}
              </h2>

              <form
                className="flex w-full max-w-[420px] shrink-0"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder={footer?.newsletterPlaceholder || "Enter email"}
                  className="h-[52px] min-w-0 flex-1 rounded-l-full border-0 bg-[#0e3834] px-5 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-[#c5a059]/40"
                />
                <button
                  type="submit"
                  className="inline-flex h-[52px] shrink-0 items-center gap-2.5 rounded-r-full bg-white pl-5 pr-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#052821] transition-colors hover:bg-[#f5f0e8]"
                >
                  <span>{footer?.newsletterButton || "Subscribe"}</span>
                  <span className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#c5a059] text-white">
                    <ArrowRight size={14} strokeWidth={2.5} />
                  </span>
                </button>
              </form>
            </div>

            {/* 3 columns */}
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              <div>
                <ColumnHeading>{footer?.quickLinksTitle}</ColumnHeading>
                <ul className="space-y-3 text-[15px] text-white/75">
                  {quickLinks.map((link: any) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-[#c5a059]"
                        onClick={() => {
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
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
                        className="transition-colors hover:text-[#c5a059]"
                        onClick={() => {
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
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
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#0a2f2a] text-[#c5a059]">
                      <Phone size={17} strokeWidth={1.75} />
                    </span>
                    <div className="space-y-0.5 pt-0.5">
                      {phones.map((phone: string) => (
                        <p key={phone}>{phone}</p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#0a2f2a] text-[#c5a059]">
                      <Mail size={17} strokeWidth={1.75} />
                    </span>
                    <div className="space-y-0.5 pt-0.5">
                      {emails.map((email: string) => (
                        <p key={email}>{email}</p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#0a2f2a] text-[#c5a059]">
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

            {/* Social */}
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
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0e3834]/80 text-white/90 transition-colors hover:bg-[#c5a059] hover:text-white"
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

      {/* Bottom bar */}
      <div className="bg-[#0a1614] py-4 text-[13px] text-white/50">
        <div className="ls-container flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p>{footer?.copyright}</p>
          <nav className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            {bottomLinks.map((link: { label: string; href: string }) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-[#c5a059]"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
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
