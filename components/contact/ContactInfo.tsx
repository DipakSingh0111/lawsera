"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { site } from "@/data";

export default function ContactInfo() {
  const contact = site.contact;
  const labels = contact.labels;

  return (
    <div className="flex flex-col h-full">
      <div>
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[2px] bg-[#c59a63] shrink-0" />
          <span className="text-[12px] sm:text-[13px] font-bold tracking-[0.18em] uppercase text-[#0f2a24]">
            {labels.getInTouch}
          </span>
        </div>

        <h2 className="text-[34px] sm:text-[44px] lg:text-[48px] font-serif font-bold text-[#0f2a24] tracking-tight leading-[1.15]">
          {labels.letsDiscuss}
          <br />
          <span className="text-[#c59a63]">{labels.yourCase}</span>
        </h2>

        <p className="text-gray-500 text-[14px] sm:text-[15px] font-light leading-relaxed mt-5 max-w-md">
          {labels.fillOutForm}
        </p>
      </div>

      <div className="space-y-7 mt-10 sm:mt-12">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full border border-[#c59a63]/55 flex items-center justify-center text-[#c59a63] shrink-0">
            <MapPin size={22} strokeWidth={1.5} />
          </div>
          <div className="pt-1">
            <h4 className="text-[15px] font-sans font-bold text-[#111111] mb-1.5">
              {labels.ourOffice}
            </h4>
            <p className="text-[13px] sm:text-[14px] text-gray-500 font-light leading-relaxed">
              {contact.addressLines.join(", ")}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full border border-[#c59a63]/55 flex items-center justify-center text-[#c59a63] shrink-0">
            <Phone size={22} strokeWidth={1.5} />
          </div>
          <div className="pt-1">
            <h4 className="text-[15px] font-sans font-bold text-[#111111] mb-1.5">
              {site.ui.contactWidget.callUs}
            </h4>
            <p className="text-[13px] sm:text-[14px] text-gray-500 font-light leading-relaxed">
              {contact.phones.map((phone) => (
                <span key={phone} className="block">
                  {phone}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full border border-[#c59a63]/55 flex items-center justify-center text-[#c59a63] shrink-0">
            <Mail size={22} strokeWidth={1.5} />
          </div>
          <div className="pt-1">
            <h4 className="text-[15px] font-sans font-bold text-[#111111] mb-1.5">
              {site.ui.contactWidget.mailUs}
            </h4>
            <p className="text-[13px] sm:text-[14px] text-gray-500 font-light leading-relaxed">
              {contact.emails.map((email) => (
                <span key={email} className="block">
                  {email}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full border border-[#c59a63]/55 flex items-center justify-center text-[#c59a63] shrink-0">
            <Clock size={22} strokeWidth={1.5} />
          </div>
          <div className="pt-1">
            <h4 className="text-[15px] font-sans font-bold text-[#111111] mb-1.5">
              {labels.officeHours}
            </h4>
            <p className="text-[13px] sm:text-[14px] text-gray-500 font-light leading-relaxed">
              {contact.officeHours.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
