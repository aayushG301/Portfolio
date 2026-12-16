export interface Profile {
  name: string;
  monogram: string;
  role: string;
  roles?: string[];
  shortTitle: string;
  location: string;
  heroEyebrow: string;
  heroHeadline: string[];
  introduction: string;
  currently?: string;
  chips?: string[];
  portrait: string;
  showPortrait: boolean;
  showAvailability: boolean;
  availabilityText?: string;
}

export type ProjectStatus = 'completed' | 'in-progress' | 'planned' | 'Hackathon';

export type ProjectDemoType =
  | 'lms-architecture'
  | 'game-of-life'
  | 'flagfilter-diff'
  | 'flash-sale-preview'
  | 'none';

export interface ArchitectureModule {
  id: string;
  title: string;
  layer: 'auth' | 'domain' | 'progress' | 'engagement' | 'infrastructure';
  summary: string;
  responsibilities: string[];
  endpoints?: string[];
  files?: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  longDescription?: string;

  status: ProjectStatus;
  statusNote?: string;
  featured: boolean;
  visible: boolean;
  order: number;

  technologies: string[];
  features: string[];

  problem?: string;
  solution?: string;
  contribution?: string;
  architecture?: string;
  architectureModules?: ArchitectureModule[];
  engineeringDecisions?: string[];
  challenges?: string[];
  outcomes?: string[];

  demoType?: ProjectDemoType;

  coverImage?: string;
  gallery?: string[];

  demoUrl?: string;
  repositoryUrl?: string;
  caseStudyUrl?: string;
  contributionUrl?: string;
}

export interface Skill {
  id: string;
  name: string;
  /** Project IDs where this skill is genuinely applied. */
  projects: string[];
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  order: number;
  skills: Skill[];
}

export interface Achievement {
  id: string;
  title: string;
  value: string;
  description: string;
  date?: string;
  link?: string;
  visible: boolean;
  order: number;
}

export interface ExperienceEntry {
  id: string;
  organisation: string;
  position: string;
  location: string;
  employmentType: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  responsibilities: string[];
  achievements?: string[];
  technologies?: string[];
  links?: { label: string; url: string }[];
  visible: boolean;
  order: number;
}

export interface EducationEntry {
  id: string;
  institution: string;
  shortName?: string;
  qualification: string;
  field: string;
  startDate: string;
  endDate: string;
  location: string;
  description?: string;
  visible: boolean;
  order: number;
}

export interface AboutContent {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  howIBuild?: { title: string; text: string }[];
  exploring?: string[];
  interests: string[];
  annotations: { label: string; value: string }[];
}

export interface ContactInfo {
  eyebrow: string;
  heading: string;
  subheading: string;
  email: string;
  phone: string;
  showPhone: boolean;
  location: string;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  visible: boolean;
  order: number;
}

export interface ResumeConfig {
  url: string;
  label: string;
  downloadLabel: string;
  visible: boolean;
}

export type SectionId =
  | 'home'
  | 'work'
  | 'skills'
  | 'highlights'
  | 'experience'
  | 'about'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  visible: boolean;
  order: number;
}

export interface SiteConfig {
  title: string;
  description: string;
  ogImage: string;
  favicon: string;
  enable3D: boolean;
  sections: {
    id: SectionId;
    visible: boolean;
    surface: 'dark' | 'light';
  }[];
}
