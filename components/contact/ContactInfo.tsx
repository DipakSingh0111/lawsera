"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactInfo() {
  return (
    <div className="flex flex-col justify-between h-full">
      {/* Title */}
      <div>
        <div className="flex flex-col gap-1.5 mb-2">
          <span className="text-[11px] font-bold tracking-[0.2em] text-[#0f2a24] uppercase">
            GET IN TOUCH
          </span>
          <div className="flex items-center w-16">
            <span className="flex-1 h-[1.5px] bg-[#0f2a24]"></span>
            <div className="w-1.5 h-1.5 mx-1 bg-[#0f2a24] rotate-45"></div>
            <span className="flex-1 h-[1.5px] bg-[#0f2a24]"></span>
          </div>
        </div>

        <h2 className="text-4xl sm:text-5xl font-serif font-bold text-[#0f2a24] tracking-tight">
          Let’s Discuss <br />
          <span className="text-[#c59a63] italic font-normal">Your Case</span>
        </h2>

        <p className="text-gray-500 text-xs sm:text-base font-light leading-relaxed mt-4 max-w-sm">
          Fill out the form, and our team will get back to you as soon as
          possible.
        </p>
      </div>

      {/* Info List */}
      <div className="space-y-6 mt-8 sm:mt-12">
        {/* Office */}
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-[#f5efe6] border border-[#c59a63]/30 flex items-center justify-center text-[#c59a63] shrink-0">
            <MapPin size={18} />
          </div>
          <div>
            <h4 className="text-base font-serif font-bold text-[#111111]">
              Our Office
            </h4>
            <p className="text-xs text-gray-500 font-light mt-0.5">
              123 Justice Way, Suite 500 <br /> New York, NY 10001, USA
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-[#f5efe6] border border-[#c59a63]/30 flex items-center justify-center text-[#c59a63] shrink-0">
            <Phone size={18} />
          </div>
          <div>
            <h4 className="text-base font-serif font-bold text-[#111111]">
              Call Us
            </h4>
            <p className="text-xs text-gray-500 font-light mt-0.5">
              (123) 456-7890
            </p>
            <p className="text-xs text-gray-500 font-light">(123) 987-6543</p>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-[#f5efe6] border border-[#c59a63]/30 flex items-center justify-center text-[#c59a63] shrink-0">
            <Mail size={18} />
          </div>
          <div>
            <h4 className="text-base font-serif font-bold text-[#111111]">
              Email Us
            </h4>
            <p className="text-xs text-gray-500 font-light mt-0.5">
              info@lawsera.com
            </p>
            <p className="text-xs text-gray-500 font-light">
              support@lawsera.com
            </p>
          </div>
        </div>

        {/* Office Hours */}
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-[#f5efe6] border border-[#c59a63]/30 flex items-center justify-center text-[#c59a63] shrink-0">
            <Clock size={18} />
          </div>
          <div>
            <h4 className="text-base font-serif font-bold text-[#111111]">
              Office Hours
            </h4>
            <p className="text-xs text-gray-500 font-light mt-0.5">
              Monday - Friday: 9:00 AM - 6:00 PM
            </p>
            <p className="text-xs text-gray-500 font-light">
              Saturday - Sunday: Closed
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
