import ClientResourceHero from "@/components/clientResource/ClientResourceHero";
import ClientResourceContent from "@/components/clientResource/ClientResourceContent";
import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";

export default function ClientResource() {
  const breadcrumbs = buildBreadcrumbs(
    { label: "Resources", href: "/client-resource" },
    { label: pageBannerTitle("client-resource", "Client Resource") }
  );

  return (
    <div>
      <PageBanner
        title={pageBannerTitle("client-resource", "Client Resource")}
        breadcrumbs={breadcrumbs}
      />
      <ClientResourceHero />
      <ClientResourceContent />
    </div>
  );
}
