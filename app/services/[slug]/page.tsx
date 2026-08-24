import { notFound } from "next/navigation";
import PageBanner, { BreadcrumbItem } from "@/components/common/PageBanner";
import ServiceDetailContent from "@/components/services/ServiceDetailContent";
import { services } from "@/data";



interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.items.find((s) => s.slug === slug);

  if (!service || !service.details) {
    notFound();
  }

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.title },
  ];

  return (
    <main>
      <PageBanner title={service.title} breadcrumbs={breadcrumbs} />
      <ServiceDetailContent service={service} />
    </main>
  );
}
