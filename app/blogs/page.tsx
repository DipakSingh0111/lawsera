import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";
import BlogSection from "@/components/BlogSection";

export default function BlogsPage() {
  const breadcrumbs = buildBreadcrumbs({
    label: pageBannerTitle("blogs", "Blogs"),
  });

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("blogs", "Blogs")}
        breadcrumbs={breadcrumbs}
      />
      <BlogSection />
    </main>
  );
}
