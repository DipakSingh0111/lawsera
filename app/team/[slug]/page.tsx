import { notFound } from "next/navigation";
import PageBanner, {
  type BreadcrumbItem,
} from "@/components/common/PageBanner";
import TeamDetailContent from "@/components/team/TeamDetailContent";
import { getTeamMemberBySlug, getAllTeamSlugs } from "@/data";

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
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/team" },
    { label: member.name },
  ];

  return (
    <main>
      <PageBanner title="Team Details" breadcrumbs={breadcrumbs} />
      <TeamDetailContent member={member} />
    </main>
  );
}
