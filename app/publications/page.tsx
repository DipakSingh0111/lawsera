import PageBanner from "@/components/common/PageBanner";
import PublicationsContent from "@/components/publications/PublicationsContent";
import { pages } from "@/data";

export default function PublicationsPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: pages['publications'].title || "Publications" },
  ];

  return (
    <main>
      <PageBanner title={pages['publications'].title} breadcrumbs={breadcrumbs} />
      <PublicationsContent />
    </main>
  );
}
