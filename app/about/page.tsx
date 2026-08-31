import PageBanner from "@/components/common/PageBanner";
import AboutUs from "@/components/common/AboutUs";
import AboutStats from "@/components/aboutSections/AboutStats";
import WhyChooseUs from "@/components/aboutSections/WhyChooseUs";
import OurValues from "@/components/aboutSections/OurValues";
import CallToAction from "@/components/aboutSections/CallToAction";
import { getPageBanner, site } from "@/data";

export default function AboutPage() {
  const page = getPageBanner("about") as {
    title?: string;
    ctaHref?: string;
    ctaLabel?: string;
  };

  const breadcrumbs = [
    { label: site.pages.homeLabel || "Home", href: "/" },
    { label: page.title || "About Us" },
  ];

  return (
    <main className="bg-white">
      <PageBanner
        title={page.title || "About Lawsera"}
        breadcrumbs={breadcrumbs}
      />
      <AboutUs
        ctaHref={page.ctaHref || "/contact"}
        ctaLabel={page.ctaLabel || "LEARN MORE"}
      />
      <AboutStats />
      <WhyChooseUs />
      <OurValues />
      <CallToAction />
    </main>
  );
}
