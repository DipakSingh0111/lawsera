import { notFound } from "next/navigation";
import ServiceDetailPageClient from "@/components/services/ServiceDetailPageClient";
import { getServiceBySlug, site } from "@/data";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return site.services.items
    .filter((item: any) => item.slug)
    .map((item: any) => ({ slug: item.slug }));
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service || !service.details) {
    notFound();
  }

  return <ServiceDetailPageClient initialService={service} />;
}
