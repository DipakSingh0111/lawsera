import { notFound } from "next/navigation";
import { buildBreadcrumbs, getEventBySlug, pageBannerTitle, site } from "@/data";
import PageBanner from "@/components/common/PageBanner";
import EventRegisterContent from "@/components/events/EventRegisterContent";

export async function generateStaticParams() {
  return site.events.items
    .filter((item: any) => item.slug)
    .map((item: any) => ({
      slug: item.slug,
    }));
}

export default async function EventRegisterPage({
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
    { label: pageBannerTitle("events", "Events"), href: "/events" },
    {
      label: (event as any).title,
      href: `/events/${resolvedParams.slug}`,
    },
    { label: "Register" }
  );

  return (
    <main className="min-h-screen bg-[#fcfaf7]">
      <PageBanner
        title={pageBannerTitle("event-register", "Event Registration")}
        breadcrumbs={breadcrumbs}
        backgroundImage={(event as any).image}
      />
      <EventRegisterContent event={event as any} />
    </main>
  );
}
