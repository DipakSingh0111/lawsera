import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";
import ConsultationContent from "@/components/consultation/ConsultationContent";

export default function BookConsultation() {
  const breadcrumbs = buildBreadcrumbs(
    { label: "Resources", href: "/client-resource" },
    { label: pageBannerTitle("book-consultation", "Book Consultation") }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("book-consultation", "Book Consultation")}
        breadcrumbs={breadcrumbs}
      />
      <ConsultationContent />
    </main>
  );
}
