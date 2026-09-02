"use client";

import type { SVGProps } from "react";
import { site } from "@/data";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

type IconProps = SVGProps<SVGSVGElement>;

function IconClients(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden {...props}>
      <circle cx="24" cy="14" r="5.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M14 32c1.5-6 5.2-9 10-9s8.5 3 10 9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="10" cy="16.5" r="4.2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M3.5 31.5c1.2-4.8 4-7.2 7.5-7.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="38" cy="16.5" r="4.2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M44.5 31.5c-1.2-4.8-4-7.2-7.5-7.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconSecure(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden {...props}>
      <path
        d="M24 6l14 5.5v11.5c0 9.2-5.8 16.2-14 19-8.2-2.8-14-9.8-14-19V11.5L24 6z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 23.5l4.2 4.2 9-9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconExperience(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden {...props}>
      <circle cx="24" cy="20" r="11" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="24" cy="20" r="7.5" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M20 20.2l2.6 2.6 5.4-5.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 29.5L14 42l10-5.5L34 42l-3.5-12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconResponse(props: IconProps) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden {...props}>
      <circle cx="21" cy="24" r="12.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M21 15.5V24l6 3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28.5 12.5a14.5 14.5 0 0 1 4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M36 20h6M35 24.5h7.5M36 29h6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

const iconComponents: Record<
  string,
  (props: IconProps) => React.ReactElement
> = {
  Users: IconClients,
  ShieldCheck: IconSecure,
  Award: IconExperience,
  History: IconResponse,
};

export default function FeaturesList() {
  const features = site.contact.features;

  return (
    <div className="relative w-full overflow-hidden">
      <div
        className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 opacity-30 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#9ca3af 1px, transparent 1px)",
          backgroundSize: "10px 10px",
        }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 opacity-30 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#9ca3af 1px, transparent 1px)",
          backgroundSize: "10px 10px",
        }}
      />

      <Stagger
        fast
        className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      >
        {features.map((item, index) => {
          const Icon = iconComponents[item.icon] || IconClients;
          return (
            <StaggerItem
              key={item.title}
              className={[
                "flex flex-col items-center text-center px-6 py-5",
                index < features.length - 1
                  ? "lg:border-r lg:border-gray-200/90"
                  : "",
              ].join(" ")}
            >
              <div className="mb-4 text-[#c5a059]">
                <Icon width={42} height={42} className="mx-auto" />
              </div>
              <h4 className="text-[15px] sm:text-base font-sans font-bold text-[#111111] leading-snug mb-2">
                {item.title}
              </h4>
              <p className="text-[13px] sm:text-[14px] text-[#555555] font-normal max-w-[210px] leading-relaxed">
                {item.description}
              </p>
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  );
}
