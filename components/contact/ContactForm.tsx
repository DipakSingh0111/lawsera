"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Lock, ChevronDown } from "lucide-react";
import { site } from "@/data";

export default function ContactForm() {
  const labels = site.contact.labels;
  const forms = site.ui.forms;
  const options = site.contact.form?.practiceAreaOptions || [];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    practiceArea: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  const inputClass =
    "w-full px-4 py-3.5 rounded-md bg-white border border-gray-100 text-[13px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#c59a63] focus:shadow-[0_0_0_1px_#c59a63] transition-all relative z-10";

  return (
    <div className="bg-white rounded-2xl p-7 sm:p-10 border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.06)] relative z-10">
      <h3 className="text-[26px] sm:text-[28px] font-serif font-bold text-[#111111] leading-none mb-3">
        {labels.sendUsMessage}
      </h3>
      <div className="flex items-center gap-2 mb-8">
        <div className="w-10 h-[2px] bg-[#c59a63]" />
        <div className="w-1.5 h-1.5 rotate-45 bg-[#c59a63]" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            required
            value={formData.name}
            placeholder={forms.yourName}
            className={inputClass}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            type="email"
            required
            value={formData.email}
            placeholder={forms.yourEmail}
            className={inputClass}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>

        <input
          type="tel"
          value={formData.phone}
          placeholder={forms.phoneNumberOptional || "Phone Number"}
          className={inputClass}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />

        <div className="relative">
          <select
            value={formData.practiceArea}
            className={`${inputClass} appearance-none cursor-pointer pr-10 ${!formData.practiceArea ? "text-gray-400" : "text-gray-800"}`}
            onChange={(e) =>
              setFormData({ ...formData, practiceArea: e.target.value })
            }
          >
            <option value="" disabled className="text-gray-400">{forms.practiceArea || "Practice Area"}</option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value} className="text-gray-800">
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-20"
          />
        </div>

        <textarea
          rows={5}
          required
          value={formData.message}
          placeholder={forms.yourMessage}
          className={`${inputClass} resize-none`}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />

        <div className="pt-2">
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-between gap-4 pl-7 pr-2 py-2.5 bg-[#0f2a24] text-white rounded-full cursor-pointer text-xs font-bold tracking-[0.12em] uppercase hover:bg-[#153b33] transition-all shadow-md group min-w-[220px]"
          >
            <span>{labels.sendMessage || site.ui.buttons.sendMessage}</span>
            <span className="w-9 h-9 rounded-full bg-[#cda872] text-[#0f2a24] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
              <ArrowRight size={15} strokeWidth={2.5} />
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-gray-500 pt-1 font-medium">
          <Lock size={12} className="text-gray-400 shrink-0" />
          <span>{labels.yourInfoSafe || forms.yourInfoSafeMessage}</span>
        </div>
      </form>
    </div>
  );
}

