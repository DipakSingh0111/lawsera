import { notFound } from "next/navigation";
import PageBanner, { BreadcrumbItem } from "@/components/common/PageBanner";
import BlogDetailContent from "@/components/blogs/BlogDetailContent";
import site from "@/data";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return site.blog.posts
    .filter((item) => item.slug)
    .map((item) => ({
      slug: item.slug,
    }));
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const blogPost = site.blog.posts.find((p) => p.slug === slug);

  if (!blogPost || !blogPost.details) {
    notFound();
  }

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blogs" },
    { label: "Blogs Details" },
  ];

  return (
    <main>
      <PageBanner title="Blogs Details" breadcrumbs={breadcrumbs} />
      <BlogDetailContent post={blogPost} recentPosts={site.blog.posts} />
    </main>
  );
}
