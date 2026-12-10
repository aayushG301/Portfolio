/** Shapes of everything editable in src/data. Change content there, not in components. */

export interface Profile {
  name: string;
  roles: string[];
  tagline: string;
  summary: string;
  location: string;
  email: string;
  facts: string[];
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

export interface Project {
  name: string;
  kind: string;
  status?: string;
  stack: string[];
  points: string[];
  url?: string;
}

export interface HighlightBlock {
  title: string;
  items: string[];
}

export interface ProfileLink {
  label: string;
  /** Leave empty to hide the link until you add your URL. */
  url: string;
}

export interface SceneRef {
  /** Matches a label registered by the master timeline. */
  id: SceneId;
  label: string;
}

export type SceneId = 'home' | 'about' | 'skills' | 'projects' | 'highlights' | 'contact';
