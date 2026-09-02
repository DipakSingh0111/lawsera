import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle, site } from "@/data";
import TermsContent from "@/components/terms/TermsContent";

export default function TermsAndConditions() {
  const title = pageBannerTitle("terms-and-conditions", "Terms & Conditions");
  const breadcrumbs = buildBreadcrumbs({ label: title });

  return (
    <main>
      <PageBanner title={title} breadcrumbs={breadcrumbs} />
      <TermsContent key="terms-and-conditions" data={site.terms} />
    </main>
  );
}
