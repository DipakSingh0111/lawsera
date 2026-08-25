"use client";

import { Calendar, ChevronDown } from "lucide-react";
import lawseraData from "@/data/lawsera.json";

export default function ConsultationForm() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm h-full">
      
      {/* Form Header */}
      <h3 className="text-2xl font-serif font-bold text-[#111111] mb-4">
        Consultation Details
      </h3>
      <div className="w-full h-[1px] bg-gray-100 mb-4"></div>
      <p className="text-gray-600 text-[13px] font-medium leading-relaxed mb-8">
        Please fill out the form below and our team will get back to you to confirm your appointment.
      </p>

      {/* Form Layout */}
      <form className="space-y-5">
        
        {/* Full Name */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <label className="text-[13px] font-bold text-[#111111] sm:w-1/3">{lawseraData.ui.forms.fullName}</label>
          <input
            type="text"
            placeholder="Enter your full name"
            className="flex-1 w-full border border-gray-200 rounded-md px-4 py-3 text-[14px] outline-none focus:border-[#cda872] focus:ring-1 focus:ring-[#cda872] transition-all bg-[#fafafa]"
          />
        </div>

        {/* Email Address */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <label className="text-[13px] font-bold text-[#111111] sm:w-1/3">{lawseraData.ui.forms.emailAddress}</label>
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 w-full border border-gray-200 rounded-md px-4 py-3 text-[14px] outline-none focus:border-[#cda872] focus:ring-1 focus:ring-[#cda872] transition-all bg-[#fafafa]"
          />
        </div>

        {/* Phone Number */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <label className="text-[13px] font-bold text-[#111111] sm:w-1/3">{lawseraData.ui.forms.phoneNumber}</label>
          <input
            type="tel"
            placeholder="Enter your phone number"
            className="flex-1 w-full border border-gray-200 rounded-md px-4 py-3 text-[14px] outline-none focus:border-[#cda872] focus:ring-1 focus:ring-[#cda872] transition-all bg-[#fafafa]"
          />
        </div>

        {/* Practice Area */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <label className="text-[13px] font-bold text-[#111111] sm:w-1/3">{lawseraData.ui.forms.practiceArea}</label>
          <div className="flex-1 w-full relative">
            <select className="w-full border border-gray-200 rounded-md px-4 py-3 text-[14px] outline-none focus:border-[#cda872] focus:ring-1 focus:ring-[#cda872] transition-all bg-[#fafafa] appearance-none text-gray-500">
              <option value="">{lawseraData.ui.forms.selectPracticeArea}</option>
              <option value="business">Business Law</option>
              <option value="family">Family Law</option>
              <option value="criminal">Criminal Law</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
          </div>
        </div>

        {/* Preferred Date */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <label className="text-[13px] font-bold text-[#111111] sm:w-1/3">{lawseraData.ui.forms.preferredDate}</label>
          <div className="flex-1 w-full relative">
            <input
              type="text"
              placeholder="Select date"
              className="w-full border border-gray-200 rounded-md px-4 py-3 text-[14px] outline-none focus:border-[#cda872] focus:ring-1 focus:ring-[#cda872] transition-all bg-[#fafafa]"
            />
            <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
          </div>
        </div>

        {/* Preferred Time */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <label className="text-[13px] font-bold text-[#111111] sm:w-1/3">{lawseraData.ui.forms.preferredTime}</label>
          <div className="flex-1 w-full relative">
            <select className="w-full border border-gray-200 rounded-md px-4 py-3 text-[14px] outline-none focus:border-[#cda872] focus:ring-1 focus:ring-[#cda872] transition-all bg-[#fafafa] appearance-none text-gray-500">
              <option value="">{lawseraData.ui.forms.selectTime}</option>
              <option value="morning">Morning (9AM - 12PM)</option>
              <option value="afternoon">Afternoon (1PM - 4PM)</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
          </div>
        </div>

        {/* Briefly Describe Your Case */}
        <div className="flex flex-col gap-2 pt-2">
          <label className="text-[13px] font-bold text-[#111111]">{lawseraData.ui.forms.briefDescription}</label>
          <textarea
            placeholder="Tell us more about your legal matter (optional)"
            rows={4}
            className="w-full border border-gray-200 rounded-md px-4 py-3 text-[14px] outline-none focus:border-[#cda872] focus:ring-1 focus:ring-[#cda872] transition-all bg-[#fafafa] resize-none"
          ></textarea>
        </div>

        {/* Privacy Policy Checkbox */}
        <div className="flex items-start gap-3 pt-2">
          <input
            type="checkbox"
            id="privacy"
            className="mt-1 w-4 h-4 rounded border-gray-300 text-[#0a2f2c] focus:ring-[#0a2f2c] cursor-pointer"
          />
          <label htmlFor="privacy" className="text-[12px] font-medium text-gray-600 leading-relaxed cursor-pointer select-none">{lawseraData.ui.forms.iAgreeTo}<span className="text-[#d87d2b]">{lawseraData.ui.forms.privacyPolicy}</span>{lawseraData.ui.forms.allowInfoUse}</label>
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="button"
            className="w-full sm:w-auto px-8 py-3.5 bg-[#0a2f2c] text-white text-[12px] font-bold uppercase tracking-wider rounded-sm hover:bg-[#0d3b38] transition-colors"
          >{lawseraData.ui.buttons.requestConsultation}</button>
        </div>

      </form>

    </div>
  );
}
