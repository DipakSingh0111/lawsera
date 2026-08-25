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
import { contact, social } from "@/data";

const socialIconMap: Record<string, IconType> = {
  facebook: FaFacebookF,
  twitter: FaXTwitter,
  linkedin: FaLinkedinIn,
  behance: FaBehance,
  instagram: FaInstagram,
  pinterest: FaPinterestP,
};

export default function Topbar() {
  return (
    <div className="w-full bg-[#f1f5f5] border-b border-[#0d3b38] text-[#0d3b38] px-4 md:px-10 py-2.5 text-xs md:text-base font-sans">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
        {/* Left Section */}
        <div className="flex flex-wrap items-center gap-3 md:gap-5">
          {/* Phone */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#0d3b38] text-[#cda872] flex items-center justify-center text-xs">
              <Phone size={13} className="fill-current" />
            </div>
            <span>
              {contact.phoneLabel}{" "}
              <strong className="font-semibold">{contact.phoneNumber}</strong>
            </span>
          </div>

          <span className="text-[#b0c2c0] hidden sm:inline">|</span>

          {/* Consultation */}
          <div className="flex items-center gap-2">
            <Headset size={18} className="text-[#cda872]" />
            <span>{contact.consultation}</span>
          </div>

          <span className="text-[#b0c2c0] hidden sm:inline">|</span>

          {/* Availability */}
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-[#cda872]" />
            <span>{contact.availability}</span>
          </div>
        </div>

        {/* Right Section - Social Links */}
        <div className="flex items-center gap-3">
          <span className="font-semibold tracking-wider text-xs">
            {social.label}
          </span>
          <span className="text-[#b0c2c0]">|</span>

          <div className="flex items-center gap-4">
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
                  <Icon size={14} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
