import PageBanner from "@/components/common/PageBanner";
import EventsContent from "@/components/events/EventsContent";

export default function EventsPage() {
  return (
    <main>
      <PageBanner title="Events" />
      <EventsContent />
    </main>
  );
}
