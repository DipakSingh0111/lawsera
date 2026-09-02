import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";
import TermsContent from "@/components/terms/TermsContent";

export default function TermsAndConditions() {
  const breadcrumbs = buildBreadcrumbs({
    label: pageBannerTitle("terms-and-conditions", "Terms & Conditions"),
  });

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("terms-and-conditions", "Terms & Conditions")}
        breadcrumbs={breadcrumbs}
      />
      <TermsContent />
    </main>
  );
}
