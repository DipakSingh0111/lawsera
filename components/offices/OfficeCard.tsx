"use client";

import Image from "next/image";
import lawseraData from "@/data/lawsera.json";
import Link from "next/link";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import type { OfficeLocation } from "@/data";

interface OfficeCardProps {
  office: OfficeLocation;
}

export default function OfficeCard({ office }: OfficeCardProps) {
  return (
    <div className="bg-white border border-gray-100 shadow-sm rounded-md overflow-hidden flex flex-col sm:flex-row group hover:shadow-md transition-shadow duration-300">
      
      {/* Left Image */}
      <div className="w-full sm:w-[45%] h-[240px] sm:h-auto relative shrink-0">
        <Image
          src={office.image}
          alt={office.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Right Content */}
      <div className="flex-1 p-6 sm:p-8 flex flex-col justify-center">
        
        {/* Map Pin and City Name */}
        <div className="flex items-center gap-1.5 text-[#cda872] mb-3">
          <MapPin size={14} className="fill-current" />
          <span className="ls-tagline">
            {office.city}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-[22px] font-serif font-bold text-[#0a2f2c] mb-4">
          {office.title}
        </h3>

        {/* Address */}
        <p className="text-gray-600 text-[13px] font-medium leading-relaxed whitespace-pre-line mb-5 pb-5 border-b border-gray-100">
          {office.address}
        </p>

        {/* Contact Info */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3 text-gray-700 text-[13px] font-medium">
            <div className="w-6 h-6 rounded-full bg-[#0a2f2c] text-white flex items-center justify-center shrink-0">
              <Phone size={11} className="fill-current" />
            </div>
            {office.phone}
          </div>
          <div className="flex items-center gap-3 text-gray-700 text-[13px] font-medium">
            <div className="w-6 h-6 rounded-full bg-[#0a2f2c] text-white flex items-center justify-center shrink-0">
              <Mail size={11} className="fill-current" />
            </div>
            {office.email}
          </div>
        </div>

        {/* Action Button */}
        <div>
          <Link
            href={`https://maps.google.com/?q=${encodeURIComponent(office.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 border border-[#cda872] text-[#cda872] text-[11px] font-bold uppercase tracking-wider rounded-sm hover:bg-[#cda872] hover:text-white transition-colors"
          >{lawseraData.ui.buttons.viewDirections.toUpperCase()}<ArrowRight size={14} />
          </Link>
        </div>

      </div>
    </div>
  );
}
