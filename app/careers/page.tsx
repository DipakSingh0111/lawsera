import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";
import CareersContent from "@/components/careers/CareersContent";

export default function CareersPage() {
  const breadcrumbs = buildBreadcrumbs({
    label: pageBannerTitle("careers", "Careers"),
  });

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("careers", "Careers")}
        breadcrumbs={breadcrumbs}
      />
      <CareersContent />
    </main>
  );
}
