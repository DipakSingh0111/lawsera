import type { ComponentType, SVGProps } from "react";
import {
  Scale,
  Users,
  Briefcase,
  Trophy,
  Landmark,
  ShieldCheck,
  Gavel,
  Handshake,
  Search,
  Lightbulb,
  Shield,
  ClipboardCheck,
  Heart,
  MapPin,
  Phone,
  Mail,
  Home,
  Building2,
  UserRound,
  Star,
  Medal,
  Award,
  Globe,
} from "lucide-react";
import {
  FaGavel,
  FaBriefcase,
  FaUsers,
  FaHome,
  FaUserInjured,
  FaHeartbeat,
  FaFileContract,
  FaGraduationCap,
  FaTwitter,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

export type IconComponent = ComponentType<
  SVGProps<SVGSVGElement> & {
    size?: number | string;
    strokeWidth?: number | string;
  }
>;

export const iconMap = {
  scale: Scale,
  users: Users,
  briefcase: Briefcase,
  trophy: Trophy,
  landmark: Landmark,
  shieldCheck: ShieldCheck,
  gavel: Gavel,
  handshake: Handshake,
  search: Search,
  lightbulb: Lightbulb,
  shield: Shield,
  clipboardCheck: ClipboardCheck,
  heart: Heart,
  mapPin: MapPin,
  phone: Phone,
  mail: Mail,
  home: Home,
  building: Building2,
  user: UserRound,
  star: Star,
  medal: Medal,
  award: Award,
  globe: Globe,
  fileContract: FaFileContract,
  graduationCap: FaGraduationCap,
  faGavel: FaGavel,
  faBriefcase: FaBriefcase,
  faUsers: FaUsers,
  faHome: FaHome,
  faUserInjured: FaUserInjured,
  faHeartbeat: FaHeartbeat,
  twitter: FaTwitter,
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
} as const satisfies Record<string, IconComponent>;

export type IconName = keyof typeof iconMap;

export function getIcon(name: string): IconComponent {
  return iconMap[name as IconName] ?? Scale;
}
