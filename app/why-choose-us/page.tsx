import PageBanner from "@/components/common/PageBanner";
import WhyChooseUs from "@/components/aboutSections/WhyChooseUs";
import Testimonials from "@/components/homeSections/Testimonials";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";

export default function whyChooseUsPage() {
  const breadcrumbs = buildBreadcrumbs(
    { label: "About Us", href: "/about" },
    { label: pageBannerTitle("why-choose-us", "Why Choose Us") }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("why-choose-us", "Why Choose Us")}
        breadcrumbs={breadcrumbs}
      />
      <WhyChooseUs />
      <Testimonials hideFunFacts />
    </main>
  );
}
