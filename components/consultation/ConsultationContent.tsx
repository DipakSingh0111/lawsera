"use client";

import ConsultationHeader from "./ConsultationHeader";
import ConsultationForm from "./ConsultationForm";
import ConsultationSidebar from "./ConsultationSidebar";
import ConsultationSteps from "./ConsultationSteps";

export default function ConsultationContent() {
  return (
    <div className="w-full bg-[#fdfcfb] py-12 lg:py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <ConsultationHeader />

        <div className="flex flex-col lg:flex-row gap-8 mb-8">
          {/* Main Form - takes up roughly 60-65% */}
          <div className="w-full lg:w-[62%]">
            <ConsultationForm />
          </div>

          {/* Sidebar - takes up roughly 35-40% */}
          <div className="w-full lg:w-[38%]">
            <ConsultationSidebar />
          </div>
        </div>

        <ConsultationSteps />

      </div>
    </div>
  );
}
