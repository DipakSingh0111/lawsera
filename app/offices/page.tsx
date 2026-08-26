import PageBanner from "@/components/common/PageBanner";
import { getPageBanner, site } from "@/data";
import OfficesContent from "@/components/offices/OfficesContent";

export default function OfficesPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: getPageBanner("offices").title || "Office Locations" },
  ];

  return (
    <main>
      <PageBanner title={getPageBanner("offices").title || "Our Offices"} breadcrumbs={breadcrumbs} />
      <OfficesContent />
    </main>
  );
}
