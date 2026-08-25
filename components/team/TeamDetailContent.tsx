import Image from "next/image";
import lawseraData from "@/data/lawsera.json";
import type { ReactNode } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import {
  FaXTwitter,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa6";
import type { TeamMember } from "@/data";
import { getIcon } from "@/data";

const socialIconMap = {
  twitter: FaXTwitter,
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
} as const;

type TeamDetailContentProps = {
  member: TeamMember;
};

export default function TeamDetailContent({ member }: TeamDetailContentProps) {
  return (
    <>
      {/* Profile overview */}
      <section className="w-full bg-white py-16 lg:py-24 font-sans select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Photo */}
            <div className="lg:col-span-5">
              <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-serif font-bold text-[#111111] leading-tight">
                  {member.name}
                </h2>
                <p className="mt-2 text-lg text-[#cda872] font-serif">
                  {member.role}
                </p>
                <span className="mt-3 block w-14 h-[2px] bg-[#cda872]" />
              </div>

              {/* Social */}
              <div className="flex items-center gap-3">
                {member.social.map((item) => {
                  const SocialIcon =
                    socialIconMap[item.icon as keyof typeof socialIconMap] ??
                    FaLinkedinIn;
                  return (
                    <a
                      key={item.platform}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.platform}
                      className="w-10 h-10 rounded-md border border-[#cda872]/70 text-[#cda872] flex items-center justify-center hover:bg-[#cda872] hover:text-white transition-colors"
                    >
                      <SocialIcon size={15} />
                    </a>
                  );
                })}
              </div>

              <p className="text-gray-600 text-base sm:text-[15px] leading-relaxed font-light max-w-2xl">
                {member.summary}
              </p>

              {/* Contact rows */}
              <div className="pt-2 divide-y divide-gray-200 border-t border-gray-200">
                <ContactRow
                  icon={<MapPin size={16} />}
                  label="Address"
                  value={member.contactInfo.address}
                />
                <ContactRow
                  icon={<Phone size={16} />}
                  label="Phone Number"
                  value={member.contactInfo.phone}
                  href={`tel:${member.contactInfo.phone.replace(/[^\d+]/g, "")}`}
                />
                <ContactRow
                  icon={<Mail size={16} />}
                  label="Email"
                  value={member.contactInfo.email}
                  href={`mailto:${member.contactInfo.email}`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biography + Practice Areas */}
      <section className="w-full bg-[#f7f4ef] py-16 lg:py-24 font-sans select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Biography */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#111111]">
                Biography
              </h3>
              <span className="mt-3 mb-6 block w-14 h-[2px] bg-[#cda872]" />
              <div className="space-y-5">
                {member.biography.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className="text-gray-600 text-base sm:text-[15px] leading-relaxed font-light"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Practice Areas */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#111111]">{lawseraData.team.labels?.practiceAreas}</h3>
              <span className="mt-3 mb-6 block w-14 h-[2px] bg-[#cda872]" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {member.practiceAreas.map((area) => {
                  const Icon = getIcon(area.icon);
                  return (
                    <div key={area.title} className="flex items-center gap-3">
                      <span className="text-[#cda872] flex-shrink-0">
                        <Icon size={26} strokeWidth={1.4} />
                      </span>
                      <span className="text-[#111111] font-serif font-semibold text-[15px] sm:text-base">
                        {area.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-4 py-4">
      <span className="w-10 h-10 rounded-full bg-[#0a2f2c] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
        {icon}
      </span>
      <div>
        <p className="text-base font-bold text-[#111111]">{label}</p>
        {href ? (
          <a
            href={href}
            className="text-base text-gray-600 hover:text-[#cda872] transition-colors"
          >
            {value}
          </a>
        ) : (
          <p className="text-base text-gray-600">{value}</p>
        )}
      </div>
    </div>
  );
}
