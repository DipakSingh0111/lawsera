import PageBanner from "@/components/common/PageBanner";
import OurTeam from "@/components/OurTeam";
import { getPageBanner } from "@/data";

export default function TeamPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: getPageBanner("team").title || "team" },
  ];

  return (
    <main>
      <PageBanner title={getPageBanner("team").title || "Our Team"} breadcrumbs={breadcrumbs} />
      <OurTeam />
    </main>
  );
}
