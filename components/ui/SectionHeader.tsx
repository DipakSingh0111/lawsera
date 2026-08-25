import type { ReactNode } from "react";
import { Scale } from "lucide-react";
import { typography } from "@/lib/typography";

type Align = "left" | "center";

type SectionHeaderProps = {
  tagline?: string;
  /** Full title node — use when you need custom markup */
  title?: ReactNode;
  /** Structured title: "Meet Our" + gold "Legal" + "Experts" */
  titleBefore?: string;
  titleHighlight?: string;
  titleAfter?: string;
  description?: ReactNode;
  align?: Align;
  size?: "default" | "lg" | "md";
  className?: string;
  /** Gold lines + diamonds around tagline (screenshot style) */
  taglineOrnament?: boolean;
  /** Scale icon with gold lines between title and description */
  showIconDivider?: boolean;
  /** Dark background sections (e.g. Services) */
  tone?: "light" | "dark";
  children?: ReactNode;
};

const titleClass = {
  default: typography.title,
  lg: typography.titleLg,
  md: typography.titleMd,
} as const;

function TaglineOrnament({ tagline }: { tagline: string }) {
  return (
    <div className="flex items-center justify-center gap-2.5 sm:gap-3">
      <span className={typography.ornamentLine} />
      <span className={typography.ornamentDiamond} />
      <span className={`${typography.tagline} px-1`}>{tagline}</span>
      <span className={typography.ornamentDiamond} />
      <span className={typography.ornamentLine} />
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

  const resolvedTitleClass = isDark
    ? typography.titleOnDark
    : titleClass[size];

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
    <div
      className={[
        isCenter ? "text-center mx-auto" : "",
        "max-w-3xl space-y-4",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {tagline ? (
        taglineOrnament ? (
          <TaglineOrnament tagline={tagline} />
        ) : (
          <div className={isCenter ? "flex justify-center" : undefined}>
            <span className={typography.tagline}>{tagline}</span>
          </div>
        )
      ) : null}

      {titleContent ? (
        <h2 className={resolvedTitleClass}>{titleContent}</h2>
      ) : null}

      {showIconDivider ? <IconDivider /> : null}

      {description ? (
        <p
          className={[
            isDark ? typography.descOnDark : typography.desc,
            isCenter ? "mx-auto max-w-2xl" : "max-w-xl",
          ].join(" ")}
        >
          {description}
        </p>
      ) : null}

      {children}
    </div>
  );
}
