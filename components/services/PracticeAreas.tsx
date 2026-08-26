"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getIcon, site } from "@/data";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

export default function PracticeAreas() {
  const services = site.services;

  return (
    <section className="w-full bg-[#faf8f5] py-16 sm:py-20">
      <div className="ls-container">
        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
          {services.items.map((item) => {
            const IconComponent = getIcon(item.icon);
            return (
              <StaggerItem key={item.id}>
                <div className="group relative bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm hover:shadow-md ls-hover-lift flex flex-col justify-between h-full">
                  <Link
                    href={item.link || `/services/${item.slug}`}
                    className="absolute inset-0 z-30"
                  >
                    <span className="sr-only">View {item.title} details</span>
                  </Link>

                  <div>
                    <div className="relative w-full h-48 rounded-xl mb-10">
                      <div className="relative w-full h-full rounded-xl overflow-hidden z-10">
                        <Image
                          src={item.bgImage}
                          alt={item.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-14 h-14 bg-[#072d23] rounded-2xl border-4 border-white flex items-center justify-center shadow-lg z-20">
                        <IconComponent
                          className="w-6 h-6 text-[#c5a059]"
                          strokeWidth={1.75}
                        />
                      </div>
                    </div>

                    <div className="text-center px-2 relative z-10">
                      <h3 className="text-2xl font-serif font-semibold text-[#111111] mb-2 group-hover:text-[#cda872] transition-colors">
                        {item.title}
                      </h3>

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

                  <div className="text-center pb-2 relative z-10">
                    <span className="inline-flex items-center gap-2 text-[#c5a059] font-medium text-base group-hover:text-[#072d23] transition-colors group/link">
                      <span>{site.ui.buttons.readMore}</span>
                      <ArrowRight
                        size={15}
                        className="group-hover/link:translate-x-1 transition-transform"
                      />
                    </span>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
