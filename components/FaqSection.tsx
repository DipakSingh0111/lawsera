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

const faqData = [
  {
    id: 1,
    question: "What is the initial consultation process like?",
    answer:
      "Our initial consultation is a free, no-obligation meeting designed to discuss your legal needs and determine if we are the right fit for you. We will ask about the specific details of your case and provide you with a general overview of the potential legal options available.",
  },
  {
    id: 2,
    question: "How do you handle confidential information?",
    answer:
      "All consultations and communications are strictly confidential and protected by attorney-client privilege. We adhere to rigorous security and compliance standards to safeguard all your personal and case-related information.",
  },
  {
    id: 3,
    question: "How do you calculate your fees?",
    answer:
      "Our fee arrangements vary depending on the nature and complexity of the case. We offer hourly billing, flat rates for defined services, and contingency fees for certain litigation matters, ensuring full transparency from the start.",
  },
  {
    id: 4,
    question: "What are your fees and billing structure?",
    answer:
      "We provide detailed, itemized invoices on a monthly basis. All prospective costs, retainer requirements, and payment schedules are thoroughly explained in your initial retainer agreement before we begin representation.",
  },
  {
    id: 5,
    question: "Do you offer emergency legal services?",
    answer:
      "Yes, for urgent matters such as unexpected criminal investigations, arrests, or emergency court injunctions, our team provides 24/7 dedicated contact channels for immediate assistance.",
  },
  {
    id: 6,
    question: "How long does it typically take to resolve a legal case?",
    answer:
      "Case timelines depend heavily on whether a matter is resolved through early negotiation, arbitration, or formal trial proceedings. We consistently aim for swift, favorable resolutions while keeping you updated at every phase.",
  },
  {
    id: 7,
    question: "What is the discovery process in a lawsuit?",
    answer:
      "Discovery is the formal pre-trial phase where both parties exchange relevant documents, answers to written questions (interrogatories), and witness depositions to establish facts before trial or settlement discussions.",
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState(1);

  const toggleAccordion = (id: any) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="w-full bg-white py-16 lg:py-24 px-4 sm:px-6 lg:px-12 font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Dark Green Info Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-4 bg-[#0f2a24] text-white rounded-3xl p-7 sm:p-9 shadow-xl flex flex-col justify-between"
        >
          <div>
            {/* Top Icon & Header */}
            <div className="flex flex-col items-center text-center pb-8 border-b border-white/10">
              <div className="text-[#c59a63] mb-4">
                <Scale size={42} strokeWidth={1.3} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-white tracking-tight">
                We&apos;re Here to Help
              </h3>
              <div className="w-8 h-[1px] bg-[#c59a63] my-3" />
              <p className="text-gray-300 text-xs sm:text-base font-light leading-relaxed max-w-xs">
                Have a question or need legal assistance? Our team is ready to
                support you.
              </p>
            </div>

            {/* Contact Details */}
            <div className="py-8 space-y-6">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#183a32] border border-[#c59a63]/30 flex items-center justify-center text-[#c59a63] shrink-0">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-gray-400">
                    Call Us
                  </p>
                  <p className="text-base sm:text-base font-semibold text-white mt-0.5">
                    +286 985 2156
                  </p>
                  <p className="text-[11px] text-gray-400 font-light mt-0.5">
                    Mon – Fri, 9:00 AM – 6:00 PM
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#183a32] border border-[#c59a63]/30 flex items-center justify-center text-[#c59a63] shrink-0">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-gray-400">
                    Email Us
                  </p>
                  <a
                    href="mailto:info@example.com"
                    className="text-base sm:text-base font-semibold text-white hover:text-[#c59a63] transition-colors mt-0.5 block"
                  >
                    info@example.com
                  </a>
                  <p className="text-[11px] text-gray-400 font-light mt-0.5">
                    We reply within 24 hours
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#183a32] border border-[#c59a63]/30 flex items-center justify-center text-[#c59a63] shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-wide text-gray-400">
                    Office Address
                  </p>
                  <p className="text-base font-semibold text-white mt-0.5 leading-snug">
                    71 7th Ave, New York,
                    <br />
                    NY 10001, United States
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Security Badge */}
          <div className="bg-[#f7f2ea] text-[#111111] rounded-2xl p-4 flex items-center gap-3.5 mt-2">
            <div className="w-9 h-9 rounded-xl border border-[#c59a63]/50 flex items-center justify-center text-[#c59a63] shrink-0">
              <Shield size={18} />
            </div>
            <div>
              <h4 className="text-xs font-serif font-bold text-[#111111]">
                Confidential &amp; Secure
              </h4>
              <p className="text-[10px] text-gray-600 font-normal leading-tight mt-0.5">
                Your information is protected with the highest standards of
                confidentiality.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right FAQ Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-8 flex flex-col justify-between"
        >
          <div>
            {/* Header */}
            <div className="mb-8">
              <p className="text-xs font-semibold tracking-wider text-[#c59a63] uppercase">
                Frequently Asked Questions
              </p>
              <h2 className="text-4xl sm:text-5xl font-serif font-bold text-[#0f2a24] mt-2 mb-3">
                Have Any Questions?
              </h2>
              <p className="text-gray-600 text-base sm:text-base font-normal max-w-2xl">
                Find answers to common questions about our services, processes,
                and how we can help you.
              </p>
            </div>

            {/* Accordion List */}
            <div className="space-y-3">
              {faqData.map((item) => {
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
                      <span className="text-base sm:text-base font-serif font-bold text-[#111111] pr-4">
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

                    {/* Smooth Framer Motion Collapse */}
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
                          <div className="px-5 pb-5 pt-1 text-xs sm:text-base text-gray-600 font-light leading-relaxed border-t border-[#ebdcc8]/50">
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

          {/* Bottom Consultation Banner */}
          <div className="bg-[#faf5ee] border border-[#e8ded0] rounded-2xl p-4 sm:p-5 mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#0f2a24] text-[#c59a63] flex items-center justify-center shrink-0 shadow-sm">
                <Calendar size={20} />
              </div>
              <div>
                <h4 className="text-base font-serif font-bold text-[#111111]">
                  Still have questions?
                </h4>
                <p className="text-xs text-gray-600 font-light">
                  Schedule a consultation with our experienced attorneys.
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0f2a24] text-white rounded-xl text-xs font-semibold tracking-wider uppercase hover:bg-[#153b33] transition-colors shrink-0 shadow-sm group"
            >
              <span className="text-[#c59a63]">BOOK A CONSULTATION</span>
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
