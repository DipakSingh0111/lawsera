"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scale,
  Phone,
  Mail,
  MapPin,
  Shield,
  Calendar,
  ArrowRight,
  Plus,
  Minus,
} from "lucide-react";
import { site } from "@/data";

export default function FaqSection() {
  const faq = site.faq;
  const contact = site.contact;
  const widget = site.ui.contactWidget;
  const [openId, setOpenId] = useState<number | null>(faq.items[0]?.id ?? null);

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="w-full bg-white py-16 lg:py-24 font-sans overflow-hidden">
      <div className="ls-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-4 bg-[#0f2a24] text-white rounded-3xl p-7 sm:p-9 shadow-xl flex flex-col justify-between"
        >
          <div>
            <div className="flex flex-col items-center text-center pb-8 border-b border-white/10">
              <div className="text-[#c59a63] mb-4">
                <Scale size={42} strokeWidth={1.3} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-white tracking-tight">
                {faq.helpCard.title}
              </h3>
              <div className="w-8 h-[1px] bg-[#c59a63] my-3" />
              <p className="text-gray-300 text-sm font-light leading-relaxed max-w-xs">
                {faq.helpCard.description}
              </p>
            </div>

            <div className="py-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#183a32] border border-[#c59a63]/30 flex items-center justify-center text-[#c59a63] shrink-0">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-gray-400">
                    {widget.callUs}
                  </p>
                  <p className="text-base font-semibold text-white mt-0.5">
                    {contact.phones[0]}
                  </p>
                  <p className="text-[11px] text-gray-400 font-light mt-0.5">
                    {faq.helpCard.hoursNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#183a32] border border-[#c59a63]/30 flex items-center justify-center text-[#c59a63] shrink-0">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-gray-400">
                    {widget.mailUs}
                  </p>
                  <a
                    href={`mailto:${contact.emails[0]}`}
                    className="text-base font-semibold text-white hover:text-[#c59a63] transition-colors mt-0.5 block"
                  >
                    {contact.emails[0]}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#183a32] border border-[#c59a63]/30 flex items-center justify-center text-[#c59a63] shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-gray-400">
                    {widget.officeAddress}
                  </p>
                  <p className="text-base font-semibold text-white mt-0.5 leading-snug">
                    {contact.addressLines.join(", ")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#f7f2ea] text-[#111111] rounded-2xl p-4 flex items-center gap-3.5 mt-2">
            <div className="w-9 h-9 rounded-xl border border-[#c59a63]/50 flex items-center justify-center text-[#c59a63] shrink-0">
              <Shield size={18} />
            </div>
            <div>
              <h4 className="text-xs font-serif font-bold text-[#111111]">
                {faq.helpCard.securityTitle}
              </h4>
              <p className="text-[10px] text-gray-600 font-normal leading-tight mt-0.5">
                {faq.helpCard.securityDesc}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-8 flex flex-col justify-between"
        >
          <div>
            <div className="mb-8">
              <p className="ls-tagline">{faq.tagline}</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#0f2a24] mt-2 mb-3">
                {faq.title}
              </h2>
              <p className="text-gray-600 text-sm sm:text-base font-normal max-w-2xl">
                {faq.description}
              </p>
            </div>

            <div className="space-y-3">
              {faq.items.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border transition-colors duration-300 overflow-hidden ${
                      isOpen
                        ? "bg-[#faf5ee] border-[#e8ded0]"
                        : "bg-white border-gray-100/90 shadow-sm hover:border-[#c59a63]/40"
                    }`}
                  >
                    <button
                      onClick={() => toggleAccordion(item.id)}
                      className="w-full flex items-center justify-between p-5 text-left transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="text-base font-serif font-bold text-[#111111] pr-4">
                        {item.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="text-[#c59a63] shrink-0"
                      >
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            height: {
                              duration: 0.35,
                              ease: [0.04, 0.62, 0.23, 0.98],
                            },
                            opacity: { duration: 0.25 },
                          }}
                        >
                          <div className="px-5 pb-5 pt-1 text-sm sm:text-base text-gray-600 font-light leading-relaxed border-t border-[#ebdcc8]/50">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-[#faf5ee] border border-[#e8ded0] rounded-2xl p-4 sm:p-5 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#0f2a24] text-[#c59a63] flex items-center justify-center shrink-0 shadow-sm">
                <Calendar size={20} />
              </div>
              <div>
                <h4 className="text-base font-serif font-bold text-[#111111]">
                  {faq.cta.title}
                </h4>
                <p className="text-xs text-gray-600 font-light">
                  {faq.cta.description}
                </p>
              </div>
            </div>

            <Link
              href={faq.cta.href}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0f2a24] text-white rounded-xl text-xs font-semibold tracking-wider uppercase hover:bg-[#153b33] transition-colors shrink-0 shadow-sm group"
            >
              <span className="text-[#c59a63]">{faq.cta.buttonLabel}</span>
              <ArrowRight
                size={14}
                className="text-[#c59a63] group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
