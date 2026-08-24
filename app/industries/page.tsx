import PageBanner from "@/components/common/PageBanner";
import IndustriesContent from "@/components/industries/IndustriesContent";
import { industries } from "@/data";

export default function IndustriesPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Industries" },
  ];

  return (
    <main>
      <PageBanner title={industries.title} breadcrumbs={breadcrumbs} />
      <IndustriesContent />
    </main>
  );
}
