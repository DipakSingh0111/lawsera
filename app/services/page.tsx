import PageBanner from "@/components/common/PageBanner";
import LegalAssistanceBanner from "@/components/services/LegalAssistanceBanner";
import PracticeAreas from "@/components/services/PracticeAreas";

export default function ServicesPage() {
  return (
    <main>
      <PageBanner title="Our Services" />
      <PracticeAreas />
      <LegalAssistanceBanner />
    </main>
  );
}
