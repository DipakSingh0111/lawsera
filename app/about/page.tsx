import PageBanner from "@/components/common/PageBanner";
import AboutUs from "@/components/common/AboutUs";
import AboutStats from "@/components/aboutSections/AboutStats";
import WhyChooseUs from "@/components/aboutSections/WhyChooseUs";
import OurApproach from "@/components/aboutSections/OurApproach";
import OurValues from "@/components/aboutSections/OurValues";
import CallToAction from "@/components/aboutSections/CallToAction";

export default function AboutPage() {
  return (
    <main>
      <PageBanner title="About Lawsera" />
      <AboutUs ctaHref="/contact" ctaLabel="LEARN MORE" />
      <AboutStats />
      <WhyChooseUs />
      <OurApproach />
      <OurValues />
      <CallToAction />
    </main>
  );
}
