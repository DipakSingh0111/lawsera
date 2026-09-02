import { notFound } from "next/navigation";
import PageBanner, { type BreadcrumbItem } from "@/components/common/PageBanner";
import NewsDetailContent from "@/components/news/NewsDetailContent";
import {
  buildBreadcrumbs,
  getAllNewsSlugs,
  getNewsBySlug,
  pageBannerTitle,
  site,
} from "@/data";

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

  const breadcrumbs: BreadcrumbItem[] = buildBreadcrumbs(
    { label: "Resources", href: "/client-resource" },
    { label: pageBannerTitle("news", "News & Media"), href: "/news" },
    { label: post.title }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("news-detail", "News Detail")}
        breadcrumbs={breadcrumbs}
      />
      <NewsDetailContent post={post} relatedPosts={site.newsMedia.posts} />
    </main>
  );
}
