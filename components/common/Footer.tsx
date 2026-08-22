"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaLinkedinIn,
} from "react-icons/fa6";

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
                src="/images/logo.png"
                alt="Lawsera Logo"
                fill
                className="object-contain object-left"
              />
            </div>

            {/* Subtext */}
            <p className="text-gray-300 text-sm leading-relaxed mb-8">
              Secure other greater pleasures, or else he endures pains to avoid
              worse pains selection
            </p>

            {/* Working Hours */}
            <h3 className="text-lg font-bold font-serif mb-4 text-white">
              Working Hours:
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center text-gray-200">
                <span>Mon - Fri</span>
                <span>9:00 AM - 5:00 PM</span>
              </div>
              <div className="border-b border-dashed border-gray-600/60 my-2"></div>

              <div className="flex justify-between items-center text-gray-200">
                <span>Saturday</span>
                <span>8:00 AM - 6:00 PM</span>
              </div>
              <div className="border-b border-dashed border-gray-600/60 my-2"></div>

              <div className="flex justify-between items-center text-gray-200">
                <span>Sunday</span>
                <span className="text-gray-300">Closed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Newsletter & Main Links */}
        <div className="lg:col-span-8 p-8 lg:p-12 flex flex-col justify-between">
          {/* Top Row: Newsletter Subscription */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-12">
            <h2 className="text-2xl lg:text-3xl font-bold font-serif max-w-sm leading-snug">
              Subscribe To Our Newsletter To Get Latest Update
            </h2>

            <div className="flex items-center w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter email"
                className="bg-[#1a3d39] text-sm text-white placeholder-gray-400 px-5 py-3.5 rounded-l-full focus:outline-none w-full lg:w-64 border border-transparent focus:border-[#cda872]"
              />
              <button
                type="button"
                className="bg-white text-[#052c28] text-xs font-bold px-6 py-3.5 rounded-r-full flex items-center gap-2 hover:bg-[#cda872] hover:text-white transition-all uppercase tracking-wider flex-shrink-0"
              >
                Subscribe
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
                Quick Links
              </h3>
              <ul className="space-y-3 text-sm text-gray-300">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-[#cda872] transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/case"
                    className="hover:text-[#cda872] transition-colors"
                  >
                    Case
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faqs"
                    className="hover:text-[#cda872] transition-colors"
                  >
                    Help & FAQs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="hover:text-[#cda872] transition-colors"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-[#cda872] transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Our Services */}
            <div>
              <h3 className="text-xl font-bold font-serif mb-6 relative inline-block underline decoration-[#cda872] decoration-2 underline-offset-8">
                Our Services
              </h3>
              <ul className="space-y-3 text-sm text-gray-300">
                <li>
                  <Link
                    href="/services/business-law"
                    className="hover:text-[#cda872] transition-colors"
                  >
                    Business Law
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/family-law"
                    className="hover:text-[#cda872] transition-colors"
                  >
                    Family Law
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/insurance-defence"
                    className="hover:text-[#cda872] transition-colors"
                  >
                    Insurance Defence
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/industrial-law"
                    className="hover:text-[#cda872] transition-colors"
                  >
                    Industrial Law
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/criminal-law"
                    className="hover:text-[#cda872] transition-colors"
                  >
                    Criminal Law
                  </Link>
                </li>
              </ul>
            </div>

            {/* Official Info */}
            <div>
              <h3 className="text-xl font-bold font-serif mb-6 relative inline-block underline decoration-[#cda872] decoration-2 underline-offset-8">
                Official Info
              </h3>
              <div className="space-y-4 text-sm text-gray-300">
                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="bg-[#123935] p-2.5 rounded text-[#cda872] mt-0.5">
                    <Phone size={16} />
                  </div>
                  <div>
                    <p>(88) 574 7546 027</p>
                    <p>(88) 574 7546 027</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="bg-[#123935] p-2.5 rounded text-[#cda872] mt-0.5">
                    <Mail size={16} />
                  </div>
                  <div>
                    <p>example@gmail.com</p>
                    <p>example@gmail.com</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="bg-[#123935] p-2.5 rounded text-[#cda872] mt-0.5">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p>4517 Washington Ave.</p>
                    <p>Manchester, 95</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Icons Section */}
          <div className="pt-8 border-t border-dashed border-gray-700/60 flex justify-center">
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#163834] hover:bg-[#cda872] flex items-center justify-center text-gray-300 hover:text-white transition-colors"
              >
                <FaFacebookF size={13} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#163834] hover:bg-[#cda872] flex items-center justify-center text-gray-300 hover:text-white transition-colors"
              >
                <FaInstagram size={14} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#163834] hover:bg-[#cda872] flex items-center justify-center text-gray-300 hover:text-white transition-colors"
              >
                <FaPinterestP size={13} />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#163834] hover:bg-[#cda872] flex items-center justify-center text-gray-300 hover:text-white transition-colors"
              >
                <FaLinkedinIn size={13} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#121817] text-xs text-gray-400 py-4 px-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>
            Copyright © 2026 by{" "}
            <span className="text-[#cda872] font-semibold">Lawsera</span> All
            Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/support"
              className="hover:text-white transition-colors"
            >
              Support
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms and Condition
            </Link>
            <Link
              href="/privacy"
              className="hover:text-white transition-colors"
            >
              Privacy and Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
