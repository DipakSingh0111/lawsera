import PageBanner from "@/components/common/PageBanner";
import AwardsRecognitionContent from "@/components/awards/AwardsRecognitionContent";
import { pages } from "@/data";

export default function AwardsRecognitionPage() {
  return (
    <main>
      <PageBanner title={pages['awards-recognition'].title} />
      <AwardsRecognitionContent />
    </main>
  );
}
