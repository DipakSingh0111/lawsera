import lawseraJson from "./lawsera.json";

export { getIcon, iconMap, type IconName, type IconComponent } from "./icons";

const sections = lawseraJson.categories.Lawsera.sections;

export type SectionProps<T = unknown> = {
  data?: T;
  className?: string;
};

// Explicit Inferred Types
export type NavbarData = typeof sections.Header.variants.LawseraHeader1;
export type TopbarData = typeof sections.Topbar.variants.LawseraTopbar1;
export type HeroData = typeof sections.Banner.variants.LawseraBanner1;
export type AboutUsData = typeof sections.About.variants.LawseraAbout1;
export type AboutStatsData = typeof sections.AboutStats.variants.LawseraAboutStats1;
export type WhyChooseUsData = typeof sections.WhyChooseUs.variants.LawseraWhyChooseUs1;
export type OurApproachData = typeof sections.OurApproach.variants.LawseraOurApproach1;
export type ServicesData = typeof sections.Services.variants.LawseraServices1;
export type ProcessData = typeof sections.Process.variants.LawseraProcess1;
export type TeamData = typeof sections.Team.variants.LawseraTeam1;
export type TestimonialsData = typeof sections.Testimonial.variants.LawseraTestimonial1;
export type OurValuesData = typeof sections.OurValues.variants.LawseraOurValues1;
export type AwardsRecognitionData = typeof sections.AwardsRecognition.variants.LawseraAwardsRecognition1;
export type BlogData = typeof sections.Blog.variants.LawseraBlog1;
export type PublicationsData = typeof sections.Publications.variants.LawseraPublications1;
export type LegalUpdateData = typeof sections.LegalUpdates.variants.LawseraLegalUpdates1;
export type NewsMediaData = typeof sections.NewsMedia.variants.LawseraNewsMedia1;
export type CaseStudiesData = typeof sections.CaseStudy.variants.LawseraCaseStudy1;
export type EventsData = typeof sections.Events.variants.LawseraEvents1;
export type CareersData = typeof sections.Careers.variants.LawseraCareers1;
export type OfficesData = typeof sections.Offices.variants.LawseraOffices1;
export type ClientResourceData = typeof sections.ClientResource.variants.LawseraClientResource1;
export type ConsultationData = typeof sections.Consultation.variants.LawseraConsultation1;
export type TermsData = typeof sections.Terms.variants.LawseraTerms1;
export type PrivacyData = typeof sections.Privacy.variants.LawseraPrivacy1;
export type SitemapData = typeof sections.Sitemap.variants.LawseraSitemap1;
export type IndustriesData = typeof sections.Industries.variants.LawseraIndustries1;
export type CallToActionData = typeof sections.CallToAction.variants.LawseraCallToAction1;
export type FooterData = typeof sections.Footer.variants.LawseraFooter1;
export type FaqData = typeof sections.FAQ.variants.LawseraFaq1;
export type UIData = typeof sections.UI.variants.LawseraUI1;

export const site = {
  navbar: sections.Header.variants.LawseraHeader1,
  contact: sections.Contact.variants.LawseraContact1,
  social: {
    label: sections.Topbar.variants.LawseraTopbar1.socialLabel,
    links: sections.Topbar.variants.LawseraTopbar1.socialLinks,
  },
  hero: sections.Banner.variants.LawseraBanner1,
  aboutUs: sections.About.variants.LawseraAbout1,
  services: sections.Services.variants.LawseraServices1,
  team: sections.Team.variants.LawseraTeam1,
  testimonials: sections.Testimonial.variants.LawseraTestimonial1,
  process: sections.Process.variants.LawseraProcess1,
  blog: sections.Blog.variants.LawseraBlog1,
  blogDetail: sections.BlogDetail.variants.LawseraBlogDetail1,
  legalUpdates: sections.LegalUpdates.variants.LawseraLegalUpdates1,
  newsMedia: sections.NewsMedia.variants.LawseraNewsMedia1,
  publications: sections.Publications.variants.LawseraPublications1,
  publicationDetail: sections.PublicationDetail.variants.LawseraPublicationDetail1,
  awardsRecognition: sections.AwardsRecognition.variants.LawseraAwardsRecognition1,
  aboutStats: sections.AboutStats.variants.LawseraAboutStats1,
  whyChooseUs: sections.WhyChooseUs.variants.LawseraWhyChooseUs1,
  ourApproach: sections.OurApproach.variants.LawseraOurApproach1,
  ourValues: sections.OurValues.variants.LawseraOurValues1,
  callToAction: sections.CallToAction.variants.LawseraCallToAction1,
  footer: sections.Footer.variants.LawseraFooter1,
  pages: sections.PageBanner.variants.LawseraInnerBanner1,
  caseStudies: sections.CaseStudy.variants.LawseraCaseStudy1,
  caseStudyDetail: sections.CaseStudyDetail.variants.LawseraCaseStudyDetail1,
  serviceDetail: sections.ServiceDetail.variants.LawseraServiceDetail1,
  events: sections.Events.variants.LawseraEvents1,
  careers: sections.Careers.variants.LawseraCareers1,
  jobDetail: sections.JobDetail.variants.LawseraJobDetail1,
  offices: sections.Offices.variants.LawseraOffices1,
  clientResource: sections.ClientResource.variants.LawseraClientResource1,
  consultation: sections.Consultation.variants.LawseraConsultation1,
  terms: sections.Terms.variants.LawseraTerms1,
  privacy: sections.Privacy.variants.LawseraPrivacy1,
  sitemap: sections.Sitemap.variants.LawseraSitemap1,
  industries: sections.Industries.variants.LawseraIndustries1,
  industryDetail: sections.IndustryDetail.variants.LawseraIndustryDetail1,
  faq: sections.FAQ.variants.LawseraFaq1,
  ui: {
    ...sections.UI.variants.LawseraUI1,
    buttons: {
      ...sections.UI.variants.LawseraUI1.buttons,
      primary: {
        ...sections.Header.variants.LawseraHeader1.cta,
        readMore: sections.UI.variants.LawseraUI1.buttons.readMore,
        getInTouch: sections.UI.variants.LawseraUI1.buttons.getInTouch,
        viewDirections: sections.UI.variants.LawseraUI1.buttons.viewDirections,
        viewAllPages: sections.UI.variants.LawseraUI1.buttons.viewAllPages,
      },
    },
    contactWidget: {
      ...sections.UI.variants.LawseraUI1.contactWidget,
      phoneNumber: sections.Contact.variants.LawseraContact1.phones[0],
      emails: sections.Contact.variants.LawseraContact1.emails,
      addressLines: sections.Contact.variants.LawseraContact1.addressLines,
    },
  },
};

export type SiteData = typeof site;
export type ContactData = typeof site.contact;
export type SocialData = typeof site.social;
export const ui = {
  buttons: { primary: site.navbar.cta },
  contactWidget: {
    phoneNumber: site.contact.phoneNumber,
    emails: site.contact.emails,
    addressLines: site.contact.addressLines,
  },
};
export type UIConfig = typeof ui;

export type ServiceItem = (typeof sections.Services.variants.LawseraServices1.items)[number];
export type ServiceDetail = any; 
export type TeamMember = (typeof sections.Team.variants.LawseraTeam1.members)[number];
export type TestimonialItem = (typeof sections.Testimonial.variants.LawseraTestimonial1.items)[number];
export type BlogPost = (typeof sections.Blog.variants.LawseraBlog1.posts)[number];
export type PublicationItem = any;
export type ProcessStep = (typeof sections.Process.variants.LawseraProcess1.steps)[number];
export type FaqCategory = any;
export type CareerItem = (typeof sections.Careers.variants.LawseraCareers1.jobs)[number];
export type OfficeLocation = (typeof sections.Offices.variants.LawseraOffices1.items)[number];
export type SitemapCategory = (typeof sections.Sitemap.variants.LawseraSitemap1.categories)[number];
export type EventItem = (typeof sections.Events.variants.LawseraEvents1.items)[number];

export const navbar = site.navbar;
export const contact = site.contact;
export const social = site.social;
export const pages = site.pages;
export { ui as uiConfig };

export function getAllTeamSlugs() {
  return site.team.members.map((m: any) => m.slug);
}

export function getTeamMemberBySlug(slug: string) {
  return site.team.members.find((m: any) => m.slug === slug);
}

export function getAllJobSlugs() {
  return site.careers.jobs.map((j: any) => j.slug);
}

export function getJobBySlug(slug: string) {
  const job = site.careers.jobs.find((j: any) => j.slug === slug);
  if (job) {
    const details = site.jobDetail?.bySlug?.[slug as keyof typeof site.jobDetail.bySlug];
    if (details) {
      return { ...job, ...details };
    }
  }
  return job;
}

export function getAllNewsSlugs() {
  return site.newsMedia.posts.map((p) => p.slug);
}

export function getNewsBySlug(slug: string) {
  return site.newsMedia.posts.find((p) => p.slug === slug);
}

export function getServiceBySlug(slug: string) {
  const service = site.services.items.find((s: any) => s.slug === slug);
  if (service) {
    const details = (site.serviceDetail as any)?.bySlug?.[slug] || (site.serviceDetail as any)?.shared;
    return { ...service, details };
  }
  return null;
}

export function getEventBySlug(slug: string) {
  const event = site.events.items.find((e: any) => e.slug === slug);
  if (event) {
    if (!event.details && site.events.items[0].details) {
      // Fallback to the first event's details if missing!
      return { ...event, details: site.events.items[0].details };
    }
    return event;
  }
  return null;
}

export type NewsMediaItem = (typeof site.newsMedia.posts)[number];

export function getPageBanner(key: keyof typeof site.pages | string) {
  const pagesData = site.pages as Record<string, { title?: string } | string>;
  const entry = pagesData[key];
  if (entry && typeof entry === "object" && "title" in entry) {
    return entry;
  }
  return { title: typeof entry === "string" ? entry : String(key) };
}

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

/** Always starts with Home — then any parent/current crumbs. */
export function buildBreadcrumbs(
  ...items: BreadcrumbItem[]
): BreadcrumbItem[] {
  return [
    { label: site.pages.homeLabel || "Home", href: "/" },
    ...items,
  ];
}

/** Banner title from pages config with safe fallback. */
export function pageBannerTitle(key: string, fallback?: string) {
  return getPageBanner(key).title || fallback || key;
}
