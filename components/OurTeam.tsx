import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { getIcon, site, SectionProps, TeamData } from "@/data";
import SectionHeader from "@/components/ui/SectionHeader";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

export default function OurTeam(
  {
    data: data,
    className: className
  }: SectionProps<TeamData> = {}
) {
  const team = data || site.team;
  return (
    <section className="w-full bg-cream ls-section">
      <div className="ls-container">
        <SectionHeader
          tagline={team.tagline}
          titleBefore={team.titleBefore}
          titleHighlight={team.titleHighlight}
          titleAfter={team.titleAfter}
          description={team.description}
          align="center"
          size="lg"
          className="mb-14 lg:mb-16"
        />

        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.members.map((member: any) => {
            const BadgeIcon = getIcon(member.icon);
            return (
              <StaggerItem
                key={member.id}
                className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between h-full"
              >
                <div className="flex-grow flex flex-col">
                  <div className="flex flex-col items-center pt-4 pb-2">
                    <div className="relative mb-8">
                      <Link
                        href={`/team/${member.slug}`}
                        className="relative block w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden border-[3px] border-gold/40 shadow-md bg-gray-100"
                      >
                        <Image
                          src={member.image}
                          alt={member.name}
                          fill
                          sizes="144px"
                          className="object-cover object-top"
                        />
                      </Link>

                      <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full border border-gold/40 flex items-center justify-center shadow-md z-10">
                        <BadgeIcon
                          className="w-6 h-6 text-gold"
                          strokeWidth={1.25}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="text-center px-2">
                    <h3 className="ls-card-title mb-1">
                      <Link
                        href={`/team/${member.slug}`}
                        className="hover:text-gold transition-colors"
                      >
                        {member.name}
                      </Link>
                    </h3>

                    <p className="ls-tagline mb-3">
                      {member.role}
                    </p>

                    <div className="flex items-center justify-center gap-1.5 mb-4">
                      <span className="w-6 h-px bg-gold/30" />
                      <span className="w-1 h-1 rounded-full bg-gold" />
                      <span className="w-6 h-px bg-gold/30" />
                    </div>

                    <p className="ls-desc-sm max-w-xs mx-auto mb-6">
                      {member.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-4 pt-2 border-t border-gray-100">
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <FaLinkedinIn size={14} />
                  </a>
                  <a
                    href={member.email}
                    className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-colors"
                    aria-label="Email"
                  >
                    <Mail size={14} />
                  </a>
                  <a
                    href={member.phone}
                    className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center text-gold hover:bg-gold hover:text-white transition-colors"
                    aria-label="Phone"
                  >
                    <Phone size={14} />
                  </a>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
