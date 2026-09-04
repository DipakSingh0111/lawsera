"use client";

import { useEffect, useState } from "react";
import PageBanner from "@/components/common/PageBanner";
import ServiceDetailContent from "@/components/services/ServiceDetailContent";
import {
  buildBreadcrumbs,
  getServiceBySlug,
  pageBannerTitle,
  type ServiceItem,
} from "@/data";

type Props = {
  initialService: ServiceItem;
};

export default function ServiceDetailPageClient({ initialService }: Props) {
  const [service, setService] = useState(initialService);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setService(initialService);
  }, [initialService]);

  useEffect(() => {
    const onPopState = () => {
      const slug = window.location.pathname.split("/").filter(Boolean).pop();
      if (!slug) return;
      const next = getServiceBySlug(slug);
      if (next?.details) setService(next as ServiceItem);
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const handleSelectService = (next: ServiceItem) => {
    if (!next?.slug || next.slug === service.slug) return;
    const resolved = getServiceBySlug(next.slug);
    if (!resolved?.details) return;
    setService(resolved as ServiceItem);
    window.history.pushState(
      { slug: resolved.slug },
      "",
      `/services/${resolved.slug}`,
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const breadcrumbs = buildBreadcrumbs(
    { label: pageBannerTitle("services", "Our Services"), href: "/services" },
    { label: service.title },
  );

  return (
    <main className="bg-[#f7f5f2]">
      <PageBanner
        title={pageBannerTitle("service-detail", "Service Detail")}
        breadcrumbs={breadcrumbs}
      />
      <ServiceDetailContent
        service={service}
        currentSlug={service.slug}
        onSelectService={handleSelectService}
      />
    </main>
  );
}
