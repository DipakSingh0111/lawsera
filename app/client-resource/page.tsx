import ClientResourceHero from "@/components/clientResource/ClientResourceHero";
import ClientResourceContent from "@/components/clientResource/ClientResourceContent";
import PageBanner from "@/components/common/PageBanner";
import { getPageBanner } from "@/data";
export default function ClientResource() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: getPageBanner("client-resource").title || "Client Resource" },
  ];

  return (
    <div>
      <PageBanner title={getPageBanner("client-resource").title || "Client Resource"} breadcrumbs={breadcrumbs} />
      <ClientResourceHero />
      <ClientResourceContent />
    </div>
  );
}
