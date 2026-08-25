import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import PublicationDetailContent from "@/components/publications/PublicationDetailContent";

export default async function PublicationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  
  const filePath = path.join(process.cwd(), "data", "lawsera.json");
  const lawseraData = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const publication = lawseraData.publications.items.find(
    (item: any) => item.slug === resolvedParams.slug
  );

  if (!publication) {
    notFound();
  }

  // Get recent/related publications (excluding the current one)
  const relatedPublications = lawseraData.publications.items
    .filter((item: any) => item.id !== publication.id)
    .slice(0, 4);

  return (
    <main className="min-h-screen bg-[#fcfaf7]">
      {/* Banner */}
      <div className="relative bg-[#0a2f2c] pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay pointer-events-none">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${publication.image})` }}
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6">
            Publications Detail
          </h1>
          <div className="flex items-center gap-2 text-sm text-gray-300 font-medium">
            <span className="hover:text-[#c5a059] transition-colors cursor-pointer">Home</span>
            <span>-</span>
            <span className="hover:text-[#c5a059] transition-colors cursor-pointer">Publication</span>
            <span>-</span>
            <span className="text-[#c5a059]">Publications Detail</span>
          </div>
        </div>
      </div>

      <PublicationDetailContent 
        publication={publication} 
        relatedPublications={relatedPublications} 
      />
    </main>
  );
}
