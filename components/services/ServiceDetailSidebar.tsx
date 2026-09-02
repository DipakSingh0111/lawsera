"use client";

import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import {
  site,
  type SectionProps,
  type ServicesData,
  type ServiceItem,
} from "@/data";

export default function ServiceDetailSidebar({
  data,
  currentSlug,
  onSelectService,
}: SectionProps<ServicesData> & {
  currentSlug?: string;
  onSelectService?: (service: ServiceItem) => void;
} = {}) {
  const services = data || site.services;
  const contact = site.contact;
  const widget = site.ui.contactWidget;
  const labels = services.labels;

  return (
    <div className="w-full space-y-10">
      <div className="bg-[#fcfbf9] rounded-xl p-8">
        <h3 className="text-xl md:text-2xl font-serif font-bold text-[#0a2f2c] mb-6">
          {labels?.categories || widget.categories}
        </h3>
        <ul className="space-y-4">
          {services.items.map((srv) => {
            const isActive = currentSlug === srv.slug;
            return (
              <li key={srv.id}>
                <button
                  type="button"
                  onClick={() => onSelectService?.(srv as ServiceItem)}
                  className={`w-full flex items-center justify-between px-5 py-4 rounded transition-all group text-left ${
                    isActive
                      ? "bg-[#0a2f2c] text-white shadow-md"
                      : "bg-white text-gray-500 hover:shadow-md"
                  }`}
                >
                  <span
                    className={`font-medium text-[15px] transition-colors ${
                      isActive
                        ? "text-white"
                        : "group-hover:text-[#cda872]"
                    }`}
                  >
                    {srv.title}
                  </span>
                  <ArrowRight
                    size={18}
                    className={`transition-colors ${
                      isActive
                        ? "text-[#cda872]"
                        : "text-gray-400 group-hover:text-[#cda872]"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="bg-[#1f3f3c] rounded-xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#2a4d49] rounded-bl-full opacity-50 z-0" />
        <div className="absolute bottom-[-20px] left-[-20px] w-24 h-24 bg-[#193330] rounded-full z-0" />

        <div className="relative z-10">
          <h3 className="text-2xl font-serif font-bold text-white mb-3">
            {widget.needHelp}
          </h3>
          <p className="text-gray-300 text-[14px] mb-8">{widget.needHelpDesc}</p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-gray-500/50 flex items-center justify-center shrink-0">
                <Phone size={18} className="text-white" />
              </div>
              <div>
                <p className="text-[13px] text-gray-300 mb-0.5">{widget.callUs}</p>
                <a
                  href={`tel:${contact.phones[0].replace(/[^0-9+]/g, "")}`}
                  className="text-white font-bold text-[15px] hover:text-[#cda872] transition-colors"
                >
                  {contact.phones[0]}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-gray-500/50 flex items-center justify-center shrink-0">
                <Mail size={18} className="text-white" />
              </div>
              <div>
                <p className="text-[13px] text-gray-300 mb-0.5">{widget.mailUs}</p>
                <a
                  href={`mailto:${contact.emails[0]}`}
                  className="text-white font-bold text-[15px] hover:text-[#cda872] transition-colors line-clamp-1"
                >
                  {contact.emails[0]}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-gray-500/50 flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-white" />
              </div>
              <div>
                <p className="text-[13px] text-gray-300 mb-0.5">
                  {widget.officeAddress}
                </p>
                <p className="text-white font-bold text-[15px] leading-snug">
                  {contact.addressLines[0]}
                  <br />
                  {contact.addressLines[1]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
