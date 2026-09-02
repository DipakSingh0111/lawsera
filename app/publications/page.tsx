import PageBanner from "@/components/common/PageBanner";
import PublicationsContent from "@/components/publications/PublicationsContent";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";

export default function PublicationsPage() {
  const breadcrumbs = buildBreadcrumbs(
    { label: "Resources", href: "/client-resource" },
    { label: pageBannerTitle("publications", "Publications") }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("publications", "Publications")}
        breadcrumbs={breadcrumbs}
      />
      <PublicationsContent />
    </main>
  );
}
