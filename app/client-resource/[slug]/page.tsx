import { notFound } from "next/navigation";
import PageBanner, { BreadcrumbItem } from "@/components/common/PageBanner";
import ClientResourceDetailContent from "@/components/clientResource/ClientResourceDetailContent";
import { site } from "@/data";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return site.clientResource.popularResources
    .filter((item: any) => item.slug)
    .map((item: any) => ({
      slug: item.slug,
    }));
}

export default async function ClientResourceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const resource = site.clientResource.popularResources.find((r: any) => r.slug === slug);

  if (!resource) {
    notFound();
  }

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Client Resource", href: "/client-resource" },
    { label: resource.title },
  ];

  // Get recent/related resources (excluding the current one)
  const relatedResources = site.clientResource.popularResources
    .filter((item: any) => item.id !== resource.id)
    .slice(0, 4);

  return (
    <main>
      <PageBanner title="Client Resource Details" breadcrumbs={breadcrumbs} />
      <ClientResourceDetailContent 
        resource={resource} 
        relatedResources={relatedResources} 
      />
    </main>
  );
}
