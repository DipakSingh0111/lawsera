import { notFound } from "next/navigation";
import { buildBreadcrumbs, getEventBySlug, pageBannerTitle, site } from "@/data";
import PageBanner from "@/components/common/PageBanner";
import EventDetailContent from "@/components/events/EventDetailContent";

export async function generateStaticParams() {
  return site.events.items
    .filter((item: any) => item.slug)
    .map((item: any) => ({
      slug: item.slug,
    }));
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;

  const event = getEventBySlug(resolvedParams.slug);

  if (!event) {
    notFound();
  }

  const breadcrumbs = buildBreadcrumbs(
    { label: "Resources", href: "/client-resource" },
    { label: pageBannerTitle("events", "Events"), href: "/events" },
    { label: event.title }
  );

  return (
    <main className="min-h-screen bg-[#fcfaf7]">
      <PageBanner
        title={pageBannerTitle("event-detail", "Events Detail")}
        breadcrumbs={breadcrumbs}
        backgroundImage={event.image}
      />

      <EventDetailContent event={event} />
    </main>
  );
}
