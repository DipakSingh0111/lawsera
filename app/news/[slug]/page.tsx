import { notFound } from "next/navigation";
import PageBanner, { type BreadcrumbItem } from "@/components/common/PageBanner";
import NewsDetailContent from "@/components/news/NewsDetailContent";
import { getAllNewsSlugs, getNewsBySlug, site , getPageBanner } from "@/data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllNewsSlugs().map((slug) => ({ slug }));
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getNewsBySlug(slug);

  if (!post || !post.details) {
    notFound();
  }

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "News & Media", href: "/news" },
    { label: post.title },
  ];

  return (
    <main>
      <PageBanner title={getPageBanner("news-detail").title || "News Detail"} breadcrumbs={breadcrumbs} />
      <NewsDetailContent post={post} relatedPosts={site.newsMedia.posts} />
    </main>
  );
}
