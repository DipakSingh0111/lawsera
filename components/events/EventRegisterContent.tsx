"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  CheckCircle,
  User,
  Mail,
  Phone,
  Briefcase,
  Building2,
  Users,
  Lock,
  ChevronDown,
} from "lucide-react";

interface EventItem {
  slug?: string;
  title: string;
  category: string;
  description?: string;
  dateDay?: string;
  dateMonth?: string;
  dateYear?: string;
  time?: string;
  location?: string;
  image?: string;
  details?: {
    dayStr?: string;
    timeStr?: string;
    locationDetails?: string;
    [key: string]: any;
  };
  [key: string]: any;
}

interface Props {
  event: EventItem;
}

const inputClass =
  "w-full px-4 py-3.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#d88924] focus:ring-2 focus:ring-[#d88924]/20 transition-all bg-white text-gray-800 placeholder:text-gray-400";

const labelClass = "block text-[#0a2f2c] text-xs font-bold mb-2 tracking-wide uppercase";

export default function EventRegisterContent({ event }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <section className="ls-section bg-[#fcfaf7]">
        <div className="ls-container">
          <div className="max-w-xl mx-auto text-center py-16">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-[#0a2f2c] mb-4">
              Registration Successful!
            </h2>
            <p className="text-gray-500 text-[15px] leading-relaxed mb-8">
              Thank you for registering for <span className="font-semibold text-[#0a2f2c]">{event.title}</span>. A confirmation email has been sent to your registered email address.
            </p>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 bg-[#b37a35] hover:bg-[#9a692d] text-white font-bold text-sm tracking-wider uppercase px-8 py-3.5 rounded-lg transition-colors shadow-md"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Events
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="ls-section bg-[#fcfaf7]">
      <div className="ls-container">
        {/* Back link */}
        <Link
          href={event.slug ? `/events/${event.slug}` : "/events"}
          className="inline-flex items-center gap-2 text-sm text-[#b37a35] font-semibold hover:text-[#9a692d] transition-colors mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Event Details
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-16 items-start">
          {/* ── Left: Registration Form ── */}
          <div>
            <span className="text-[#d88924] text-sm font-bold tracking-widest uppercase mb-3 block">
              {event.category}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0a2f2c] mb-3 leading-tight">
              Register for This Event
            </h2>
            <p className="text-gray-500 text-[15px] mb-10 leading-relaxed max-w-xl">
              Fill in your details below to secure your spot at{" "}
              <span className="font-semibold text-[#0a2f2c]">{event.title}</span>. All fields marked * are required.
            </p>

            <form
              onSubmit={handleSubmit}
              className="bg-white border border-gray-100 rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.06)] p-8 md:p-10 space-y-6"
            >
              {/* Personal Info */}
              <div>
                <h3 className="text-base font-bold text-[#0a2f2c] mb-5 pb-3 border-b border-gray-100 flex items-center gap-2">
                  <User className="w-4 h-4 text-[#d88924]" /> Personal Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>First Name *</label>
                    <input type="text" placeholder="John" className={inputClass} required />
                  </div>
                  <div>
                    <label className={labelClass}>Last Name *</label>
                    <input type="text" placeholder="Doe" className={inputClass} required />
                  </div>
                  <div>
                    <label className={labelClass}>Email Address *</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                      <input
                        type="email"
                        placeholder="john@example.com"
                        className={`${inputClass} pl-11`}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Phone Number *</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        className={`${inputClass} pl-11`}
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Info */}
              <div>
                <h3 className="text-base font-bold text-[#0a2f2c] mb-5 pb-3 border-b border-gray-100 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-[#d88924]" /> Professional Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Designation / Role *</label>
                    <input type="text" placeholder="e.g. Senior Advocate" className={inputClass} required />
                  </div>
                  <div>
                    <label className={labelClass}>Organization / Firm *</label>
                    <div className="relative">
                      <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                      <input type="text" placeholder="Your firm name" className={`${inputClass} pl-11`} required />
                    </div>
                  </div>
                </div>
              </div>

              {/* Attendance */}
              <div>
                <h3 className="text-base font-bold text-[#0a2f2c] mb-5 pb-3 border-b border-gray-100 flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#d88924]" /> Attendance Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Number of Seats *</label>
                    <div className="relative">
                      <select className={`${inputClass} appearance-none pr-10 cursor-pointer`} required>
                        <option value="">Select seats</option>
                        <option value="1">1 Seat</option>
                        <option value="2">2 Seats</option>
                        <option value="3">3 Seats</option>
                        <option value="4">4+ Seats</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Attendance Mode *</label>
                    <div className="relative">
                      <select className={`${inputClass} appearance-none pr-10 cursor-pointer`} required>
                        <option value="">Select mode</option>
                        <option value="in-person">In-Person</option>
                        <option value="virtual">Virtual / Online</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Special Requirements */}
              <div>
                <label className={labelClass}>Special Requirements / Message (Optional)</label>
                <textarea
                  rows={3}
                  placeholder="Any dietary preferences, accessibility needs, or questions..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Consent */}
              <label className="flex items-start gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  required
                  className="mt-0.5 w-4 h-4 accent-[#b37a35] cursor-pointer"
                />
                <span className="text-xs text-gray-500 leading-relaxed">
                  I agree to the{" "}
                  <Link href="/terms-and-conditions" className="text-[#b37a35] underline hover:text-[#9a692d]">
                    Terms & Conditions
                  </Link>{" "}
                  and consent to receiving event-related communications.
                </span>
              </label>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#b37a35] hover:bg-[#9a692d] disabled:opacity-70 text-white font-bold text-sm tracking-widest uppercase py-4 rounded-lg transition-all shadow-md flex items-center justify-center gap-2 mt-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    REGISTER NOW <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* Security note */}
              <div className="flex items-center gap-3 p-4 bg-green-50/70 border border-green-100 rounded-lg mt-4">
                <Lock className="w-[18px] h-[18px] text-green-700 shrink-0" />
                <p className="text-[13px] text-green-800 font-medium leading-snug">
                  Your information is safe with us. We will never share your details.
                </p>
              </div>
            </form>
          </div>

          {/* ── Right: Event Summary ── */}
          <aside className="lg:sticky lg:top-28 space-y-6">
            {/* Event Card */}
            {event.image && (
              <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
              </div>
            )}

            <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.06)] overflow-hidden">
              <div className="bg-[#0a2f2c] px-6 py-5">
                <span className="text-[#d88924] text-xs font-bold tracking-widest uppercase">{event.category}</span>
                <h3 className="text-white font-serif font-bold text-lg leading-snug mt-1">{event.title}</h3>
              </div>
              <div className="p-6 space-y-4">
                {(event.dateDay || event.dateMonth) && (
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#d88924] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[#0a2f2c] font-bold text-sm">
                        {event.dateDay} {event.dateMonth}{event.dateYear ? `, ${event.dateYear}` : ""}
                      </p>
                      {event.details?.dayStr && (
                        <p className="text-gray-400 text-xs mt-0.5">{event.details.dayStr}</p>
                      )}
                    </div>
                  </div>
                )}
                {event.time && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#d88924] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[#0a2f2c] font-bold text-sm">{event.time}</p>
                      {event.details?.timeStr && (
                        <p className="text-gray-400 text-xs mt-0.5">{event.details.timeStr}</p>
                      )}
                    </div>
                  </div>
                )}
                {event.location && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#d88924] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[#0a2f2c] font-bold text-sm">{event.location}</p>
                      {event.details?.locationDetails && (
                        <p className="text-gray-400 text-xs mt-0.5">{event.details.locationDetails}</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>


          </aside>
        </div>
      </div>
    </section>
  );
}
