"use client";

import Link from "next/link";
import lawseraData from "@/data/lawsera.json";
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
import { footer, contact, social } from "@/data";

const socialIconMap: Record<string, IconType> = {
  facebook: FaFacebookF,
  twitter: FaXTwitter,
  linkedin: FaLinkedinIn,
  behance: FaBehance,
  instagram: FaInstagram,
  pinterest: FaPinterestP,
};

export default function Footer() {
  return (
    <footer className="w-full text-white font-sans">
      {/* Top Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#052c28]">
        {/* Left Column: Brand & Working Hours */}
        <div className="lg:col-span-4 bg-[#193a36] p-8 lg:p-12 flex flex-col justify-between">
          <div>
            {/* Logo */}
            <div className="relative w-52 h-16 mb-6">
              <Image
                src={footer.logo}
                alt={footer.logoAlt}
                fill
                className="object-contain object-left"
              />
            </div>

            {/* Subtext */}
            <p className="text-gray-300 text-base leading-relaxed mb-8">
              {footer.description}
            </p>

            {/* Working Hours */}
            <h3 className="text-lg font-bold font-serif mb-4 text-white">
              {footer.workingHoursTitle}
            </h3>

            <div className="space-y-3 text-base">
              {footer.workingHours.map((item, index) => (
                <div key={item.day}>
                  <div className="flex justify-between items-center text-gray-200">
                    <span>{item.day}</span>
                    <span
                      className={
                        item.time.toLowerCase() === "closed"
                          ? "text-gray-300"
                          : undefined
                      }
                    >
                      {item.time}
                    </span>
                  </div>
                  {index < footer.workingHours.length - 1 && (
                    <div className="border-b border-dashed border-gray-600/60 my-2"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Newsletter & Main Links */}
        <div className="lg:col-span-8 p-8 lg:p-12 flex flex-col justify-between">
          {/* Top Row: Newsletter Subscription */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-12">
            <h2 className="text-2xl lg:text-3xl font-bold font-serif max-w-sm leading-snug">
              {footer.newsletterTitle}
            </h2>

            <div className="flex items-center w-full lg:w-auto">
              <input
                type="email"
                placeholder={footer.newsletterPlaceholder}
                className="bg-[#1a3d39] text-base text-white placeholder-gray-400 px-5 py-3.5 rounded-l-full focus:outline-none w-full lg:w-64 border border-transparent focus:border-[#cda872]"
              />
              <button
                type="button"
                className="bg-white text-[#052c28] text-xs font-bold px-6 py-3.5 rounded-r-full flex items-center gap-2 hover:bg-[#cda872] hover:text-white transition-all uppercase tracking-wider flex-shrink-0"
              >
                {footer.newsletterButton}
                <span className="bg-[#d8a45f] text-white p-1 rounded-full">
                  <ArrowRight size={12} />
                </span>
              </button>
            </div>
          </div>

          {/* Middle Row: Links Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-4 pb-8">
            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold font-serif mb-6 relative inline-block underline decoration-[#cda872] decoration-2 underline-offset-8">
                {footer.quickLinksTitle}
              </h3>
              <ul className="space-y-3 text-base text-gray-300">
                {footer.quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-[#cda872] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Services */}
            <div>
              <h3 className="text-xl font-bold font-serif mb-6 relative inline-block underline decoration-[#cda872] decoration-2 underline-offset-8">
                {footer.servicesTitle}
              </h3>
              <ul className="space-y-3 text-base text-gray-300">
                {footer.serviceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-[#cda872] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Official Info */}
            <div>
              <h3 className="text-xl font-bold font-serif mb-6 relative inline-block underline decoration-[#cda872] decoration-2 underline-offset-8">
                {footer.infoTitle}
              </h3>
              <div className="space-y-4 text-base text-gray-300">
                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="bg-[#123935] p-2.5 rounded text-[#cda872] mt-0.5">
                    <Phone size={16} />
                  </div>
                  <div>
                    {contact.phones.map((phone, i) => (
                      <p key={`phone-${i}`}>{phone}</p>
                    ))}
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="bg-[#123935] p-2.5 rounded text-[#cda872] mt-0.5">
                    <Mail size={16} />
                  </div>
                  <div>
                    {contact.emails.map((email, i) => (
                      <p key={`email-${i}`}>{email}</p>
                    ))}
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="bg-[#123935] p-2.5 rounded text-[#cda872] mt-0.5">
                    <MapPin size={16} />
                  </div>
                  <div>
                    {contact.addressLines.map((line, i) => (
                      <p key={`address-${i}`}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Icons Section */}
          <div className="pt-8 border-t border-dashed border-gray-700/60 flex justify-center">
            <div className="flex items-center gap-3">
              {social.links.map((link) => {
                const Icon = socialIconMap[link.icon] ?? FaFacebookF;
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-[#163834] hover:bg-[#cda872] flex items-center justify-center text-gray-300 hover:text-white transition-colors"
                    aria-label={link.platform}
                  >
                    <Icon size={13} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#121817] text-xs text-gray-400 py-4 px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>{footer.copyright}</p>
          <div className="flex items-center gap-6 flex-wrap justify-center">
            <Link
              href="/support"
              className="hover:text-white transition-colors"
            >
              Support
            </Link>
            <Link
              href="/terms"
              className="hover:text-white transition-colors"
            >
              {lawseraData.ui.footerLinks.termsConditions}
            </Link>
            <Link
              href="/privacy"
              className="hover:text-white transition-colors"
            >
              {lawseraData.ui.footerLinks.privacyPolicy}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
