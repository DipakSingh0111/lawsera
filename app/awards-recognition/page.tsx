import PageBanner from "@/components/common/PageBanner";
import AwardsRecognitionContent from "@/components/awards/AwardsRecognitionContent";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";

export default function AwardsRecognitionPage() {
  const breadcrumbs = buildBreadcrumbs(
    { label: "About Us", href: "/about" },
    { label: pageBannerTitle("awards-recognition", "Awards Recognition") }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("awards-recognition", "Awards Recognition")}
        breadcrumbs={breadcrumbs}
      />
      <AwardsRecognitionContent />
    </main>
  );
}
