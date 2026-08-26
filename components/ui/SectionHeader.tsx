"use client";

import type { ReactNode } from "react";
import { Scale } from "lucide-react";
import { typography } from "@/lib/typography";
import { Reveal } from "@/components/ui/Reveal";

type Align = "left" | "center";

type SectionHeaderProps = {
  tagline?: string;
  title?: ReactNode;
  titleBefore?: string;
  titleHighlight?: string;
  titleAfter?: string;
  description?: ReactNode;
  align?: Align;
  size?: "default" | "lg" | "md";
  className?: string;
  taglineOrnament?: boolean;
  showIconDivider?: boolean;
  tone?: "light" | "dark";
  children?: ReactNode;
};

const titleClass = {
  default: typography.title,
  lg: typography.titleLg,
  md: typography.titleMd,
} as const;

function TaglineBlock({ tagline, align }: { tagline: string; align: Align }) {
  return (
    <div
      className={`inline-flex flex-col ${
        align === "center" ? "items-center" : "items-start"
      }`}
    >
      <span className={typography.tagline}>{tagline}</span>
      <span className={typography.taglineDivider} />
    </div>
  );
}

function IconDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-1">
      <span className="w-14 sm:w-20 h-px bg-gold/70" />
      <Scale size={22} className="text-gold shrink-0" strokeWidth={1.25} />
      <span className="w-14 sm:w-20 h-px bg-gold/70" />
    </div>
  );
}

export default function SectionHeader({
  tagline,
  title,
  titleBefore,
  titleHighlight,
  titleAfter,
  description,
  align = "center",
  size = "lg",
  className = "",
  taglineOrnament = true,
  showIconDivider = true,
  tone = "light",
  children,
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";
  const resolvedTitleClass = isDark ? typography.titleOnDark : titleClass[size];

  const titleContent =
    title ??
    (titleBefore || titleHighlight || titleAfter ? (
      <>
        {titleBefore ? <>{titleBefore} </> : null}
        {titleHighlight ? (
          <span className={typography.titleHighlight}>{titleHighlight}</span>
        ) : null}
        {titleAfter ? <> {titleAfter}</> : null}
      </>
    ) : null);

  return (
    <Reveal
      className={[isCenter ? "text-center mx-auto" : "", "max-w-3xl", className]
        .filter(Boolean)
        .join(" ")}
    >
      {tagline ? (
        <div className={isCenter ? "flex justify-center" : undefined}>
          {taglineOrnament ? (
            <TaglineBlock tagline={tagline} align={align} />
          ) : (
            <span className={typography.tagline}>{tagline}</span>
          )}
        </div>
      ) : null}

      {titleContent ? (
        <h2 className={`${resolvedTitleClass} ${tagline ? "mt-1" : ""}`}>
          {titleContent}
        </h2>
      ) : null}

      {showIconDivider ? (
        <div className="mt-4">
          <IconDivider />
        </div>
      ) : null}

      {description ? (
        <p
          className={[
            isDark ? typography.descOnDark : typography.desc,
            "mt-4",
            isCenter ? "mx-auto max-w-2xl" : "max-w-xl",
          ].join(" ")}
        >
          {description}
        </p>
      ) : null}
      {children}
    </Reveal>
  );
}
