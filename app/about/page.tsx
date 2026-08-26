import PageBanner from "@/components/common/PageBanner";
import AboutUs from "@/components/common/AboutUs";
import AboutStats from "@/components/aboutSections/AboutStats";
import WhyChooseUs from "@/components/aboutSections/WhyChooseUs";
import OurApproach from "@/components/aboutSections/OurApproach";
import OurValues from "@/components/aboutSections/OurValues";
import CallToAction from "@/components/aboutSections/CallToAction";
import { getPageBanner, pages } from "@/data";

export default function AboutPage() {
  const page = getPageBanner("about") as {
    title?: string;
    ctaHref?: string;
    ctaLabel?: string;
  };

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "About Us" },
  ];

  return (
    <main>
      <PageBanner title={page.title || "About Lawsera"} breadcrumbs={breadcrumbs} />
      <AboutUs
        ctaHref={page.ctaHref || pages.about?.ctaHref || "/contact"}
        ctaLabel={page.ctaLabel || pages.about?.ctaLabel || "LEARN MORE"}
      />
      <AboutStats />
      <WhyChooseUs />
      <OurApproach />
      <OurValues />
      <CallToAction />
    </main>
  );
}
