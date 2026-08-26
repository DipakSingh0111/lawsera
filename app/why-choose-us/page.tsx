import PageBanner from "@/components/common/PageBanner";
import WhyChooseUs from "@/components/aboutSections/WhyChooseUs";
import Testimonials from "@/components/homeSections/Testimonials";
import { getPageBanner } from "@/data";
export default function whyChooseUsPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: getPageBanner("why-choose-us").title || "Why Choose Us" },
  ];

  return (
    <main>
      <PageBanner title={getPageBanner("why-choose-us").title || "Why Choose Us"} breadcrumbs={breadcrumbs} />
      <WhyChooseUs />
      <Testimonials hideFunFacts />
    </main>
  );
}
