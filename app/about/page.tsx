import PageBanner from "@/components/common/PageBanner";
import AboutUs from "@/components/common/AboutUs";
import AboutStats from "@/components/aboutSections/AboutStats";
import WhyChooseUs from "@/components/aboutSections/WhyChooseUs";
import OurApproach from "@/components/aboutSections/OurApproach";
import OurValues from "@/components/aboutSections/OurValues";
import CallToAction from "@/components/aboutSections/CallToAction";
import { pages } from "@/data";

export default function AboutPage() {
  return (
    <main>
      <PageBanner title={pages.about.bannerTitle} />
      <AboutUs
        ctaHref={pages.about.ctaHref}
        ctaLabel={pages.about.ctaLabel}
      />
      <AboutStats />
      <WhyChooseUs />
      <OurApproach />
      <OurValues />
      <CallToAction />
    </main>
  );
}
