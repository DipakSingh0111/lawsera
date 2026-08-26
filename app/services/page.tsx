import PageBanner from "@/components/common/PageBanner";
import { getPageBanner, site } from "@/data";
import LegalAssistanceBanner from "@/components/services/LegalAssistanceBanner";
import PracticeAreas from "@/components/services/PracticeAreas";

export default function ServicesPage() {
  return (
    <main>
      <PageBanner title={getPageBanner("services").title || "services"} />
      <PracticeAreas />
      <LegalAssistanceBanner />
    </main>
  );
}
