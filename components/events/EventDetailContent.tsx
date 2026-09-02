"use client";

import Image from "next/image";
import Link from "next/link";
import { site as lawseraData } from "@/data";
import {
  User,
  MessageSquare,
  CheckSquare,
  Users,
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
  Lock,
  Mail,
} from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import type { EventItem } from "@/data";

interface Props {
  event: EventItem;
}

export default function EventDetailContent({ event }: Props) {
  if (!event.details) return null;

  const { details } = event;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "User":
        return <User className="w-6 h-6 text-[#c5a059]" />;
      case "MessageSquare":
        return <MessageSquare className="w-6 h-6 text-[#c5a059]" />;
      case "CheckSquare":
        return <CheckSquare className="w-6 h-6 text-[#c5a059]" />;
      case "Users":
        return <Users className="w-6 h-6 text-[#c5a059]" />;
      default:
        return <User className="w-6 h-6 text-[#c5a059]" />;
    }
  };

  return (
    <div className="w-full bg-white font-sans ls-section">
      <div className="ls-container">
        {/* Main Header (Top) */}
        <div className="mb-16">
          <span className="text-[#d88924] text-sm font-bold tracking-widest uppercase mb-4 block">
            {event.category}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-[54px] font-serif font-bold text-[#0a2f2c] leading-[1.1] mb-6">
            {event.title}
          </h2>
          <p className="text-gray-600 text-[15px] max-w-3xl leading-relaxed mb-8">
            {event.description}
          </p>

          <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12 mb-10 border-b border-gray-100 pb-10">
            <div className="flex items-start gap-3">
              <Calendar className="w-6 h-6 text-[#d88924] shrink-0 mt-0.5" />
              <div>
                <p className="text-[#0a2f2c] font-bold text-base">
                  {event.dateDay} {event.dateMonth}, {event.dateYear}
                </p>
                <p className="text-gray-500 text-sm font-medium">
                  {details.dayStr}
                </p>
              </div>
            </div>

            <div className="hidden md:block w-px h-10 bg-gray-200"></div>

            <div className="flex items-start gap-3">
              <Clock className="w-6 h-6 text-[#d88924] shrink-0 mt-0.5" />
              <div>
                <p className="text-[#0a2f2c] font-bold text-base">
                  {event.time}
                </p>
                <p className="text-gray-500 text-sm font-medium">
                  {details.timeStr}
                </p>
              </div>
            </div>

            <div className="hidden md:block w-px h-10 bg-gray-200"></div>

            <div className="flex items-start gap-3">
              <MapPin className="w-6 h-6 text-[#d88924] shrink-0 mt-0.5" />
              <div>
                <p className="text-[#0a2f2c] font-bold text-base">
                  {event.location}
                </p>
                <p className="text-gray-500 text-sm font-medium">
                  {details.locationDetails}
                </p>
              </div>
            </div>
          </div>

          <Link
            href={event.slug ? `/events/${event.slug}/register` : "/events"}
            className="inline-flex items-center gap-2 bg-[#b37a35] hover:bg-[#9a692d] text-white font-bold text-sm tracking-wider uppercase px-8 py-3.5 rounded transition-colors shadow-md"
          >
            {lawseraData.events.labels?.registerNow}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-16 items-start">
          {/* Left Column (Main Content) */}
          <div className="space-y-16">
            {/* About This Seminar */}
            <section>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#0a2f2c] mb-6">
                About This{" "}
                {event.category.charAt(0) +
                  event.category.slice(1).toLowerCase()}
              </h3>
              <p className="text-gray-600 leading-[1.8] text-[15px] mb-10">
                {details.about}
              </p>

              {/* Feature Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {details.features.map((feature: any, i: number) => (
                  <div
                    key={i}
                    className="border border-gray-100 rounded-lg p-5 flex flex-col items-center text-center shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
                  >
                    <div className="mb-3">{getIcon(feature.icon)}</div>
                    <h4 className="text-[#0a2f2c] font-bold text-sm mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-gray-500 text-[11px] font-medium uppercase tracking-wider">
                      {feature.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Meet Our Speakers */}
            <section>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#0a2f2c] mb-8">
                {lawseraData.events.labels?.meetOurSpeakers}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {details.speakers.map((speaker: any, i: number) => (
                  <div
                    key={i}
                    className="flex gap-5 border border-gray-100 rounded-lg p-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)] bg-[#fdfdfd]"
                  >
                    <div className="relative w-28 h-36 shrink-0 rounded-md overflow-hidden bg-gray-100">
                      <Image
                        src={speaker.image}
                        alt={speaker.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col justify-center py-1">
                      <h4 className="text-[#0a2f2c] font-bold text-lg leading-tight mb-1">
                        {speaker.name}
                      </h4>
                      <p className="text-[#b37a35] text-xs font-bold mb-3">
                        {speaker.title}
                      </p>
                      <p className="text-gray-500 text-xs leading-relaxed mb-4 line-clamp-3">
                        {speaker.description}
                      </p>
                      <div className="flex items-center gap-2">
                        <a
                          href="#"
                          className="w-6 h-6 rounded bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#0a2f2c] hover:text-white transition-colors"
                        >
                          <FaLinkedinIn className="w-3 h-3" />
                        </a>
                        <a
                          href="#"
                          className="w-6 h-6 rounded bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#0a2f2c] hover:text-white transition-colors"
                        >
                          <Mail className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Seminar Agenda */}
            <section>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#0a2f2c] mb-10">
                {event.category.charAt(0) +
                  event.category.slice(1).toLowerCase()}{" "}
                Agenda
              </h3>

              <div className="relative border-l border-dashed border-gray-200 ml-2 md:ml-32 space-y-12 pb-8">
                {details.agenda.map((item: any, i: number) => (
                  <div key={i} className="relative pl-8 md:pl-12">
                    {/* Golden Dot */}
                    <div className="absolute top-1.5 -left-1.5 w-3 h-3 bg-[#b37a35] rounded-full ring-4 ring-white" />

                    {/* Time (Absolute on desktop, relative on mobile) */}
                    <div className="md:absolute top-0 -left-36 md:w-28 text-left md:text-right mb-2 md:mb-0">
                      <span className="text-[#b37a35] font-bold text-sm bg-white md:bg-transparent pr-2">
                        {item.time}
                      </span>
                    </div>

                    {/* Content */}
                    <div>
                      <h4 className="text-[#0a2f2c] font-bold text-base md:text-lg mb-2">
                        {item.title}
                      </h4>
                      {item.description && (
                        <p className="text-gray-600 text-sm leading-relaxed max-w-lg">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column (Sidebar) */}
          <aside className="space-y-8 lg:sticky lg:top-28">
            {/* Registration Form */}
            <div className="bg-white border border-gray-100 shadow-[0_5px_30px_rgba(0,0,0,0.05)] rounded-xl overflow-hidden">
              <div className="bg-[#0a2f2c] px-6 py-5 flex items-center gap-3">
                <CheckSquare className="w-5 h-5 text-[#d88924]" />
                <h3 className="text-white font-serif font-bold text-lg tracking-wide">
                  {lawseraData.events.labels?.registerForThisEvent}
                </h3>
              </div>

              <div className="p-6 md:p-8">
                <form
                  className="space-y-5"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div>
                    <label className="block text-[#0a2f2c] text-xs font-bold mb-2">
                      {lawseraData.ui.forms.fullName}
                    </label>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#d88924] focus:ring-1 focus:ring-[#d88924] transition-colors bg-[#fdfdfd]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[#0a2f2c] text-xs font-bold mb-2">
                      {lawseraData.ui.forms.emailAddress}
                    </label>
                    <input
                      type="email"
                      placeholder={lawseraData.ui.forms.enterYourEmail}
                      className="w-full px-4 py-3 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#d88924] focus:ring-1 focus:ring-[#d88924] transition-colors bg-[#fdfdfd]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[#0a2f2c] text-xs font-bold mb-2">
                      {lawseraData.ui.forms.phoneNumber}
                    </label>
                    <input
                      type="tel"
                      placeholder="Enter your phone number"
                      className="w-full px-4 py-3 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#d88924] focus:ring-1 focus:ring-[#d88924] transition-colors bg-[#fdfdfd]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[#0a2f2c] text-xs font-bold mb-2">
                      {lawseraData.ui.forms.numberOfSeats}
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#d88924] focus:ring-1 focus:ring-[#d88924] transition-colors bg-[#fdfdfd] appearance-none cursor-pointer">
                      <option>1 Seat</option>
                      <option>2 Seats</option>
                      <option>3 Seats</option>
                      <option>4+ Seats</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#b37a35] hover:bg-[#9a692d] text-white font-bold text-sm tracking-widest uppercase py-4 rounded-md transition-colors shadow-md mt-4 flex items-center justify-center gap-2"
                  >
                    {lawseraData.events.labels?.registerNow}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
                <div className="flex items-start gap-3 mt-6">
                  <Lock className="w-4 h-4 text-[#0a2f2c] mt-0.5 shrink-0" />
                  <p className="text-[12px] sm:text-[13px] leading-relaxed text-gray-500">
                    {lawseraData.events.labels?.yourInfoSafe ||
                      lawseraData.ui.forms.yourInfoSafeMessage ||
                      "Your information is safe with us. We will never share your details."}
                  </p>
                </div>
              </div>
            </div>

            {/* Have an Event in Mind? */}
            <div className="bg-[#fcfaf7] border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] rounded-xl p-8 text-center">
              <h3 className="text-xl font-serif font-bold text-[#0a2f2c] mb-4">
                {lawseraData.events.labels?.haveEventInMind}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {lawseraData.events.labels?.partnerWithUs}
              </p>
              <Link
                href={
                  (lawseraData.events.labels as { contactHref?: string })
                    ?.contactHref || "/contact"
                }
                className="w-full bg-[#0a2f2c] hover:bg-[#0d3b38] text-white font-bold text-xs tracking-widest uppercase py-3.5 rounded transition-colors flex items-center justify-center gap-2"
              >
                {lawseraData.events.labels?.contactUs}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
