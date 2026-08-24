import PageBanner from "@/components/common/PageBanner";
import AwardsRecognitionContent from "@/components/awards/AwardsRecognitionContent";
import { awardsRecognition } from "@/data";

export default function AwardsRecognitionPage() {
  return (
    <main>
      <PageBanner title={awardsRecognition.bannerTitle} />
      <AwardsRecognitionContent />
    </main>
  );
}
