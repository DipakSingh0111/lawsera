import PageBanner from "@/components/common/PageBanner";
import { getPageBanner, site } from "@/data";
import TermsContent from "@/components/terms/TermsContent";

export default function TermsAndConditions() {
  return (
    <main>
      <PageBanner title={getPageBanner("terms-and-conditions").title || "terms-and-conditions"} />
      <TermsContent />
    </main>
  );
}
