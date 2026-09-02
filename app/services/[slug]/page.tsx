import { notFound } from "next/navigation";
import PageBanner, { BreadcrumbItem } from "@/components/common/PageBanner";
import ServiceDetailContent from "@/components/services/ServiceDetailContent";
import { buildBreadcrumbs, getServiceBySlug, pageBannerTitle } from "@/data";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service || !service.details) {
    notFound();
  }

  const breadcrumbs: BreadcrumbItem[] = buildBreadcrumbs(
    { label: pageBannerTitle("services", "Our Services"), href: "/services" },
    { label: service.title }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("service-detail", "Service Detail")}
        breadcrumbs={breadcrumbs}
      />
      <ServiceDetailContent service={service} />
    </main>
  );
}
