export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  type: 'full-time' | 'intern';
  bullets: string[];
  technologies: string[];
}

export interface Project {
  id: string;
  index: string;
  date: string;
  title: string;
  description: string;
  highlights: string[];
  technologies: string[];
  githubUrl?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  icon: string;
  colorClass: 'indigo' | 'cyan' | 'green' | 'amber';
  skills: Skill[];
}

export interface Skill {
  name: string;
  level: 'Learning' | 'Intermediate' | 'Proficient' | 'Advanced';
  proficiency: number;
}

export interface Achievement {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Certification {
  id: string;
  icon: string;
  title: string;
  issuer: string;
}

export interface SocialLink {
  label: string;
  url: string;
  ariaLabel: string;
}

export type Theme = 'light' | 'dark';
