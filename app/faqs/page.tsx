import PageBanner from "@/components/common/PageBanner";
import { getPageBanner, site } from "@/data";
import FaqSection from "@/components/FaqSection";

export default function FaqsPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: getPageBanner("faqs").title || "FAQ's" },
  ];

  return (
    <main>
      <PageBanner title={getPageBanner("faqs").title || "FAQ's"} breadcrumbs={breadcrumbs} />
      <FaqSection />
    </main>
  );
}
