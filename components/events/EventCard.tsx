"use client";

import Image from "next/image";
import { site as lawseraData } from "@/data";
import Link from "next/link";
import { Clock, MapPin, ArrowRight } from "lucide-react";
import type { EventItem } from "@/data";

interface EventCardProps {
  event: EventItem;
  viewMode: "list" | "grid";
}

export default function EventCard({ event, viewMode }: EventCardProps) {
  if (viewMode === "list") {
    return (
      <article className="flex flex-col sm:flex-row bg-white border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] rounded-md overflow-hidden group hover:shadow-md transition-shadow duration-300">
        {/* Left Image */}
        <div className="relative w-full sm:w-[220px] md:w-[280px] lg:w-[360px] h-[220px] sm:h-auto shrink-0 overflow-hidden">
          <Image
            src={event.image}
            alt={event.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Date Overlay */}
          <div className="absolute top-4 left-4 bg-[#0a2f2c]/90 text-white w-16 h-[72px] flex flex-col items-center justify-center rounded-[3px] border border-white/20 backdrop-blur-sm z-10">
            <span className="text-[22px] font-bold leading-none">
              {event.dateDay}
            </span>
            <span className="text-[10px] font-bold tracking-widest mt-1 uppercase">
              {event.dateMonth}
            </span>
            <span className="text-[10px] font-medium opacity-80">
              {event.dateYear}
            </span>
          </div>
        </div>

        {/* Right Content */}
        <div className="p-6 sm:p-8 flex flex-col justify-center flex-1">
          <span className="text-[10px] font-bold tracking-widest text-[#d87d2b] uppercase mb-3">
            {event.category}
          </span>

          <h3 className="text-2xl lg:text-[28px] font-serif font-bold text-[#111111] mb-4 leading-[1.25] group-hover:text-[#0a2f2c] transition-colors line-clamp-2">
            <Link href={`/events/${event.slug}`}>{event.title}</Link>
          </h3>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-gray-600 mb-5">
            <div className="flex items-center gap-2">
              <Clock size={15} className="text-[#d87d2b]" />
              {event.time}
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={15} className="text-[#d87d2b]" />
              {event.location}
            </div>
          </div>

          <p className="text-gray-600 text-base font-light leading-relaxed mb-6 line-clamp-2">
            {event.description}
          </p>

          <div className="mt-auto">
            <Link
              href={`/events/${event.slug}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0a2f2c] text-white text-[11px] font-bold uppercase tracking-wider rounded-sm hover:bg-[#0d3b38] transition-colors"
            >{lawseraData.ui.buttons.viewDetails.toUpperCase()}<ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  // Grid View
  return (
    <article className="flex flex-col bg-white border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] rounded-md overflow-hidden group hover:shadow-md transition-shadow duration-300">
      <div className="relative w-full h-[240px] overflow-hidden">
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-[#0a2f2c]/90 text-white w-16 h-[72px] flex flex-col items-center justify-center rounded-[3px] border border-white/20 backdrop-blur-sm z-10">
          <span className="text-[22px] font-bold leading-none">
            {event.dateDay}
          </span>
          <span className="text-[10px] font-bold tracking-widest mt-1 uppercase">
            {event.dateMonth}
          </span>
          <span className="text-[10px] font-medium opacity-80">
            {event.dateYear}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <span className="text-[10px] font-bold tracking-widest text-[#d87d2b] uppercase mb-3">
          {event.category}
        </span>

        <h3 className="text-xl font-serif font-bold text-[#111111] mb-3 leading-snug group-hover:text-[#0a2f2c] transition-colors line-clamp-2">
          <Link href={`/events/${event.slug}`}>{event.title}</Link>
        </h3>

        <div className="flex flex-col gap-2 text-[13px] font-medium text-gray-600 mb-4">
          <div className="flex items-center gap-2">
            <Clock size={15} className="text-[#d87d2b]" />
            <span className="truncate">{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={15} className="text-[#d87d2b]" />
            <span className="truncate">{event.location}</span>
          </div>
        </div>

        <p className="text-gray-600 text-base font-light leading-relaxed mb-6 line-clamp-2">
          {event.description}
        </p>

        <div className="mt-auto">
          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0a2f2c] text-white text-[11px] font-bold uppercase tracking-wider rounded-sm hover:bg-[#0d3b38] transition-colors"
          >{lawseraData.ui.buttons.viewDetails.toUpperCase()}<ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
