import PageBanner from "@/components/common/PageBanner";
import IndustriesContent from "@/components/industries/IndustriesContent";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";

export default function IndustriesPage() {
  const breadcrumbs = buildBreadcrumbs(
    { label: "Resources", href: "/client-resource" },
    { label: pageBannerTitle("industries", "Industries") }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("industries", "Industries")}
        breadcrumbs={breadcrumbs}
      />
      <IndustriesContent />
    </main>
  );
}
