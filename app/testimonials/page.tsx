import PageBanner from "@/components/common/PageBanner";
import { getPageBanner, site } from "@/data";
import TestimonialsContent from "@/components/testimonials/TestimonialsContent";

export default function TestimonialsPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: getPageBanner("testimonials").title || "Testimonials" },
  ];

  return (
    <main>
      <PageBanner title={getPageBanner("testimonials").title || "Testimonials"} breadcrumbs={breadcrumbs} />
      <TestimonialsContent />
    </main>
  );
}
