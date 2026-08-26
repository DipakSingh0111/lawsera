"use client";

import PageBanner from "@/components/common/PageBanner";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import FeaturesList from "@/components/contact/FeaturesList";
import MapSection from "@/components/contact/MapSection";
import { Reveal } from "@/components/ui/Reveal";
import { getPageBanner, site } from "@/data";

export default function ContactPage() {
  const page = getPageBanner("contact");
  const breadcrumbs = [
    { label: site.pages.homeLabel || "Home", href: "/" },
    { label: page.title || "Contact Us" },
  ];

  return (
    <main className="bg-white">
      <PageBanner title={page.title || "Contact Us"} breadcrumbs={breadcrumbs} />

      <section className="relative overflow-hidden">
        <div className="absolute left-[-12%] top-[18%] opacity-[0.04] pointer-events-none z-0 select-none">
          <img
            src={site.contact.watermarkImage || "/images/about-scales.jpg"}
            alt=""
            className="h-[720px] w-auto object-contain"
          />
        </div>

        <div className="ls-container py-16 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <Reveal direction="left">
              <ContactInfo />
            </Reveal>
            <Reveal direction="right" delay={0.08}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="w-full border-y border-gray-100 bg-[#f7f5f2] py-12 lg:py-14">
        <div className="ls-container">
          <FeaturesList />
        </div>
      </section>

      <section className="ls-container py-16 lg:py-24">
        <Reveal>
          <MapSection />
        </Reveal>
      </section>
    </main>
  );
}
