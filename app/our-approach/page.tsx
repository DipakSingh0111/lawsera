import PageBanner from "@/components/common/PageBanner";
import OurApproachProcess from "@/components/about/OurApproachProcess";
import Testimonials from "@/components/homeSections/Testimonials";
import OurValues from "@/components/about/OurValues";
import CallToAction from "@/components/about/CallToAction";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";

export default function OurApproachPage() {
  const breadcrumbs = buildBreadcrumbs(
    { label: "About Us", href: "/about" },
    { label: pageBannerTitle("our-approach", "Our Approach") }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("our-approach", "Our Approach")}
        breadcrumbs={breadcrumbs}
      />
      <OurApproachProcess />
      <Testimonials hideFunFacts />
      <OurValues />
      <CallToAction />
    </main>
  );
}
