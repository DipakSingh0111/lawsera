import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";
import FaqSection from "@/components/FaqSection";

export default function FaqsPage() {
  const breadcrumbs = buildBreadcrumbs(
    { label: "Resources", href: "/client-resource" },
    { label: pageBannerTitle("faqs", "Faq's") }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("faqs", "Faq's")}
        breadcrumbs={breadcrumbs}
      />
      <FaqSection />
    </main>
  );
}
