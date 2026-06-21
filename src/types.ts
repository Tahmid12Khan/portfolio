/** Content model for the portfolio. See content.ts for the data itself. */

/** A string that may contain inline HTML emphasis (<strong>, <span class="hl">, …). */
export type RichText = string;

export interface Links {
  email: string;
  linkedin: string;
  github: string;
  cv: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface Hero {
  nameLines: string[];
  subtitle: string;
  statusBadge: string;
  body: string;
  stats: HeroStat[];
}

export interface Fact {
  label: string;
  value: string;
}

export interface About {
  paragraphs: RichText[];
  facts: Fact[];
}

export interface ImpactCard {
  value: string;
  /** Smaller trailing unit rendered after the value (e.g. "/min", "ms", "%"). */
  unit?: string;
  desc: RichText;
  /** Column span in the 4-col grid. */
  span: 1 | 2;
  /** Minimum card height in px. */
  minHeight: number;
  /** Big-number font size in px. */
  fontSize: number;
  /** CSS colour for the number (token var or hex). */
  color: string;
  /** rgba() colour for the radial glow blob. */
  glow: string;
}

export interface Impact {
  cards: ImpactCard[];
}

export interface ExperienceIntro {
  company: RichText;
  dates: string;
  description: string;
}

export interface Role {
  title: string;
  dates: string;
  bullets: RichText[];
}

export interface Experience {
  intro: ExperienceIntro;
  roles: Role[];
}

export interface LeadershipItem {
  glyph: string;
  title: string;
  body: RichText;
}

export interface Project {
  title: string;
  description: RichText;
  tags: string[];
}

export interface WorkGroup {
  category: string;
  note?: string;
  projects: Project[];
}

export interface Work {
  note: string;
  groups: WorkGroup[];
}

export interface StackGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  title: string;
  degree: string;
  dates: string;
  detail: RichText;
}

export interface CertificationsCard {
  title: string;
  items: string[];
}

export interface CompetitiveItem {
  rank: string;
  text: string;
}

export interface CompetitiveCard {
  title: string;
  items: CompetitiveItem[];
}

export interface EducationSection {
  education: EducationItem;
  certifications: CertificationsCard;
  competitive: CompetitiveCard;
}

export interface Contact {
  title: string;
  body: string;
}

export interface Footer {
  copyright: string;
  note: string;
}

export interface SiteContent {
  links: Links;
  hero: Hero;
  about: About;
  impact: Impact;
  experience: Experience;
  leadership: LeadershipItem[];
  work: Work;
  stack: StackGroup[];
  education: EducationSection;
  contact: Contact;
  footer: Footer;
}
