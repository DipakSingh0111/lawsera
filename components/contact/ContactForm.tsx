"use client";

import { useState } from "react";
import lawseraData from "@/data/lawsera.json";
import { ArrowRight, Lock } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    practiceArea: "",
    message: "",
  });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
      <h3 className="text-2xl font-serif font-bold text-[#111111] mb-2">{lawseraData.contact.labels?.sendUsMessage}</h3>
      <div className="w-8 h-[1.5px] bg-[#c59a63] mb-6" />

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Your Name *"
            required
            className="w-full px-4 py-3 rounded-xl bg-gray-50/50 border border-gray-200 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#c59a63] transition-colors"
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Your Email *"
            required
            className="w-full px-4 py-3 rounded-xl bg-gray-50/50 border border-gray-200 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#c59a63] transition-colors"
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        </div>

        <input
          type="tel"
          placeholder="Phone Number"
          className="w-full px-4 py-3 rounded-xl bg-gray-50/50 border border-gray-200 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#c59a63] transition-colors"
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />

        <select
          className="w-full px-4 py-3 rounded-xl bg-gray-50/50 border border-gray-200 text-xs text-gray-400 focus:outline-none focus:border-[#c59a63] transition-colors cursor-pointer"
          onChange={(e) =>
            setFormData({ ...formData, practiceArea: e.target.value })
          }
        >
          <option value="">{lawseraData.ui.forms.practiceArea}</option>
          <option value="corporate">Corporate Law</option>
          <option value="family">Family Law</option>
          <option value="criminal">Criminal Defense</option>
        </select>

        <textarea
          rows={4}
          placeholder="Your Message *"
          required
          className="w-full px-4 py-3 rounded-xl bg-gray-50/50 border border-gray-200 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#c59a63] transition-colors resize-none"
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
        />

        <div className="pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#0f2a24] text-white rounded-full cursor-pointer text-xs font-bold tracking-wider uppercase hover:bg-[#153b33] transition-all shadow-md group"
          >
            <span>{lawseraData.ui.buttons.sendMessage}</span>
            <div className="w-6 h-6 rounded-full bg-[#c59a63] text-[#0f2a24] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
              <ArrowRight size={12} />
            </div>
          </button>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-gray-400 pt-2">
          <Lock size={12} />
          <span>{lawseraData.ui.forms.yourInfoSafeMessage}</span>
        </div>
      </form>
    </div>
  );
}
