import { notFound } from "next/navigation";
import PageBanner, {
  type BreadcrumbItem,
} from "@/components/common/PageBanner";
import JobDetailContent from "@/components/careers/JobDetailContent";
import { getAllJobSlugs, getJobBySlug , getPageBanner } from "@/data";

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

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Career", href: "/careers" },
    { label: job.title },
  ];

  return (
    <main>
      <PageBanner title={getPageBanner("career-detail").title || "Career Details"} breadcrumbs={breadcrumbs} />
      <JobDetailContent job={job} />
    </main>
  );
}
