"use client";

import OurApproachProcess from "@/components/about/OurApproachProcess";
import type { SectionProps, OurApproachData } from "@/data";

/** About page uses the same Approach design as /our-approach */
export default function OurApproach(props: SectionProps<OurApproachData> = {}) {
  return <OurApproachProcess {...props} />;
}
