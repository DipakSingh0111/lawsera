import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";
import LegalContent from "@/components/legal/LegalContent";

export default function LegalUpdatesPage() {
  const breadcrumbs = buildBreadcrumbs({
    label: pageBannerTitle("legal-updates", "Legal Updates"),
  });

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("legal-updates", "Legal Updates")}
        breadcrumbs={breadcrumbs}
      />
      <LegalContent />
    </main>
  );
}
