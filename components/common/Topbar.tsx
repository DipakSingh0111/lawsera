"use client";

import { Phone, Headset, Clock } from "lucide-react";
import {
  FaFacebookF,
  FaXTwitter,
  FaLinkedinIn,
  FaBehance,
} from "react-icons/fa6";
import topBarData from "../../data/lawsera.json";

export default function Topbar() {
  return (
    <div className="w-full bg-[#f1f5f5] border-t-4 border-b border-[#0d3b38] text-[#0d3b38] px-4 md:px-10 py-2.5 text-xs md:text-sm font-sans">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
        {/* Left Section */}
        <div className="flex flex-wrap items-center gap-3 md:gap-5">
          {/* Phone */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#0d3b38] text-[#cda872] flex items-center justify-center text-xs">
              <Phone size={13} className="fill-current" />
            </div>
            <span>
              {topBarData.contact.phoneLabel}{" "}
              <strong className="font-semibold">
                {topBarData.contact.phoneNumber}
              </strong>
            </span>
          </div>

          <span className="text-[#b0c2c0] hidden sm:inline">|</span>

          {/* Consultation */}
          <div className="flex items-center gap-2">
            <Headset size={18} className="text-[#cda872]" />
            <span>{topBarData.contact.consultation}</span>
          </div>

          <span className="text-[#b0c2c0] hidden sm:inline">|</span>

          {/* Availability */}
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-[#cda872]" />
            <span>{topBarData.contact.availability}</span>
          </div>
        </div>

        {/* Right Section - Social Links */}
        <div className="flex items-center gap-3">
          <span className="font-semibold tracking-wider text-xs">
            {topBarData.social.label}
          </span>
          <span className="text-[#b0c2c0]">|</span>

          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[#cda872] transition-colors">
              <FaFacebookF size={14} />
            </a>
            <a href="#" className="hover:text-[#cda872] transition-colors">
              <FaXTwitter size={14} />
            </a>
            <a href="#" className="hover:text-[#cda872] transition-colors">
              <FaLinkedinIn size={15} />
            </a>
            <a href="#" className="hover:text-[#cda872] transition-colors">
              <FaBehance size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
