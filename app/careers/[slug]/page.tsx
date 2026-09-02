import { notFound } from "next/navigation";
import PageBanner, {
  type BreadcrumbItem,
} from "@/components/common/PageBanner";
import JobDetailContent from "@/components/careers/JobDetailContent";
import {
  buildBreadcrumbs,
  getAllJobSlugs,
  getJobBySlug,
  pageBannerTitle,
} from "@/data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllJobSlugs().map((slug) => ({ slug }));
}

export default async function CareerDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const job = getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const breadcrumbs: BreadcrumbItem[] = buildBreadcrumbs(
    { label: pageBannerTitle("careers", "Careers"), href: "/careers" },
    { label: job.title }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("career-detail", "Career Details")}
        breadcrumbs={breadcrumbs}
      />
      <JobDetailContent job={job} />
    </main>
  );
}
