import PageBanner from "@/components/common/PageBanner";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import FeaturesList from "@/components/contact/FeaturesList";
import MapSection from "@/components/contact/MapSection";

export default function ContactPage() {
  return (
    <main>
      <PageBanner title="Contact" />
      <ContactInfo />
      <ContactForm />
      <FeaturesList />
      <MapSection />
    </main>
  );
}
