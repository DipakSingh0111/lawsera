"use client";

import ResourceSectionHeader from "./ResourceSectionHeader";
import ResourceTopics from "./ResourceTopics";
import PopularResources from "./PopularResources";
import DownloadsTools from "./DownloadsTools";

export default function ClientResourceContent() {
  return (
    <div className="w-full bg-[#fcfbf9] pb-12 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Browse by Topic Section */}
        <section>
          <ResourceSectionHeader title="Browse by Topic" />
          <ResourceTopics />
        </section>

        {/* Popular Resources Section */}
        <section>
          <ResourceSectionHeader title="Popular Resources" />
          <PopularResources />
        </section>

        {/* Downloads & Tools Section */}
        <section>
          <ResourceSectionHeader title="Downloads & Tools" />
          <DownloadsTools />
        </section>

      </div>
    </div>
  );
}
