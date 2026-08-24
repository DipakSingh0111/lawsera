import ClientResourceHero from "@/components/clientResource/ClientResourceHero";
import ClientResourceContent from "@/components/clientResource/ClientResourceContent";
import PageBanner from "@/components/common/PageBanner";

export default function ClientResource() {
  return (
    <div>
      <PageBanner title="client resource" />
      <ClientResourceHero />
      <ClientResourceContent />
    </div>
  );
}
