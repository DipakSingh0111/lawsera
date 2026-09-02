import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";
import LatestNews from "@/components/LatestNews";

export default function NewsPage() {
  const breadcrumbs = buildBreadcrumbs(
    { label: "Resources", href: "/client-resource" },
    { label: pageBannerTitle("news", "News & Media") }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("news", "News & Media")}
        breadcrumbs={breadcrumbs}
      />
      <LatestNews />
    </main>
  );
}
