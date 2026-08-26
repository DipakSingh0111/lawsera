import PageBanner from "@/components/common/PageBanner";
import { getPageBanner, site } from "@/data";
import ConsultationContent from "@/components/consultation/ConsultationContent";

export default function BookConsultation() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: getPageBanner("book-consultation").title || "Book Consultation" },
  ];

  return (
    <main>
      <PageBanner title={getPageBanner("book-consultation").title || "Book Consultation"} breadcrumbs={breadcrumbs} />
      <ConsultationContent />
    </main>
  );
}
