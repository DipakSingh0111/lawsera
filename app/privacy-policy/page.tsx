import PageBanner from "@/components/common/PageBanner";
import { buildBreadcrumbs, pageBannerTitle, site } from "@/data";
import TermsContent from "@/components/terms/TermsContent";

export default function PrivacyPolicy() {
  const title = pageBannerTitle("privacy-policy", "Privacy Policy");
  const breadcrumbs = buildBreadcrumbs({ label: title });

  return (
    <main>
      <PageBanner title={title} breadcrumbs={breadcrumbs} />
      <TermsContent key="privacy-policy" data={site.privacy} />
    </main>
  );
}
