import { notFound } from "next/navigation";
import PageBanner, { BreadcrumbItem } from "@/components/common/PageBanner";
import BlogDetailContent from "@/components/blogs/BlogDetailContent";
import { buildBreadcrumbs, pageBannerTitle, site } from "@/data";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return site.blog.posts
    .filter((item: any) => item.slug)
    .map((item: any) => ({
      slug: item.slug,
    }));
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const blogPost = site.blog.posts.find((p: any) => p.slug === slug);

  if (!blogPost) {
    notFound();
  }

  // Attach shared details
  blogPost.details = site.blogDetail.shared;

  const breadcrumbs: BreadcrumbItem[] = buildBreadcrumbs(
    { label: pageBannerTitle("blogs", "Blogs"), href: "/blogs" },
    { label: blogPost.title }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("blog-detail", "Blogs Details")}
        breadcrumbs={breadcrumbs}
      />
      <BlogDetailContent post={blogPost} recentPosts={site.blog.posts} />
    </main>
  );
}
