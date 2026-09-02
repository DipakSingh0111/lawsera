"use client";

import type { SVGProps } from "react";
import {
  CalendarDays,
  Handshake,
  MessageCircleMore,
  type LucideIcon,
} from "lucide-react";
import { site, SectionProps, ConsultationData } from "@/data";

/** Clipboard with text lines — matches screenshot */
function IconClipboardLines(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M9 12h6M9 15h6M9 18h4" />
    </svg>
  );
}

const lucideIcons: Record<string, LucideIcon> = {
  calendar: CalendarDays,
  messageSquare: MessageCircleMore,
  handshake: Handshake,
};

export default function ConsultationSteps({
  data,
}: SectionProps<ConsultationData> = {}) {
  const consultation = data || site.consultation;
  const items = consultation.steps.items;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-8 sm:p-10 lg:p-12">
      <div className="flex flex-col items-center text-center mb-10">
        <h3 className="text-xl sm:text-[22px] font-serif font-bold text-[#0a2f2c] mb-3">
          {consultation.steps.title}
        </h3>
        <div className="w-10 h-[2px] bg-[#c5a059]" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((step: any, index: number) => {
          const LucideIconComponent = lucideIcons[step.icon];
          return (
            <div
              key={step.id}
              className={[
                "flex flex-col items-center text-center px-4 sm:px-5 py-6 lg:py-2",
                index < items.length - 1
                  ? "lg:border-r lg:border-gray-200"
                  : "",
              ].join(" ")}
            >
              <div className="mb-5 text-[#cda872]">
                {step.icon === "clipboardList" ? (
                  <IconClipboardLines className="h-[42px] w-[42px]" />
                ) : LucideIconComponent ? (
                  <LucideIconComponent size={42} strokeWidth={1.4} />
                ) : null}
              </div>
              <h4 className="text-[14px] sm:text-[15px] font-bold text-[#111111] mb-2 leading-snug">
                {step.title}
              </h4>
              <p className="text-[#555555] text-[13px] leading-relaxed max-w-[200px]">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
