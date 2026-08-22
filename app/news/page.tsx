import PageBanner from "@/components/common/PageBanner";
import LatestNews from "@/components/LatestNews";

export default function NewsPage() {
  return (
    <main>
      <PageBanner title="News & Media" />
      <LatestNews />
    </main>
  );
}
