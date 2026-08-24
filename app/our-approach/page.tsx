import PageBanner from "@/components/common/PageBanner";
import OurApproachProcess from "@/components/about/OurApproachProcess";
import Testimonials from "@/components/homeSections/Testimonials";
import OurValues from "@/components/about/OurValues";
import CallToAction from "@/components/about/CallToAction";
import { pages } from "@/data";

export default function OurApproachPage() {
  return (
    <main>
      <PageBanner title={pages.ourApproach.bannerTitle} />
      <OurApproachProcess />
      <Testimonials hideFunFacts />
      <OurValues />
      <CallToAction />
    </main>
  );
}
