"use client";

import { useState, type FormEvent, type ChangeEvent, type ReactNode } from "react";
import {
  Briefcase,
  MapPin,
  Clock,
  FileText,
  Landmark,
  GraduationCap,
  HandCoins,
  UploadCloud,
  Send,
  ChevronDown,
} from "lucide-react";
import { site, getIcon, type JobItem, type CareersData, type SectionProps } from "@/data";

type JobDetailContentProps = {
  job: JobItem;
};

const sectionIconClass = "text-[#cda872] flex-shrink-0 mt-0.5";

function SectionHeading({
  icon: Icon,
  title,
}: {
  icon: typeof FileText;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      <Icon size={20} className={sectionIconClass} strokeWidth={1.6} />
      <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0a2f2c]">
        {title}
      </h2>
    </div>
  );
}

function BulletList({ items }: { items?: string[] }) {
  if (!items || !Array.isArray(items)) return null;

  return (
    <ul className="space-y-3">
      {items.map((item: any) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-2 w-1.5 h-1.5 rounded-[2px] bg-[#cda872] flex-shrink-0" />
          <span className="text-[14px] sm:text-[15px] text-gray-600 font-light leading-relaxed">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function JobDetailContent({
  data,
  job,
  className,
}: SectionProps<CareersData> & JobDetailContentProps) {
  if (!job) return null;

  const careers = data || site.careers;
  const form = careers.applicationForm;
  const Icon = getIcon(job.icon);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [experience, setExperience] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function onResumeChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    setResumeName(file ? file.name : "");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="w-full bg-white font-sans select-none">
      {/* Job header */}
      <section className="border-b border-gray-100">
        <div className="ls-container py-10 lg:py-14">
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#f5efe4] flex items-center justify-center text-[#cda872] flex-shrink-0">
              <Icon size={36} strokeWidth={1.4} />
            </div>

            <div className="flex-1 min-w-0">
              <p className="ls-tagline mb-2">
                {job.badge}
              </p>
              <h1 className="text-2xl sm:text-3xl lg:text-[36px] font-serif font-bold text-[#0a2f2c] leading-tight">
                {job.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-600">
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase size={15} className="text-[#cda872]" />
                  {job.department}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} className="text-[#cda872]" />
                  {job.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={15} className="text-[#cda872]" />
                  {job.type}
                </span>
              </div>

              <p className="mt-6 pl-4 border-l-[3px] border-[#cda872] text-[14px] sm:text-[15px] text-gray-600 font-light leading-relaxed max-w-3xl">
                {job.summary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-12 lg:py-16">
        <div className="ls-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left content */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-10">
              <div>
                <SectionHeading icon={FileText} title="Job Description" />
                <p className="text-[14px] sm:text-[15px] text-gray-600 font-light leading-relaxed">
                  {job.jobDescription}
                </p>
              </div>

              <div>
                <SectionHeading icon={Landmark} title="Key Responsibilities" />
                <BulletList items={job.responsibilities} />
              </div>

              <div>
                <SectionHeading icon={GraduationCap} title="Qualifications" />
                <BulletList items={job.qualifications} />
              </div>

              <div>
                <SectionHeading icon={HandCoins} title="What We Offer" />
                <BulletList items={job.offers} />
              </div>
            </div>

            {/* Application form */}
            <aside className="lg:col-span-5 xl:col-span-4">
              <div className="lg:sticky lg:top-28 rounded-2xl border border-gray-200 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-6 sm:p-7">
                <h2 className="text-xl font-serif font-bold text-[#0a2f2c] mb-6">
                  {form.title}
                </h2>

                {submitted ? (
                  <div className="rounded-xl bg-[#f5efe4] border border-[#cda872]/30 px-4 py-6 text-center">
                    <p className="text-[#0a2f2c] font-serif font-bold text-lg mb-2">Application received</p>
                    <p className="text-sm text-gray-600 font-light leading-relaxed">
                      Thank you for applying for {job.title}. Our recruiting
                      team will review your materials and be in touch soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} className="space-y-4">
                    <Field label="Full Name" required>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className={inputClass}
                      />
                    </Field>

                    <Field label="Email Address" required>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className={inputClass}
                      />
                    </Field>

                    <Field label="Phone Number" required>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter your phone number"
                        className={inputClass}
                      />
                    </Field>

                    <Field label="Location" required>
                      <div className="relative">
                        <select
                          required
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className={`${inputClass} appearance-none pr-10`}
                        >
                          <option value="" disabled>Select your location</option>
                          {form.locations.map((loc: any) => (
                            <option key={loc} value={loc}>
                              {loc}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={16}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                        />
                      </div>
                    </Field>

                    <Field label="Years of Experience" required>
                      <div className="relative">
                        <select
                          required
                          value={experience}
                          onChange={(e) => setExperience(e.target.value)}
                          className={`${inputClass} appearance-none pr-10`}
                        >
                          <option value="" disabled>Select experience</option>
                          {form.experienceOptions.map((opt: any) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={16}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                        />
                      </div>
                    </Field>

                    <Field label="Upload Resume" required>
                      <label className="flex flex-col items-center justify-center gap-2 w-full min-h-[110px] rounded-lg border border-dashed border-gray-300 bg-[#fafafa] px-4 py-5 cursor-pointer hover:border-[#cda872]/60 hover:bg-[#fdfbf7] transition-colors">
                        <UploadCloud
                          size={26}
                          className="text-[#cda872]"
                          strokeWidth={1.5}
                        />
                        <span className="text-sm font-medium text-gray-700 text-center">
                          {resumeName || "Click to upload or drag and drop"}
                        </span>
                        <span className="text-[11px] text-gray-400">PDF, DOC, DOCX (Max. 5MB)</span>
                        <input
                          type="file"
                          required
                          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                          className="sr-only"
                          onChange={onResumeChange}
                        />
                      </label>
                    </Field>

                    <Field label="Cover Letter (Optional)">
                      <textarea
                        rows={4}
                        value={coverLetter}
                        onChange={(e) => setCoverLetter(e.target.value)}
                        placeholder="Write a brief cover letter"
                        className={`${inputClass} resize-y min-h-[100px]`}
                      />
                    </Field>

                    <button
                      type="submit"
                      className="mt-2 w-full inline-flex items-center justify-center gap-2.5 bg-[#0a2f2c] hover:bg-[#0d3b38] text-white text-xs font-bold tracking-[0.14em] uppercase rounded-lg px-5 py-3.5 transition-colors"
                    >
                      {form.submitLabel}
                      <Send size={14} className="text-[#cda872]" />
                    </button>
                  </form>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 outline-none focus:border-[#cda872] focus:ring-1 focus:ring-[#cda872]/40 transition";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-[12px] font-bold text-[#0a2f2c] mb-1.5">
        {label}
        {required ? <span className="text-red-500 ml-0.5">*</span> : null}
      </span>
      {children}
    </label>
  );
}
