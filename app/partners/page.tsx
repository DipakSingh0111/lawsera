import PageBanner from "@/components/common/PageBanner";
import { getPageBanner, site } from "@/data";

export default function PartnersPage() {
  return (
    <main>
      <PageBanner title={getPageBanner("partners").title || "partners"} />
    </main>
  );
}
