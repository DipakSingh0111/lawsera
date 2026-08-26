import PageBanner from "@/components/common/PageBanner";
import IndustriesContent from "@/components/industries/IndustriesContent";
import { site } from "@/data";

export default function IndustriesPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Industries" },
  ];

  return (
    <main>
      <PageBanner title={site.industries.title} breadcrumbs={breadcrumbs} />
      <IndustriesContent />
    </main>
  );
}
