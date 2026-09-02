import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";
import SitemapContent from "@/components/sitemap/SitemapContent";

export default function SitemapPage() {
  const breadcrumbs = buildBreadcrumbs({
    label: pageBannerTitle("sitemap", "Sitemap"),
  });

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("sitemap", "Sitemap")}
        breadcrumbs={breadcrumbs}
      />
      <SitemapContent />
    </main>
  );
}
