/** Shapes of everything editable in src/data. Change content there, not in components. */

export interface Principle {
  title: string;
  text: string;
}

export interface Profile {
  name: string;
  roles: string[];
  /** The one-line pitch shown under the name. */
  headline: string;
  /** Two-sentence introduction shown next to the name. */
  intro: string;
  /** "Currently building…" line. */
  currently: string;
  location: string;
  email: string;
  facts: string[];
  /** Paragraphs of the About screen. */
  about: string[];
  principles: Principle[];
  exploring: string[];
  /** Closing paragraph on the contact screen. */
  contactPitch: string;
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  place: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ExternalLink {
  label: string;
  /** Leave empty to hide the link until you add your URL. */
  url: string;
}

export interface Project {
  name: string;
  tagline: string;
  status: 'Shipped' | 'In progress';
  year: string;
  kind: string;
  role: string;
  summary: string;
  problem: string;
  approach: string[];
  outcome: string[];
  stack: string[];
  /** Live demo, source code, case study. Empty urls are hidden. */
  links: ExternalLink[];
}

export interface ExperienceEntry {
  period: string;
  title: string;
  organisation: string;
  points: string[];
}

export interface Highlight {
  title: string;
  period: string;
  text: string;
}

export type ProfileLink = ExternalLink;

export type SceneId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'highlights'
  | 'contact';

export interface SceneRef {
  /** Matches a label registered by the master timeline. */
  id: SceneId;
  label: string;
}
