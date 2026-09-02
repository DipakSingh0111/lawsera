import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle } from "@/data";
import EventsContent from "@/components/events/EventsContent";

export default function EventsPage() {
  const breadcrumbs = buildBreadcrumbs({
    label: pageBannerTitle("events", "Events"),
  });

  return (
    <main>
      <PageBanner
        title={pageBannerTitle("events", "Events")}
        breadcrumbs={breadcrumbs}
      />
      <EventsContent />
    </main>
  );
}
