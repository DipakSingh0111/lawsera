import PageBanner from "@/components/common/PageBanner";
import { getPageBanner, site } from "@/data";
import EventsContent from "@/components/events/EventsContent";

export default function EventsPage() {
  return (
    <main>
      <PageBanner title={getPageBanner("events").title || "events"} />
      <EventsContent />
    </main>
  );
}
