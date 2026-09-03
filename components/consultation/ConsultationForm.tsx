"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { site } from "@/data";

export default function ConsultationForm() {
  const form =
    (
      site.consultation as {
        form?: { title?: string; intro?: string; submitLabel?: string };
      }
    ).form || {};
  const practiceOptions = site.contact?.form?.practiceAreaOptions || [
    { value: "business", label: "Business Law" },
    { value: "family", label: "Family Law" },
    { value: "criminal", label: "Criminal Law" },
    { value: "real-estate", label: "Real Estate Law" },
  ];
  const forms = site.ui.forms;

  const fieldClass =
    "flex-1 w-full border border-gray-200 rounded-md px-4 py-3 text-[14px] outline-none focus:border-[#c5a059] focus:ring-1 focus:ring-[#c5a059]/40 transition-all bg-white";

  return (
    <div className="h-full p-6 sm:p-8 lg:p-10 lg:border-r border-gray-200">
      <h3 className="text-[22px] sm:text-2xl font-serif font-bold text-[#0a2f2c] mb-3">
        {form.title || "Consultation Details"}
      </h3>
      <div className="w-full h-px bg-gray-100 mb-4" />
      <p className="text-[#555555] text-[13px] sm:text-[14px] leading-relaxed mb-8">
        {form.intro ||
          "Please fill out the form below and our team will get back to you to confirm your appointment."}
      </p>

      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
          <label className="text-[13px] font-semibold text-[#0a2f2c] sm:w-[34%] shrink-0">
            {forms.fullName}
          </label>
          <input
            type="text"
            placeholder="Enter your full name"
            className={fieldClass}
            required
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
          <label className="text-[13px] font-semibold text-[#0a2f2c] sm:w-[34%] shrink-0">
            {forms.emailAddress}
          </label>
          <input
            type="email"
            placeholder="Enter your email address"
            className={fieldClass}
            required
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
          <label className="text-[13px] font-semibold text-[#0a2f2c] sm:w-[34%] shrink-0">
            {forms.phoneNumber}
          </label>
          <input
            type="tel"
            placeholder="Enter your phone number"
            className={fieldClass}
            required
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
          <label className="text-[13px] font-semibold text-[#0a2f2c] sm:w-[34%] shrink-0">
            {forms.practiceArea}
          </label>
          <div className="flex-1 w-full relative">
            <select className={`${fieldClass} appearance-none text-gray-500`}>
              <option value="">{forms.selectPracticeArea}</option>
              {practiceOptions.map((opt: { value: string; label: string }) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              size={16}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
          <label className="text-[13px] font-semibold text-[#0a2f2c] sm:w-[34%] shrink-0">
            {forms.preferredDate}
          </label>
          <div className="flex-1 w-full relative">
            <input
              type="date"
              className={`${fieldClass} text-gray-600`}
              required
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
          <label className="text-[13px] font-semibold text-[#0a2f2c] sm:w-[34%] shrink-0">
            {forms.preferredTime}
          </label>
          <div className="flex-1 w-full relative">
            <select className={`${fieldClass} appearance-none text-gray-500`}>
              <option value="">{forms.selectTime}</option>
              <option value="morning">Morning (9AM - 12PM)</option>
              <option value="afternoon">Afternoon (1PM - 4PM)</option>
              <option value="evening">Evening (4PM - 6PM)</option>
            </select>
            <ChevronDown
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              size={16}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-1">
          <label className="text-[13px] font-semibold text-[#0a2f2c]">
            {forms.briefDescription}
          </label>
          <textarea
            placeholder="Tell us more about your legal matter (optional)"
            rows={4}
            className={`${fieldClass} resize-none`}
          />
        </div>

        <div className="flex items-start gap-3 pt-1">
          <input
            type="checkbox"
            id="privacy"
            className="mt-1 w-4 h-4 rounded border-gray-300 text-[#0a2f2c] focus:ring-[#0a2f2c] cursor-pointer accent-[#0a2f2c]"
            required
          />
          <label
            htmlFor="privacy"
            className="text-[12px] sm:text-[13px] text-[#555] leading-relaxed cursor-pointer select-none"
          >
            {forms.iAgreeTo}
            <Link href="/privacy-policy" className="text-[#c5a059] font-medium hover:underline">
              {forms.privacyPolicy}
            </Link>
            {forms.allowInfoUse}
          </label>
        </div>

        <div className="pt-3">
          <button
            type="submit"
            className="w-full py-3.5 bg-[#0a2f2c] hover:bg-[#0d3b38] text-white text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] rounded-sm transition-colors"
          >
            {form.submitLabel ||
              site.ui.buttons.requestConsultation ||
              "REQUEST CONSULTATION"}
          </button>
        </div>
      </form>
    </div>
  );
}
