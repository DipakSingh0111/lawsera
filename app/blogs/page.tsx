import PageBanner from "@/components/common/PageBanner";
import { getPageBanner, site } from "@/data";
import BlogSection from "@/components/BlogSection";

export default function BlogsPage() {
  return (
    <main>
      <PageBanner title={getPageBanner("blogs").title || "blogs"} />
      <BlogSection />
    </main>
  );
}
