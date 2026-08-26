import PageBanner from "@/components/common/PageBanner";
import { getPageBanner, site } from "@/data";
import CareersContent from "@/components/careers/CareersContent";

export default function CareersPage() {
  return (
    <main>
      <PageBanner title={getPageBanner("careers").title || "careers"} />
      <CareersContent />
    </main>
  );
}
