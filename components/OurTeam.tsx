import React from "react";
import Image from "next/image";
import { Scale, Landmark, Gavel, Mail, Phone } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
const teamMembers = [
  {
    name: "Sumona Aktar",
    role: "SENIOR ADVOCATE",
    description:
      "Over 25 years of experience in criminal law and constitutional matters. Known for her strategic approach and courtroom expertise.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    icon: Scale,
  },
  {
    name: "Sumon Raza",
    role: "MANAGING PARTNER",
    description:
      "Specializes in corporate law, mergers & acquisitions, and legal advisory for businesses. Trusted by leading companies nationwide.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",
    icon: Landmark,
  },
  {
    name: "Sarah Rahman",
    role: "ASSOCIATE ADVOCATE",
    description:
      "Expert in family law, divorce, and child custody cases. Passionate about helping families and protecting their rights.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop",
    icon: Gavel,
  },
  {
    name: "Sumona Aktar",
    role: "SENIOR ADVOCATE",
    description:
      "Over 25 years of experience in criminal law and constitutional matters. Known for her strategic approach and courtroom expertise.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    icon: Scale,
  },
  {
    name: "Sumon Raza",
    role: "MANAGING PARTNER",
    description:
      "Specializes in corporate law, mergers & acquisitions, and legal advisory for businesses. Trusted by leading companies nationwide.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",
    icon: Landmark,
  },
  {
    name: "Sarah Rahman",
    role: "ASSOCIATE ADVOCATE",
    description:
      "Expert in family law, divorce, and child custody cases. Passionate about helping families and protecting their rights.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop",
    icon: Gavel,
  },
];

export default function OurTeam() {
  return (
    <section className="w-full bg-[#fcfbf9] py-16 lg:py-16 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          {/* Subtitle Accent */}
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-[1px] bg-[#c5a059]" />
            <span className="text-[#c5a059] text-xs uppercase tracking-[0.25em] font-semibold">
              OUR TEAM
            </span>
            <span className="w-8 h-[1px] bg-[#c5a059]" />
          </div>

          {/* Main Title */}
          <h2 className="text-3xl sm:text-5xl font-serif text-[#111111] mb-3">
            Meet Our <span className="text-[#c5a059]">Legal Experts</span>
          </h2>

          {/* Small Center Icon */}
          <div className="text-[#c5a059] my-1 flex items-center gap-2">
            <span className="w-20 h-[1px] bg-[#c5a059]" />
            <Scale size={20} strokeWidth={1.5} />
            <span className="w-20 h-[1px] bg-[#c5a059]" />
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl leading-relaxed mt-2 font-normal">
            Our team of experienced lawyers is committed to providing
            exceptional legal solutions with integrity, dedication, and a
            client-first approach.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => {
            const BadgeIcon = member.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Photo with Overlapping Badge */}
                  <div className="relative w-full h-64 mb-8">
                    <div className="relative w-full h-full rounded-xl overflow-hidden">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover object-center"
                      />
                    </div>

                    {/* Circular Icon Badge */}
                    <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full border border-[#c5a059]/40 flex items-center justify-center shadow-md z-10">
                      <BadgeIcon
                        className="w-6 h-6 text-[#c5a059]"
                        strokeWidth={1.25}
                      />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="text-center px-2">
                    <h3 className="text-2xl font-serif font-semibold text-[#111111] mb-1">
                      {member.name}
                    </h3>

                    <p className="text-[#c5a059] text-xs font-semibold tracking-wider uppercase mb-3">
                      {member.role}
                    </p>

                    {/* Small Divider Dot Line */}
                    <div className="flex items-center justify-center gap-1.5 mb-4">
                      <span className="w-6 h-[1px] bg-[#c5a059]/30" />
                      <span className="w-1 h-1 rounded-full bg-[#c5a059]" />
                      <span className="w-6 h-[1px] bg-[#c5a059]/30" />
                    </div>

                    <p className="text-gray-600 text-xs leading-relaxed max-w-xs mx-auto mb-6">
                      {member.description}
                    </p>
                  </div>
                </div>

                {/* Social Media Links */}
                <div className="flex items-center justify-center gap-4 pt-2 border-t border-gray-100">
                  <a
                    href="#"
                    className="w-8 h-8 rounded-full border border-[#c5a059]/40 flex items-center justify-center text-[#c5a059] hover:bg-[#c5a059] hover:text-white transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <FaLinkedinIn size={14} />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 rounded-full border border-[#c5a059]/40 flex items-center justify-center text-[#c5a059] hover:bg-[#c5a059] hover:text-white transition-colors"
                    aria-label="Email"
                  >
                    <Mail size={14} />
                  </a>
                  <a
                    href="#"
                    className="w-8 h-8 rounded-full border border-[#c5a059]/40 flex items-center justify-center text-[#c5a059] hover:bg-[#c5a059] hover:text-white transition-colors"
                    aria-label="Phone"
                  >
                    <Phone size={14} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
