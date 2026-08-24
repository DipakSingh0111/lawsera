import Image from "next/image";
import Link from "next/link";
import { Scale, Mail, Phone } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { team, getIcon } from "@/data";

export default function OurTeam() {
  return (
    <section className="w-full bg-[#fcfbf9] py-16 lg:py-16 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-10 h-[2px] bg-[#c5a059]" />
            <span className="text-[#c5a059] text-[15px] uppercase tracking-[0.25em] font-semibold">
              {team.tagline}
            </span>
            <span className="w-10 h-[2px] bg-[#c5a059]" />
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif text-[#111111] mb-3">
            {team.title}
          </h2>

          <div className="text-[#c5a059] my-1 flex items-center gap-2">
            <span className="w-20 h-[2px] bg-[#c5a059]" />
            <Scale size={30} strokeWidth={1.51} />
            <span className="w-20 h-[2px] bg-[#c5a059]" />
          </div>

          <p className="text-gray-600 text-base sm:text-base max-w-2xl leading-relaxed mt-2 font-normal">
            {team.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.members.map((member) => {
            const BadgeIcon = getIcon(member.icon);
            return (
              <div
                key={member.id}
                className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-64 mb-8">
                    <Link
                      href={`/team/${member.slug}`}
                      className="relative block w-full h-full rounded-xl overflow-hidden"
                    >
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover object-center"
                      />
                    </Link>

                    <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full border border-[#c5a059]/40 flex items-center justify-center shadow-md z-10">
                      <BadgeIcon
                        className="w-6 h-6 text-[#c5a059]"
                        strokeWidth={1.25}
                      />
                    </div>
                  </div>

                  <div className="text-center px-2">
                    <h3 className="text-2xl font-serif font-semibold text-[#111111] mb-1">
                      <Link
                        href={`/team/${member.slug}`}
                        className="hover:text-[#c5a059] transition-colors"
                      >
                        {member.name}
                      </Link>
                    </h3>

                    <p className="text-[#c5a059] text-xs font-semibold tracking-wider uppercase mb-3">
                      {member.role}
                    </p>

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

                <div className="flex items-center justify-center gap-4 pt-2 border-t border-gray-100">
                  <a
                    href={member.linkedin}
                    className="w-8 h-8 rounded-full border border-[#c5a059]/40 flex items-center justify-center text-[#c5a059] hover:bg-[#c5a059] hover:text-white transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <FaLinkedinIn size={14} />
                  </a>
                  <a
                    href={member.email}
                    className="w-8 h-8 rounded-full border border-[#c5a059]/40 flex items-center justify-center text-[#c5a059] hover:bg-[#c5a059] hover:text-white transition-colors"
                    aria-label="Email"
                  >
                    <Mail size={14} />
                  </a>
                  <a
                    href={member.phone}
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
