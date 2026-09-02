import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";
import TestimonialsContent from "@/components/testimonials/TestimonialsContent";

export default function TestimonialsPage() {
  const breadcrumbs = buildBreadcrumbs(
    { label: "Resources", href: "/client-resource" },
    { label: pageBannerTitle("testimonials", "Testimonials") }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("testimonials", "Testimonials")}
        breadcrumbs={breadcrumbs}
      />
      <TestimonialsContent />
    </main>
  );
}
