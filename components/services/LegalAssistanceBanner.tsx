"use client";

import { Scale, ArrowRight } from "lucide-react";
import { site } from "@/data";
import { Reveal } from "@/components/ui/Reveal";

export default function LegalAssistanceBanner() {
  const labels = site.services.labels;
  const bg = labels?.needLegalAssistanceBg || site.ui.watermarks.justice;

  return (
    <section className="w-full ls-container ls-section-sm">
      <Reveal className="relative w-full bg-[#051a14] rounded-2xl overflow-hidden shadow-xl p-8 sm:p-10 lg:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-[#c5a059]/20">
        <div
          className="absolute right-0 top-0 bottom-0 w-full md:w-1/2 opacity-25 pointer-events-none bg-cover bg-right"
          style={{
            backgroundImage: `url('${bg}')`,
            maskImage: "linear-gradient(to right, transparent 0%, black 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 100%)",
          }}
        />

        <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6 max-w-2xl">
          <div className="shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-[#c5a059] flex items-center justify-center bg-[#07241c]/50">
            <Scale
              className="w-10 h-10 sm:w-12 sm:h-12 text-[#c5a059]"
              strokeWidth={1.25}
            />
          </div>

          <div className="flex flex-col items-center sm:items-start">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-white tracking-wide mb-2">
              {labels?.needLegalAssistance}
            </h2>
            <div className="w-12 h-[2px] bg-[#c5a059] mb-4" />
            <p className="text-gray-300 text-base leading-relaxed font-light">
              {labels?.needLegalAssistanceDesc}
            </p>
          </div>
        </div>

        <div className="relative z-10 shrink-0">
          <a
            href="/contact"
            className="inline-flex items-center gap-3 border border-[#c5a059] text-[#c5a059] hover:bg-[#c5a059] hover:text-[#051a14] px-8 py-3.5 rounded-lg text-base tracking-widest font-semibold transition-all duration-300 group"
          >
            <span>{site.ui.buttons.getInTouch.toUpperCase()}</span>
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
