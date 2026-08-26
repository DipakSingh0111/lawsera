"use client";

import Link from "next/link";
import { site as lawseraData } from "@/data";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { site, SectionProps, EventsData } from "@/data";

export default function EventsSidebar(
  {
    data: data,
    className: className
  }: SectionProps<EventsData> = {}
) {
  const events = data || site.events;
  return (
    <aside className="space-y-8 w-full max-w-sm mx-auto lg:mx-0">
      {/* Upcoming Events Widget */}
      <div className="bg-white border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] rounded-md overflow-hidden flex flex-col h-full">
        <div className="bg-[#0a2f2c] text-white p-6 flex items-center gap-3">
          <Calendar size={24} className="shrink-0" />
          <h3 className="text-xl font-serif font-bold">{lawseraData.events.labels?.upcomingEvents}</h3>
        </div>

        <div className="p-6 flex flex-col flex-1">
          <div className="space-y-6 flex-1">
            {events.upcomingEvents.map((event: any, index: number) => (
              <div key={event.id}>
                <div className="flex gap-4 group cursor-pointer">
                  {/* Date Box */}
                  <div className="w-[60px] h-[68px] bg-[#fdfcfb] border border-gray-100 flex flex-col items-center justify-center rounded-sm shrink-0 shadow-sm group-hover:border-[#cda872] transition-colors">
                    <span className="text-[22px] font-bold text-[#111111] leading-none">
                      {event.dateDay}
                    </span>
                    <span className="text-[10px] font-bold tracking-widest mt-1 uppercase text-[#111111]">
                      {event.dateMonth}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-center">
                    <h4 className="text-[14px] font-bold text-[#0a2f2c] mb-2 leading-snug group-hover:text-[#cda872] transition-colors line-clamp-2">
                      <Link href={`/events/${event.slug}`}>{event.title}</Link>
                    </h4>
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500">
                      <Clock size={12} className="text-[#d87d2b]" />
                      {event.time}
                    </div>
                  </div>
                </div>
                {index < events.upcomingEvents.length - 1 && (
                  <div className="h-[1px] bg-gray-100 w-full mt-6"></div>
                )}
              </div>
            ))}
          </div>

          <Link
            href="/events"
            className="mt-8 flex items-center justify-center gap-2 w-full py-3.5 bg-[#cd853f] text-white text-[11px] font-bold uppercase tracking-wider rounded-sm hover:bg-[#b87635] transition-colors"
          >{lawseraData.events.labels?.viewAllEvents}<ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Have an Event in Mind? Widget */}
      <div className="bg-[#faf8f5] border border-[#e8dfd1] rounded-md p-8 text-center">
        <h3 className="text-[22px] font-serif font-bold text-[#0a2f2c] mb-4">{lawseraData.events.labels?.haveEventInMind}</h3>
        <p className="text-[14px] text-gray-600 font-light leading-relaxed mb-6">{lawseraData.events.labels?.partnerWithUs}</p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 w-full py-3 border border-[#0a2f2c] text-[#0a2f2c] text-[11px] font-bold uppercase tracking-wider rounded-sm hover:bg-[#0a2f2c] hover:text-white transition-colors"
        >{lawseraData.events.labels?.contactUs}<ArrowRight size={14} />
        </Link>
      </div>

      {/* Stay Updated Widget */}
      <div className="bg-white border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] rounded-md p-8">
        <h3 className="text-[22px] font-serif font-bold text-[#0a2f2c] mb-4">{lawseraData.events.labels?.stayUpdated}</h3>
        <p className="text-[14px] text-gray-600 font-light leading-relaxed mb-6">{lawseraData.events.labels?.subscribeNewsletter}</p>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder={lawseraData.events.labels?.emailPlaceholder || lawseraData.ui.forms.enterYourEmail}
            className="w-full px-4 py-3 border border-gray-200 rounded-sm text-base focus:outline-none focus:border-[#0a2f2c] transition-colors"
            required
          />
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3 bg-[#0a2f2c] text-white text-[11px] font-bold tracking-widest uppercase rounded-sm hover:bg-[#0d3b38] transition-colors"
          >
            {lawseraData.events.labels?.subscribeButton || lawseraData.ui.buttons.subscribe}{" "}
            <ArrowRight size={14} />
          </button>
        </form>
      </div>
    </aside>
  );
}
