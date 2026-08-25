import lawseraJson from "./lawsera.json";

export { getIcon, iconMap, type IconName, type IconComponent } from "./icons";

/* ---------- Shared ---------- */

export type LinkItem = {
  label: string;
  href: string;
};

export type CtaLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  platform: string;
  url: string;
  icon: string;
};

/* ---------- Navbar / Contact / Social ---------- */

export type NavbarLogo = {
  name: string;
  image: string;
  href: string;
};

export type NavbarMenuItem = {
  label: string;
  href: string;
  active?: boolean;
  hasDropdown?: boolean;
  dropdownItems?: { label: string; href: string }[];
};

export type NavbarData = {
  logo: NavbarLogo;
  menuItems: NavbarMenuItem[];
  cta: CtaLink;
};

export type ContactData = {
  phoneLabel: string;
  phoneNumber: string;
  consultation: string;
  availability: string;
  phones: string[];
  emails: string[];
  addressLines: string[];
  ctaPhone: string;
  ctaPhoneHref: string;
};

export type SocialData = {
  label: string;
  links: SocialLink[];
};

/* ---------- UI Config ---------- */

export type UIButtons = {
  readMore: string;
  viewAll: string;
  viewDetails: string;
  getInTouch: string;
  submit: string;
  register: string;
  bookConsultation: string;
  learnMore: string;
  viewDirections: string;
  viewAllPages: string;
  applyNow: string;
  sendMessage: string;
  requestConsultation: string;
};

export type UIForms = {
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
  practiceArea: string;
  selectPracticeArea: string;
  preferredDate: string;
  preferredTime: string;
  selectTime: string;
  briefDescription: string;
  iAgreeTo: string;
  privacyPolicy: string;
  allowInfoUse: string;
  numberOfSeats: string;
  yourInfoSafe: string;
  yourInfoSafeMessage: string;
};

export type UIContactWidget = {
  needHelp: string;
  needHelpDesc: string;
  callUs: string;
  mailUs: string;
  emailUs: string;
  officeAddress: string;
  weReplyWithin: string;
};

export type UIFooterLinks = {
  termsConditions: string;
  privacyPolicy: string;
};

export type UIConfig = {
  buttons: UIButtons;
  forms: UIForms;
  contactWidget: UIContactWidget;
  footerLinks: UIFooterLinks;
};

/* ---------- Hero ---------- */

export type HeroSlide = {
  id: number;
  tagline: string;
  titleLine1: string;
  titleGold1: string;
  titleLine2: string;
  titleLine3: string;
  titleGold2: string;
  description: string;
  highlightText: string;
  bgImage: string;
  sideImage: string;
  ctaPrimary: CtaLink;
  ctaSecondary: CtaLink;
};

export type HeroData = {
  slides: HeroSlide[];
};

/* ---------- About Us ---------- */

export type AboutFeature = {
  icon: string;
  title: string;
  description: string;
};

export type AboutUsData = {
  tagline: string;
  titleLine1: string;
  titleLine2: string;
  titleHighlight: string;
  description: string;
  mainImage: string;
  mainImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  badge: { value: string; label: string };
  features: AboutFeature[];
  cta: CtaLink;
};

/* ---------- Services ---------- */

export type ServiceItem = {
  id: number;
  title: string;
  description: string;
  icon: string;
  link: string;
  slug?: string;
  bgImage: string;
  details?: {
    mainImage: string;
    paragraphs: string[];
    secondarySection: {
      title: string;
      description: string;
      listItems: string[];
      conclusion: string;
    };
  };
};

export type ServicesData = {
  tagline: string;
  title: string;
  titleHighlight: string;
  description: string;
  items: ServiceItem[];
};

export type IndustryItem = {
  id: number;
  title: string;
  description: string;
  icon: string;
  image: string;
  link: string;
  slug?: string;
  details?: {
    about: {
      tagline: string;
      title: string;
      paragraphs: string[];
      image: string;
      highlights: string[];
    };
    services: {
      tagline: string;
      title: string;
      description: string;
      items: { number: string; title: string; description: string }[];
    };
    partner: {
      tagline: string;
      title: string;
      description: string;
      image: string;
      features: { number: string; title: string }[];
    };
  };
};

export type IndustriesData = {
  tagline: string;
  title: string;
  description: string;
  items: IndustryItem[];
};

/* ---------- Team ---------- */

export type TeamSocialLink = {
  platform: string;
  url: string;
  icon: string;
};

export type TeamContactInfo = {
  address: string;
  phone: string;
  email: string;
};

export type TeamPracticeArea = {
  title: string;
  icon: string;
};

export type TeamMember = {
  id: number;
  slug: string;
  name: string;
  role: string;
  description: string;
  icon: string;
  image: string;
  linkedin: string;
  email: string;
  phone: string;
  summary: string;
  social: TeamSocialLink[];
  contactInfo: TeamContactInfo;
  biography: string[];
  practiceAreas: TeamPracticeArea[];
};

export type TeamData = {
  tagline: string;
  title: string;
  titleBefore?: string;
  titleHighlight?: string;
  titleAfter?: string;
  description: string;
  cta: CtaLink;
  detailBannerTitle: string;
  members: TeamMember[];
};

/* ---------- Testimonials ---------- */

export type TestimonialStat = {
  id: number;
  count: string;
  label: string;
  icon: string;
};

export type TestimonialItem = {
  id: number;
  name: string;
  role: string;
  image: string;
  rating: number;
  quote: string;
};

export type TestimonialsData = {
  funFactsTagline: string;
  funFactsTitle: string;
  funFactsTitleHighlight: string;
  funFactsCta: CtaLink;
  tagline: string;
  title: string;
  description: string;
  stats: TestimonialStat[];
  items: TestimonialItem[];
};

/* ---------- Process ---------- */

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
  icon: string;
  isHigh: boolean;
};

export type ProcessData = {
  tagline: string;
  title: string;
  titleHighlight: string;
  steps: ProcessStep[];
};

/* ---------- Blog ---------- */

export type BlogPost = {
  id: number;
  category: string;
  date: string;
  readTime: string;
  title: string;
  description: string;
  image: string;
  slug: string;
  author?: string;
  details?: BlogDetails;
};

export type BlogData = {
  tagline: string;
  title: string;
  description: string;
  viewAllLabel: string;
  viewAllHref: string;
  posts: BlogPost[];
};

/* ---------- Publications ---------- */

export type PublicationSection = {
  heading: string;
  content?: string;
  listItems?: {
    title: string;
    description: string;
  }[];
};

export type PublicationDetails = {
  subCategory: string;
  pdfSize: string;
  subtitle: string;
  sections: PublicationSection[];
};

export type PublicationItem = {
  id: number;
  category: string;
  title: string;
  date: string;
  description: string;
  image: string;
  slug: string;
  details?: PublicationDetails;
};

export type PublicationsData = {
  bannerTitle: string;
  items: PublicationItem[];
  labels?: Record<string, string>;
};

/* ---------- Awards & Recognition ---------- */

export type AwardsIntro = {
  tagline: string;
  title: string;
  titleHighlight: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
};

export type AwardsStat = {
  id: number;
  value: string;
  label: string;
  icon: string;
};

export type RecentAwardItem = {
  id: number;
  title: string;
  organization: string;
  year: string;
  badgeLabel: string;
  badgeSub: string;
  image?: string;
};

export type AwardsMembership = {
  id: number;
  title: string;
  description: string;
  icon: string;
};

export type AwardsRecognitionData = {
  bannerTitle: string;
  intro: AwardsIntro;
  stats: AwardsStat[];
  recentAwards: {
    title: string;
    viewAllLabel: string;
    viewAllHref: string;
    items: RecentAwardItem[];
  };
  memberships: {
    title: string;
    items: AwardsMembership[];
  };
};

export type BlogDetails = {
  paragraphs1: string[];
  quote: {
    text: string;
    author: string;
  };
  paragraphs2: string[];
  commentsCount: string;
};

export type LegalUpdateDetails = {
  introParagraph: string;
  sections: {
    title: string;
    paragraphs?: string[];
    listItems?: {
      bold: string;
      text: string;
    }[];
  }[];
};

export type LegalUpdateItem = {
  id: number;
  category: string;
  date: string;
  author: string;
  readTime: string;
  title: string;
  description: string;
  image: string;
  slug: string;
  details?: BlogDetails;
  legalDetails?: LegalUpdateDetails;
};

export type LegalPopularPost = {
  id: number;
  title: string;
  date: string;
  image: string;
  slug: string;
};

export type LegalUpdateData = {
  tagline: string;
  title: string;
  description: string;
  viewAllLabel: string;
  viewAllHref: string;
  posts: LegalUpdateItem[];
  popularPosts: LegalPopularPost[];
  practiceAreas: string[];
};

/* ---------- Case Studies ---------- */

export type CaseStudyDetails = {
  overview: {
    title: string;
    description: string;
  };
  approach: {
    title: string;
    description: string;
    items: string[];
  };
  result: {
    title: string;
    paragraphs: string[];
  };
};

export type CaseStudyItem = {
  id: number;
  category: string;
  title: string;
  description: string;
  image: string;
  slug: string;
  details?: CaseStudyDetails;
};

export type CaseStudiesData = {
  items: CaseStudyItem[];
};

/* ---------- Events ---------- */

export type EventFeature = {
  icon: string;
  title: string;
  subtitle: string;
};

export type EventSpeaker = {
  image: string;
  name: string;
  title: string;
  description: string;
};

export type EventAgendaItem = {
  time: string;
  title: string;
  description: string;
};

export type EventDetails = {
  dayStr: string;
  timeStr: string;
  locationDetails: string;
  about: string;
  features: EventFeature[];
  speakers: EventSpeaker[];
  agenda: EventAgendaItem[];
};

export type EventItem = {
  id: number;
  category: string;
  dateDay: string;
  dateMonth: string;
  dateYear: string;
  time: string;
  location: string;
  title: string;
  description: string;
  image: string;
  slug: string;
  details?: EventDetails;
};

export type UpcomingEvent = {
  id: number;
  dateDay: string;
  dateMonth: string;
  title: string;
  time: string;
  slug: string;
};

export type EventsData = {
  categories: string[];
  items: EventItem[];
  upcomingEvents: UpcomingEvent[];
  labels?: Record<string, string>;
};

/* ---------- Careers ---------- */

export type JobItem = {
  id: number;
  slug: string;
  title: string;
  badge: string;
  icon: string;
  department: string;
  experience: string;
  location: string;
  type: string;
  description: string;
  summary: string;
  jobDescription: string;
  responsibilities: string[];
  qualifications: string[];
  offers: string[];
};

export type CareerApplicationForm = {
  title: string;
  locations: string[];
  experienceOptions: string[];
  submitLabel: string;
};

export type CareerCTA = {
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  image: string;
};

export type CareerFeature = {
  title: string;
  description: string;
  icon: string;
};

export type CareersData = {
  tagline: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  jobs: JobItem[];
  applicationForm: CareerApplicationForm;
  cta: CareerCTA;
  features: CareerFeature[];
};

/* ---------- Offices ---------- */

export type OfficeLocation = {
  id: number;
  city: string;
  title: string;
  address: string;
  phone: string;
  email: string;
  image: string;
};

export type OfficesData = {
  tagline: string;
  title: string;
  description: string;
  items: OfficeLocation[];
};

/* ---------- Client Resource ---------- */

export type ResourceTopic = {
  id: number;
  title: string;
  icon: string;
};

export type PopularResource = {
  id: number;
  title: string;
  description: string;
  icon: string;
};

export type DownloadTool = {
  id: number;
  title: string;
  icon: string;
};

export type ClientResourceData = {
  tagline: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  image: string;
  topics: ResourceTopic[];
  popularResources: PopularResource[];
  downloads: DownloadTool[];
};

/* ---------- Book Consultation ---------- */

export type ConsultationFeature = {
  id: number;
  title: string;
  description: string;
  icon: string;
};

export type ConsultationStep = {
  id: number;
  title: string;
  description: string;
  icon: string;
};

export type ConsultationData = {
  tagline: string;
  title: string;
  description: string;
  sidebar: {
    title: string;
    features: ConsultationFeature[];
    footer: string;
  };
  steps: {
    title: string;
    items: ConsultationStep[];
  };
};

/* ---------- Terms & Conditions ---------- */

export type TermsSection = {
  id: number;
  title: string;
  content: string;
};

export type TermsData = {
  titleLine1: string;
  titleLine2: string;
  lastUpdated: string;
  intro: string;
  sections: TermsSection[];
};

/* ---------- Sitemap ---------- */

export type SitemapCategory = {
  id: number;
  title: string;
  icon: string;
  links: LinkItem[];
};

export type SitemapData = {
  tagline: string;
  title: string;
  categories: SitemapCategory[];
};

/* ---------- About page sections ---------- */

export type StatItem = {
  icon: string;
  value: string;
  label: string;
};

export type WhyChooseUsData = {
  tagline: string;
  title: string;
  titleHighlight: string;
  description: string;
  image: string;
  imageAlt: string;
  points: string[];
};

export type ApproachStep = {
  number: string;
  title: string;
  description: string;
  icon: string;
};

export type OurApproachData = {
  tagline: string;
  title: string;
  titleHighlight: string;
  steps: ApproachStep[];
};

export type ValueItem = {
  icon: string;
  title: string;
  description: string;
};

export type OurValuesData = {
  tagline: string;
  title: string;
  titleHighlight: string;
  backgroundImage: string;
  items: ValueItem[];
};

export type CallToActionData = {
  tagline: string;
  title: string;
  titleHighlight: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  phoneLabel: string;
  image: string;
  imageAlt: string;
};

/* ---------- Footer ---------- */

export type WorkingHour = {
  day: string;
  time: string;
};

export type FooterData = {
  logo: string;
  logoAlt: string;
  description: string;
  workingHoursTitle: string;
  workingHours: WorkingHour[];
  newsletterTitle: string;
  newsletterPlaceholder: string;
  newsletterButton: string;
  quickLinksTitle: string;
  quickLinks: LinkItem[];
  servicesTitle: string;
  serviceLinks: LinkItem[];
  infoTitle: string;
  copyright: string;
};

export type PagesData = {
  about: {
    bannerTitle: string;
    ctaHref: string;
    ctaLabel: string;
  };
  ourApproach: {
    bannerTitle: string;
  };
  caseStudy?: {
    bannerTitle: string;
  };
};

/* ---------- Root ---------- */

export type LawseraData = {
  ui: UIConfig;
  navbar: NavbarData;
  contact: ContactData & { labels?: Record<string, string> };
  social: SocialData;
  hero: HeroData;
  aboutUs: AboutUsData;
  services: ServicesData & { labels?: Record<string, string> };
  team: TeamData & { labels?: Record<string, string> };
  testimonials: TestimonialsData;
  process: ProcessData;
  blog: BlogData;
  publications: PublicationsData;
  awardsRecognition: AwardsRecognitionData;
  legalUpdates: LegalUpdateData;
  aboutStats: StatItem[];
  whyChooseUs: WhyChooseUsData;
  ourApproach: OurApproachData;
  ourValues: OurValuesData;
  callToAction: CallToActionData;
  footer: FooterData;
  pages: PagesData;
  caseStudies: CaseStudiesData;
  events: EventsData;
  careers: CareersData;
  offices: OfficesData;
  clientResource: ClientResourceData;
  consultation: ConsultationData;
  terms: TermsData;
  sitemap: SitemapData;
  industries: IndustriesData;
  news: {
    labels: Record<string, string>;
  };
};

/** Typed site content from `lawsera.json` */
export const site = lawseraJson as LawseraData;

export const navbar = site.navbar;
export const contact = site.contact;
export const social = site.social;
export const hero = site.hero;
export const aboutUs = site.aboutUs;
export const services = site.services;
export const team = site.team;
export const testimonials = site.testimonials;
export const process = site.process;
export const blog = site.blog;
export const publications = site.publications;
export const awardsRecognition = site.awardsRecognition;
export const legalUpdates = site.legalUpdates;
export const aboutStats = site.aboutStats;
export const whyChooseUs = site.whyChooseUs;
export const ourApproach = site.ourApproach;
export const ourValues = site.ourValues;
export const callToAction = site.callToAction;
export const footer = site.footer;
export const pages = site.pages;
export const caseStudies = site.caseStudies;
export const events = site.events;
export const careers = site.careers;
export const offices = site.offices;
export const clientResource = site.clientResource;
export const consultation = site.consultation;
export const terms = site.terms;
export const sitemap = site.sitemap;
export const industries: IndustriesData = site.industries;

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return team.members.find((member) => member.slug === slug);
}

export function getAllTeamSlugs(): string[] {
  return team.members.map((member) => member.slug);
}

export function getJobBySlug(slug: string): JobItem | undefined {
  return careers.jobs.find((job) => job.slug === slug);
}

export function getAllJobSlugs(): string[] {
  return careers.jobs.map((job) => job.slug);
}

export default site;
