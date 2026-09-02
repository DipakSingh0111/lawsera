import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";
import CaseStudyContent from "@/components/caseStudy/CaseStudyContent";

export default function CaseStudyPage() {
  const breadcrumbs = buildBreadcrumbs(
    { label: "About Us", href: "/about" },
    { label: pageBannerTitle("case-study", "Case Study") }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("case-study", "Case Study")}
        breadcrumbs={breadcrumbs}
      />
      <CaseStudyContent />
    </main>
  );
}
