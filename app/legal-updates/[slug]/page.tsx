import { notFound } from "next/navigation";
import PageBanner, { BreadcrumbItem } from "@/components/common/PageBanner";
import LegalUpdateDetailContent from "@/components/legal-updates/LegalUpdateDetailContent";
import site from "@/data";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return site.legalUpdates.posts
    .filter((item) => item.slug)
    .map((item) => ({
      slug: item.slug,
    }));
}

export default async function LegalUpdateDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = site.legalUpdates.posts.find((p) => p.slug === slug);

  if (!post || !post.legalDetails) {
    notFound();
  }

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Legal Updates", href: "/legal-updates" },
    { label: "Legal Updates Detail" },
  ];

  return (
    <main>
      <PageBanner title="Legal Updates Detail" breadcrumbs={breadcrumbs} />
      <LegalUpdateDetailContent post={post} relatedPosts={site.legalUpdates.posts} />
    </main>
  );
}
