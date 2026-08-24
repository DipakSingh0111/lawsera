import { notFound } from "next/navigation";
import PageBanner, { BreadcrumbItem } from "@/components/common/PageBanner";
import IndustryDetailContent from "@/components/industries/IndustryDetailContent";
import { industries } from "@/data";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return industries.items
    .filter((industry) => industry.slug)
    .map((industry) => ({
      slug: industry.slug,
    }));
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const industry = industries.items.find((s) => s.slug === slug);

  if (!industry || !industry.details) {
    notFound();
  }

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Industries", href: "/industries" },
    { label: industry.title },
  ];

  return (
    <main>
      <PageBanner title={industry.title} breadcrumbs={breadcrumbs} />
      <IndustryDetailContent industry={industry} />
    </main>
  );
}
