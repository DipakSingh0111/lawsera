import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";
import OfficesContent from "@/components/offices/OfficesContent";

export default function OfficesPage() {
  const breadcrumbs = buildBreadcrumbs(
    { label: "Resources", href: "/client-resource" },
    { label: pageBannerTitle("offices", "Our Offices") }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("offices", "Our Offices")}
        breadcrumbs={breadcrumbs}
      />
      <OfficesContent />
    </main>
  );
}
