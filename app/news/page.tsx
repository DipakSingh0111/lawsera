import PageBanner from "@/components/common/PageBanner";
import { getPageBanner, site } from "@/data";
import LatestNews from "@/components/LatestNews";

export default function NewsPage() {
  const page = getPageBanner("news");
  const breadcrumbs = [
    { label: site.pages.homeLabel || "Home", href: "/" },
    { label: page.title || "News & Media" },
  ];

  return (
    <main>
      <PageBanner title={page.title || "News & Media"} breadcrumbs={breadcrumbs} />
      <LatestNews />
    </main>
  );
}
