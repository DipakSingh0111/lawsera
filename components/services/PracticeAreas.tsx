import React from "react";
import lawseraData from "@/data/lawsera.json";
import Image from "next/image";
import Link from "next/link";
import {
  Gavel,
  Briefcase,
  Scale,
  Home,
  UserCheck,
  Cross,
  ArrowRight,
} from "lucide-react";

const practiceAreas = [
  {
    title: "Criminal Law",
    description:
      "Defense representation for various criminal charges. Investigations, evidence analysis, bail applications and more.",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop",
    icon: Gavel,
  },
  {
    title: "Corporate Law",
    description:
      "Legal advocacy for businesses and corporations. Contracts, compliance, mergers, and strategic legal guidance.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
    icon: Briefcase,
  },
  {
    title: "Family Law",
    description:
      "Compassionate legal support for family matters including divorce, custody, support, and property settlements.",
    image:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800&auto=format&fit=crop",
    icon: Scale, // Family Law Scale Icon
  },
  {
    title: "Real Estate Law",
    description:
      "Assistance with property transactions, leases, agreements, and real estate disputes. Secure your property rights with confidence.",
    image:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop",
    icon: Home,
  },
  {
    title: "Personal Injury Law",
    description:
      "Fight for the compensation you deserve. We handle accident claims, negligence cases, and injury-related disputes.",
    image:
      "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800&auto=format&fit=crop",
    icon: UserCheck, // Injury/Person Shield Icon
  },
  {
    title: "Health Care Policy",
    description:
      "Expert guidance on healthcare regulations, compliance, and legal challenges in the healthcare industry.",
    image:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=800&auto=format&fit=crop",
    icon: Cross, // Medical Symbol Icon
  },
];

export default function PracticeAreas() {
  return (
    <section className="w-full bg-[#faf8f5] py-20 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
          {practiceAreas.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                {/* Absolute Link covering the entire card */}
                <Link
                  href={`/services/${item.title.toLowerCase().replace(/ /g, "-")}`}
                  className="absolute inset-0 z-30"
                >
                  <span className="sr-only">View {item.title} details</span>
                </Link>

                <div>
                  {/* Top Image Container (Overflow Visible to show full icon) */}
                  <div className="relative w-full h-48 rounded-xl mb-10">
                    {/* Image Mask Wrapper */}
                    <div className="relative w-full h-full rounded-xl overflow-hidden z-10">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Floating Icon Badge - Fixed position & z-index */}
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-14 h-14 bg-[#072d23] rounded-2xl border-4 border-white flex items-center justify-center shadow-lg z-20">
                      <IconComponent
                        className="w-6 h-6 text-[#c5a059]"
                        strokeWidth={1.75}
                      />
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="text-center px-2 relative z-10">
                    <h3 className="text-2xl font-serif font-semibold text-[#111111] mb-2 group-hover:text-[#cda872] transition-colors">
                      {item.title}
                    </h3>

                    {/* Gold Divider Line */}
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <span className="w-8 h-[1px] bg-[#c5a059]/40" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059]" />
                      <span className="w-8 h-[1px] bg-[#c5a059]/40" />
                    </div>

                    <p className="text-gray-600 text-base leading-relaxed mb-6 font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Read More Link (changed to span since whole card is clickable) */}
                <div className="text-center pb-2 relative z-10">
                  <span className="inline-flex items-center gap-2 text-[#c5a059] font-medium text-base group-hover:text-[#072d23] transition-colors group/link">
                    <span>{lawseraData.ui.buttons.readMore}</span>
                    <ArrowRight
                      size={15}
                      className="group-hover/link:translate-x-1 transition-transform"
                    />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
