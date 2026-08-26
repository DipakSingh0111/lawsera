import PageBanner from "@/components/common/PageBanner";
import OurApproachProcess from "@/components/about/OurApproachProcess";
import Testimonials from "@/components/homeSections/Testimonials";
import OurValues from "@/components/about/OurValues";
import CallToAction from "@/components/about/CallToAction";
import { pages } from "@/data";

export default function OurApproachPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: pages['our-approach'].title || "Our Approach" },
  ];

  return (
    <main>
      <PageBanner title={pages['our-approach'].title} breadcrumbs={breadcrumbs} />
      <OurApproachProcess />
      <Testimonials hideFunFacts />
      <OurValues />
      <CallToAction />
    </main>
  );
}
