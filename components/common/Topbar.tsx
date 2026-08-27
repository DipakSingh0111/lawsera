"use client";

import { Phone, Headset, Clock } from "lucide-react";
import {
  FaFacebookF,
  FaXTwitter,
  FaLinkedinIn,
  FaBehance,
  FaInstagram,
  FaPinterestP,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import { site, SectionProps, ContactData } from "@/data";

const socialIconMap: Record<string, IconType> = {
  facebook: FaFacebookF,
  twitter: FaXTwitter,
  linkedin: FaLinkedinIn,
  behance: FaBehance,
  instagram: FaInstagram,
  pinterest: FaPinterestP,
};

export default function Topbar({
  data,
}: SectionProps<ContactData> = {}) {
  const social = site.social;
  const contact = data || site.contact;

  return (
    <div className="w-full bg-[#f1f5f5] border-b border-[#0d3b38] text-[#0d3b38] py-2 text-[11px] lg:text-sm font-sans">
      <div className="ls-container flex flex-col md:flex-row justify-center md:justify-between items-center gap-2 md:gap-3">
        <div className="flex flex-wrap items-center gap-3 lg:gap-5 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-6 h-6 lg:w-7 lg:h-7 rounded-full bg-[#0d3b38] text-[#cda872] flex items-center justify-center shrink-0">
              <Phone size={12} className="fill-current" />
            </div>
            <span className="truncate">
              {contact.phoneLabel}{" "}
              <strong className="font-semibold">{contact.phoneNumber}</strong>
            </span>
          </div>

          <span className="text-[#b0c2c0] hidden lg:inline">|</span>

          <div className="hidden lg:flex items-center gap-2">
            <Headset size={16} className="text-[#cda872] shrink-0" />
            <span>{contact.consultation}</span>
          </div>

          <span className="text-[#b0c2c0] hidden lg:inline">|</span>

          <div className="hidden lg:flex items-center gap-2">
            <Clock size={16} className="text-[#cda872] shrink-0" />
            <span>{contact.availability}</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <span className="font-semibold tracking-wider text-[10px] lg:text-xs uppercase">
            {social.label}
          </span>
          <span className="text-[#b0c2c0]">|</span>
          <div className="flex items-center gap-3 lg:gap-4">
            {social.links.map((link) => {
              const Icon = socialIconMap[link.icon] ?? FaFacebookF;
              return (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#cda872] transition-colors"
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
  );
}
