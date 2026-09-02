import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";
import LegalAssistanceBanner from "@/components/services/LegalAssistanceBanner";
import PracticeAreas from "@/components/services/PracticeAreas";

export default function ServicesPage() {
  const breadcrumbs = buildBreadcrumbs({
    label: pageBannerTitle("services", "Our Services"),
  });

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("services", "Our Services")}
        breadcrumbs={breadcrumbs}
      />
      <PracticeAreas />
      <LegalAssistanceBanner />
    </main>
  );
}
