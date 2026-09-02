import { notFound } from "next/navigation";
import PageBanner, { BreadcrumbItem } from "@/components/common/PageBanner";
import IndustryDetailContent from "@/components/industries/IndustryDetailContent";
import { buildBreadcrumbs, pageBannerTitle, site } from "@/data";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return site.industries.items
    .filter((industry: any) => industry.slug)
    .map((industry: any) => ({
      slug: industry.slug,
    }));
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const industry = site.industries.items.find((s: any) => s.slug === slug);

  if (!industry) {
    notFound();
  }

  const breadcrumbs: BreadcrumbItem[] = buildBreadcrumbs(
    { label: "Resources", href: "/client-resource" },
    {
      label: pageBannerTitle("industries", "Industries"),
      href: "/industries",
    },
    { label: (industry as any).name || industry.title }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("industry-detail", "Industries Detail")}
        breadcrumbs={breadcrumbs}
      />
      <IndustryDetailContent industry={industry} />
    </main>
  );
}
