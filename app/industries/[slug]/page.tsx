import { notFound } from "next/navigation";
import PageBanner, { BreadcrumbItem } from "@/components/common/PageBanner";
import IndustryDetailContent from "@/components/industries/IndustryDetailContent";
import { site } from "@/data";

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

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: industry.title },
  ];

  return (
    <main>
      <PageBanner title="Industry Details" breadcrumbs={breadcrumbs} />
      <IndustryDetailContent industry={industry} />
    </main>
  );
}
