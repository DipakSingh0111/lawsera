import PageBanner from "@/components/common/PageBanner";
import PublicationsContent from "@/components/publications/PublicationsContent";
import { publications } from "@/data";

export default function PublicationsPage() {
  return (
    <main>
      <PageBanner title={publications.bannerTitle} />
      <PublicationsContent />
    </main>
  );
}
