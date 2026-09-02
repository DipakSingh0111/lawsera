import { notFound } from "next/navigation";
import { buildBreadcrumbs, pageBannerTitle, site } from "@/data";
import PageBanner from "@/components/common/PageBanner";
import PublicationDetailContent from "@/components/publications/PublicationDetailContent";

export async function generateStaticParams() {
  return site.publications.items
    .filter((item: any) => item.slug)
    .map((item: any) => ({
      slug: item.slug,
    }));
}

export default async function PublicationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;

  const publication = site.publications.items.find(
    (item: any) => item.slug === resolvedParams.slug
  );

  if (!publication) {
    notFound();
  }

  // Attach details to the publication object
  publication.details = site.publicationDetail.bySlug[resolvedParams.slug];

  // Get recent/related publications (excluding the current one)
  const relatedPublications = site.publications.items
    .filter((item: any) => item.id !== publication.id)
    .slice(0, 4);

  const breadcrumbs = buildBreadcrumbs(
    { label: "Resources", href: "/client-resource" },
    {
      label: pageBannerTitle("publications", "Publications"),
      href: "/publications",
    },
    { label: publication.title }
  );

  return (
    <main className="min-h-screen bg-[#fcfaf7]">
      <PageBanner
        title={pageBannerTitle("publication-detail", "Publications Detail")}
        breadcrumbs={breadcrumbs}
        backgroundImage={publication.image}
      />

      <PublicationDetailContent
        publication={publication}
        relatedPublications={relatedPublications}
      />
    </main>
  );
}
