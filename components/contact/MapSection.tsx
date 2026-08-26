"use client";

import { Landmark } from "lucide-react";
import { site } from "@/data";

export default function MapSection() {
  const contact = site.contact;
  const labels = contact.labels;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <div className="lg:col-span-4">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[2px] bg-[#c59a63] shrink-0" />
          <span className="text-[12px] sm:text-[13px] font-bold tracking-[0.18em] uppercase text-[#0f2a24]">
            {labels.visitOurOffice}
          </span>
        </div>

        <h3 className="text-[32px] sm:text-[40px] font-serif font-bold text-[#0f2a24] leading-[1.15]">
          {labels.weLoveTo}
          <br />
          <span className="text-[#c59a63]">{labels.meetYou}</span>
        </h3>

        <p className="text-gray-500 text-[14px] sm:text-[15px] font-light leading-relaxed mt-5 max-w-sm">
          {labels.officeConvenientlyLocated}
        </p>
      </div>

      <div className="lg:col-span-8 relative rounded-2xl overflow-hidden border border-gray-200 shadow-md h-[240px] sm:h-[300px] lg:h-[340px]">
        <iframe
          title="Office Location Map"
          src={contact.mapEmbedUrl}
          className="w-full h-full border-0 grayscale-[20%]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        <div className="absolute bottom-3 left-3 right-3 sm:left-1/2 sm:right-auto sm:bottom-auto sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 bg-[#0f2a24] text-white p-3 sm:p-4 rounded-xl shadow-2xl flex items-center gap-3 border border-[#cda872]/25 max-w-none sm:max-w-[300px] w-auto sm:w-[calc(100%-2rem)]">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg border border-[#cda872]/40 text-[#cda872] flex items-center justify-center shrink-0">
            <Landmark size={18} strokeWidth={1.5} />
          </div>
          <div className="min-w-0">
            <h5 className="text-sm font-serif font-bold text-[#cda872] truncate">
              {contact.firmName}
            </h5>
            <p className="text-[11px] text-gray-300 font-light mt-1 leading-relaxed line-clamp-2">
              {contact.addressLines.join(", ")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
