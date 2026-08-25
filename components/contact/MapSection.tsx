"use client";

import { Landmark } from "lucide-react";
import lawseraData from "@/data/lawsera.json";

export default function MapSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left Text */}
      <div className="lg:col-span-4">
        <div className="flex flex-col gap-1.5 mb-2">
          <span className="ls-tagline text-ink">{lawseraData.contact.labels?.visitOurOffice}</span>
          <div className="flex items-center w-20">
            <span className="flex-1 h-[1.5px] bg-[#0f2a24]"></span>
            <div className="w-1.5 h-1.5 mx-1 bg-[#0f2a24] rotate-45"></div>
            <span className="flex-1 h-[1.5px] bg-[#0f2a24]"></span>
          </div>
        </div>

        <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#0f2a24]">{lawseraData.contact.labels?.weLoveTo}<br />
          <span className="text-[#c59a63] italic font-normal">{lawseraData.contact.labels?.meetYou}</span>
        </h3>

        <p className="text-gray-500 text-xs sm:text-base font-light leading-relaxed mt-3 max-w-sm">
          Our office is conveniently located in the heart of the city. Stop by
          or schedule an appointment at your convenience.
        </p>
      </div>

      {/* Right Map Image with Badge Overlay */}
      <div className="lg:col-span-8 relative rounded-3xl overflow-hidden border border-gray-200 shadow-md h-[260px] sm:h-[300px]">
        {/* Google Map Embed / Background */}
        <iframe
          title="Office Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.6175432726105!2d-73.9856644!3d40.7484405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
          className="w-full h-full border-0 grayscale opacity-85"
          loading="lazy"
        />

        {/* Floating Address Card */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0f2a24] text-white p-4 rounded-2xl shadow-2xl flex items-center gap-3.5 border border-[#c59a63]/30 max-w-xs w-full">
          <div className="w-10 h-10 rounded-xl bg-[#183a32] text-[#c59a63] flex items-center justify-center shrink-0 border border-[#c59a63]/20">
            <Landmark size={20} />
          </div>
          <div>
            <h5 className="text-xs font-serif font-bold text-white">
              Lawsera & Associates
            </h5>
            <p className="text-[10px] text-gray-300 font-light mt-0.5">
              123 Justice Way, Suite 500 <br /> New York, NY 10001, USA
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
