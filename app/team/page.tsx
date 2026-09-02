import PageBanner from "@/components/common/PageBanner";
import OurTeam from "@/components/OurTeam";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";

export default function TeamPage() {
  const breadcrumbs = buildBreadcrumbs(
    { label: "About Us", href: "/about" },
    { label: pageBannerTitle("team", "Our Team") }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("team", "Our Team")}
        breadcrumbs={breadcrumbs}
      />
      <OurTeam />
    </main>
  );
}
