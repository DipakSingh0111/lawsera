import PageBanner from "@/components/common/PageBanner";
import { getPageBanner, site } from "@/data";
import SitemapContent from "@/components/sitemap/SitemapContent";

export default function SitemapPage() {
  return (
    <main>
      <PageBanner title={getPageBanner("sitemap").title || "sitemap"} />
      <SitemapContent />
    </main>
  );
}
