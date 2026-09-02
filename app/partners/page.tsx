import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";

export default function PartnersPage() {
  const breadcrumbs = buildBreadcrumbs({
    label: pageBannerTitle("partners", "Our Partners"),
  });

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("partners", "Our Partners")}
        breadcrumbs={breadcrumbs}
      />
    </main>
  );
}
