/**
 * Lawsera typography — single source for titles & descriptions.
 * Theme: gold tagline, serif title + gold highlight, scale divider, grey desc.
 */
export const typography = {
  tagline: "ls-tagline",
  title: "ls-title",
  titleLg: "ls-title-lg",
  titleMd: "ls-title-md",
  titleOnDark: "ls-title-on-dark",
  cardTitle: "ls-card-title",
  cardTitleSm: "ls-card-title-sm",
  titleHighlight: "ls-title-highlight",
  desc: "ls-desc",
  descSm: "ls-desc-sm",
  descOnDark: "ls-desc-on-dark",
  ornamentLine: "ls-ornament-line",
  ornamentDiamond: "ls-ornament-diamond",
} as const;

export type TypographyKey = keyof typeof typography;
