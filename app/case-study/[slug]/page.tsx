import { notFound } from "next/navigation";
import PageBanner, { BreadcrumbItem } from "@/components/common/PageBanner";
import CaseStudyDetailContent from "@/components/case-study/CaseStudyDetailContent";
import { buildBreadcrumbs, pageBannerTitle, site } from "@/data";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return site.caseStudies.items
    .filter((item: any) => item.slug)
    .map((item: any) => ({
      slug: item.slug,
    }));
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const caseStudy = site.caseStudies.items.find((s: any) => s.slug === slug);

  if (!caseStudy) {
    notFound();
  }

  const breadcrumbs: BreadcrumbItem[] = buildBreadcrumbs(
    { label: "About Us", href: "/about" },
    { label: pageBannerTitle("case-study", "Case Study"), href: "/case-study" },
    { label: caseStudy.title }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("case-study-detail", "Case Study Detail")}
        breadcrumbs={breadcrumbs}
      />
      <CaseStudyDetailContent caseStudy={caseStudy} />
    </main>
  );
}
