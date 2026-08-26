import { notFound } from "next/navigation";
import PageBanner, { BreadcrumbItem } from "@/components/common/PageBanner";
import LegalUpdateDetailContent from "@/components/legal-updates/LegalUpdateDetailContent";
import { site , getPageBanner } from "@/data";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return site.legalUpdates.posts
    .filter((item: any) => item.slug)
    .map((item: any) => ({
      slug: item.slug,
    }));
}

export default async function LegalUpdateDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = site.legalUpdates.posts.find((p: any) => p.slug === slug);

  if (!post || !post.legalDetails) {
    notFound();
  }

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Legal Updates", href: "/legal-updates" },
    { label: post.title },
  ];

  return (
    <main>
      <PageBanner title={getPageBanner("legal-update-detail").title || "Legal Updates Detail"} breadcrumbs={breadcrumbs} />
      <LegalUpdateDetailContent post={post} relatedPosts={site.legalUpdates.posts} />
    </main>
  );
}
