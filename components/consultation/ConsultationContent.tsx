"use client";

import ConsultationHeader from "./ConsultationHeader";
import ConsultationForm from "./ConsultationForm";
import ConsultationSidebar from "./ConsultationSidebar";
import ConsultationSteps from "./ConsultationSteps";

export default function ConsultationContent() {
  return (
    <div className="w-full bg-[#fdfcfb] ls-section font-sans">
      <div className="ls-container">
        <ConsultationHeader />

        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-8 lg:mb-10 shadow-[0_2px_20px_rgba(0,0,0,0.03)]">
          <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_1fr]">
            <ConsultationForm />
            <ConsultationSidebar />
          </div>
        </div>

        <ConsultationSteps />
      </div>
    </div>
  );
}
