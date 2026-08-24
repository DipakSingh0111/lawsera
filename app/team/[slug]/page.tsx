import { notFound } from "next/navigation";
import PageBanner, {
  type BreadcrumbItem,
} from "@/components/common/PageBanner";
import TeamDetailContent from "@/components/team/TeamDetailContent";
import { team, getTeamMemberBySlug, getAllTeamSlugs } from "@/data";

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

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Our Team", href: "/team" },
    { label: member.name },
  ];

  return (
    <main>
      <PageBanner title={member.name} breadcrumbs={breadcrumbs} />
      <TeamDetailContent member={member} />
    </main>
  );
}
