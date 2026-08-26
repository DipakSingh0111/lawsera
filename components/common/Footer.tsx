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
      {/* Main block */}
      <div className="relative overflow-hidden bg-[#072825]">
        {/* Full-bleed left panel (matches screenshot) */}
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 hidden w-[34%] bg-[#0e3632] lg:block"
        />

        <div className="ls-container relative grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT — brand + hours */}
          <div className="bg-[#0e3632] lg:bg-transparent lg:col-span-4 py-12 lg:py-16 lg:pr-10">
            <div className="relative mb-7 h-14 w-[180px]">
              {footer?.logo ? (
                <Image
                  src={footer.logo}
                  alt={footer.logoAlt || "Lawsera"}
                  fill
                  className="object-contain object-left"
                  sizes="180px"
                />
              ) : null}
            </div>

            <p className="mb-9 max-w-[300px] text-[15px] leading-[1.8] text-white/70">
              {footer?.description}
            </p>

            <h3 className="mb-3 font-serif text-[20px] font-semibold text-[#cda872]">
              {footer?.workingHoursTitle}
            </h3>

            <ul className="max-w-[300px] text-[15px]">
              {workingHours.map((item: any, index: number) => (
                <li key={`${item.day}-${index}`}>
                  <div className="flex items-center justify-between gap-4 py-[11px] text-white/90">
                    <span>{item.day}</span>
                    <span
                      className={
                        String(item.time).toLowerCase() === "closed"
                          ? "text-white/50"
                          : undefined
                      }
                    >
                      {item.time}
                    </span>
                  </div>
                  {index < workingHours.length - 1 ? (
                    <div className="border-b border-dashed border-white/20" />
                  ) : null}
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT — newsletter + columns + social */}
          <div className="lg:col-span-8 py-12 lg:py-16 lg:pl-8 xl:pl-12">
            {/* Newsletter */}
            <div className="mb-12 flex flex-col justify-between gap-5 lg:mb-14 xl:flex-row xl:items-center">
              <h2 className="max-w-[400px] font-serif text-[26px] font-semibold leading-[1.3] sm:text-[28px] lg:text-[30px]">
                {footer?.newsletterTitle}
              </h2>

              <form
                className="flex w-full max-w-[400px]"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder={footer?.newsletterPlaceholder || "Enter email"}
                  className="h-[50px] min-w-0 flex-1 rounded-l-full border-0 bg-[#0c3531] px-5 text-[14px] text-white placeholder:text-white/45 focus:outline-none focus:ring-1 focus:ring-[#cda872]/50"
                />
                <button
                  type="submit"
                  className="inline-flex h-[50px] shrink-0 items-center gap-2.5 rounded-r-full bg-white px-5 text-[12px] font-bold uppercase tracking-wide text-[#072825] transition-colors hover:bg-[#cda872] hover:text-white"
                >
                  <span>{footer?.newsletterButton || "Subscribe"}</span>
                  <span className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#cda872] text-white">
                    <ArrowRight size={11} strokeWidth={2.75} />
                  </span>
                </button>
              </form>
            </div>

            {/* 3 columns */}
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              <div>
                <h3 className="mb-5 inline-block border-b-2 border-[#cda872] pb-[6px] font-serif text-[20px] font-semibold lg:text-[22px]">
                  {footer?.quickLinksTitle}
                </h3>
                <ul className="space-y-3.5 text-[15px] text-white/75">
                  {quickLinks.map((link: any) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-[#cda872]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-5 inline-block border-b-2 border-[#cda872] pb-[6px] font-serif text-[20px] font-semibold lg:text-[22px]">
                  {footer?.servicesTitle}
                </h3>
                <ul className="space-y-3.5 text-[15px] text-white/75">
                  {serviceLinks.map((link: any) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-[#cda872]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-5 inline-block border-b-2 border-[#cda872] pb-[6px] font-serif text-[20px] font-semibold lg:text-[22px]">
                  {footer?.infoTitle}
                </h3>
                <div className="space-y-5 text-[14px] text-white/75">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0c3531] text-[#cda872]">
                      <Phone size={16} strokeWidth={1.75} />
                    </span>
                    <div className="space-y-0.5 pt-0.5 leading-relaxed">
                      {phones.map((phone: string) => (
                        <p key={phone}>{phone}</p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0c3531] text-[#cda872]">
                      <Mail size={16} strokeWidth={1.75} />
                    </span>
                    <div className="space-y-0.5 pt-0.5 leading-relaxed">
                      {emails.map((email: string) => (
                        <p key={email}>{email}</p>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#0c3531] text-[#cda872]">
                      <MapPin size={16} strokeWidth={1.75} />
                    </span>
                    <div className="space-y-0.5 pt-0.5 leading-relaxed">
                      {addressLines.map((line: string) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="mt-12 flex justify-center border-t border-dashed border-white/20 pt-8">
              <div className="flex items-center gap-3">
                {socialLinks.map((link: any) => {
                  const Icon = socialIconMap[link.icon] ?? FaFacebookF;
                  return (
                    <a
                      key={link.platform}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0c3531] text-white/85 transition-colors hover:bg-[#cda872] hover:text-white"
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

      {/* Bottom bar */}
      <div className="bg-[#050f0e] py-[14px] text-[12px] text-white/55">
        <div className="ls-container flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p>{footer?.copyright}</p>
          <nav className="flex flex-wrap items-center justify-center gap-5 sm:gap-7">
            {bottomLinks.map((link: { label: string; href: string }) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-[#cda872]"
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
