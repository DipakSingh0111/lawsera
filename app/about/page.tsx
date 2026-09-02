import PageBanner from "@/components/common/PageBanner";
import AboutUs from "@/components/common/AboutUs";
import AboutStats from "@/components/aboutSections/AboutStats";
import WhyChooseUs from "@/components/aboutSections/WhyChooseUs";
import OurApproach from "@/components/aboutSections/OurApproach";
import OurValues from "@/components/aboutSections/OurValues";
import CallToAction from "@/components/aboutSections/CallToAction";
import { buildBreadcrumbs, getPageBanner, pageBannerTitle } from "@/data";

export default function AboutPage() {
  const page = getPageBanner("about") as {
    title?: string;
    ctaHref?: string;
    ctaLabel?: string;
  };

  const breadcrumbs = buildBreadcrumbs({
    label: pageBannerTitle("about", "About Lawsera"),
  });

  return (
    <main className="bg-white">
      <PageBanner
        title={pageBannerTitle("about", "About Lawsera")}
        breadcrumbs={breadcrumbs}
      />
      <AboutUs
        ctaHref={page.ctaHref || "/contact"}
        ctaLabel={page.ctaLabel || "LEARN MORE"}
      />
      <AboutStats />
      <WhyChooseUs />
      <OurApproach />
      <OurValues />
      <CallToAction />
    </main>
  );
}
