import Image from "next/image";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { site, SectionProps, PublicationsData } from "@/data";

export default function PublicationsContent(
  {
    data: data,
    className: className
  }: SectionProps<PublicationsData> = {}
) {
  const publications = data || site.publications;
  return (
    <section className="w-full bg-[#f4f6f5] ls-section font-sans select-none">
      <div className="ls-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {publications.items.map((item: any) => (
            <Link
              key={item.id}
              href={`/publications/${item.slug}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100/80 hover:shadow-[0_14px_40px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col h-full"
            >
              {/* Image + badge */}
              <div className="relative w-full h-[200px] sm:h-[210px] overflow-hidden bg-gray-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-[#e8d5b5] text-[#5c4030] text-[10px] font-bold tracking-[0.12em] uppercase px-3 py-1.5 rounded-md shadow-sm">
                  {item.category}
                </span>
              </div>

              {/* Body */}
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <h3 className="text-lg sm:text-xl font-serif font-bold text-[#0a2f2c] leading-snug min-h-[3.25rem] sm:min-h-[3.5rem] line-clamp-2 group-hover:text-[#cda872] transition-colors">
                  {item.title}
                </h3>

                {/* Short gold underline under title */}
                <span className="mt-3 mb-4 block w-12 h-[2px] bg-[#d4a017] shrink-0" />

                <div className="flex items-center gap-2 text-[#c47a2c] text-base mb-3 shrink-0">
                  <Calendar size={15} strokeWidth={1.75} />
                  <span className="font-medium">{item.date}</span>
                </div>

                <p className="text-gray-500 text-base leading-relaxed font-light min-h-[4.75rem] line-clamp-3">
                  {item.description}
                </p>

                <div className="mt-auto pt-5 flex justify-end">
                  <span className="w-8 h-8 rounded-full flex items-center justify-center text-[#0a2f2c] group-hover:text-[#cda872] transition-colors">
                    <ArrowRight size={18} strokeWidth={2} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
