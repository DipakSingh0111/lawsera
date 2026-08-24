import PageBanner from "@/components/common/PageBanner";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import FeaturesList from "@/components/contact/FeaturesList";
import MapSection from "@/components/contact/MapSection";

export default function ContactPage() {
  return (
    <main className="bg-[#fdfcfb]">
      <PageBanner title="Contact" />
      
      {/* Top Section: Info and Form */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative overflow-hidden">
        {/* Decorative Watermark */}
        <div className="absolute left-[-10%] top-20 opacity-5 pointer-events-none z-0">
          <img
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop"
            alt="Watermark"
            className="h-[600px] w-auto object-contain mix-blend-multiply"
          />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start relative z-10">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>

      {/* Middle Section: Features List */}
      <div className="w-full bg-[#f8f6f2] border-y border-[#e8ded0]/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FeaturesList />
        </div>
      </div>

      {/* Bottom Section: Map */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <MapSection />
      </div>
    </main>
  );
}
