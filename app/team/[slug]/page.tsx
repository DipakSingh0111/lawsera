import { notFound } from "next/navigation";
import PageBanner, {
  type BreadcrumbItem,
} from "@/components/common/PageBanner";
import TeamDetailContent from "@/components/team/TeamDetailContent";
import {
  buildBreadcrumbs,
  getTeamMemberBySlug,
  getAllTeamSlugs,
  pageBannerTitle,
} from "@/data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllTeamSlugs().map((slug) => ({ slug }));
}

export default async function TeamDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);

  if (!member) {
    notFound();
  }

  const breadcrumbs: BreadcrumbItem[] = buildBreadcrumbs(
    { label: "About Us", href: "/about" },
    { label: pageBannerTitle("team", "Our Team"), href: "/team" },
    { label: member.name }
  );

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("team-detail", "Team Detail")}
        breadcrumbs={breadcrumbs}
      />
      <TeamDetailContent member={member} />
    </main>
  );
}
