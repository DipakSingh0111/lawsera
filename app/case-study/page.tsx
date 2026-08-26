import PageBanner from "@/components/common/PageBanner";
import { getPageBanner, site } from "@/data";
import CaseStudyContent from "@/components/caseStudy/CaseStudyContent";

export default function CaseStudyPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: getPageBanner("case-study").title || "Case Study" },
  ];

  return (
    <main>
      <PageBanner title={getPageBanner("case-study").title || "Case Study"} breadcrumbs={breadcrumbs} />
      <CaseStudyContent />
    </main>
  );
}
