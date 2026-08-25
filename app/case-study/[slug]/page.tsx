import { notFound } from "next/navigation";
import PageBanner, { BreadcrumbItem } from "@/components/common/PageBanner";
import CaseStudyDetailContent from "@/components/case-study/CaseStudyDetailContent";
import site from "@/data";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return site.caseStudies.items
    .filter((item) => item.slug)
    .map((item) => ({
      slug: item.slug,
    }));
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const caseStudy = site.caseStudies.items.find((s) => s.slug === slug);

  if (!caseStudy || !caseStudy.details) {
    notFound();
  }

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Case Study", href: "/case-study" },
    { label: "Case Study Detail" },
  ];

  return (
    <main>
      <PageBanner title="Case Study Detail" breadcrumbs={breadcrumbs} />
      <CaseStudyDetailContent caseStudy={caseStudy} />
    </main>
  );
}
