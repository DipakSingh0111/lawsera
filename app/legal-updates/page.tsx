import PageBanner from "@/components/common/PageBanner";
import { getPageBanner, site } from "@/data";
import LegalContent from "@/components/legal/LegalContent";

export default function LegalUpdatesPage() {
  const breadcrumbs = [
    { label: site.pages.homeLabel || "Home", href: "/" },
    { label: "Legal Updates" },
  ];

  return (
    <main>
      <PageBanner title={getPageBanner("legal-updates").title || "legal-updates"} breadcrumbs={breadcrumbs} />
      <LegalContent />
    </main>
  );
}
