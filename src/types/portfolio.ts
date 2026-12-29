export type ProjectCategory =
  | "SaaS Platform"
  | "Full-Stack App"
  | "Mobile App"
  | "Web Platform"
  | "Creative Frontend";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  repoName: string;
  githubUrl: string;
  liveUrl?: string;
  description: string;
  highlights: string[];
  technologies: string[];
  languages: string[];
  visualVariant:
    | "edusaas"
    | "brain"
    | "school"
    | "attendance"
    | "bossitiviti"
    | "mes";
  accentColor: string;
  secondaryAccent: string;
  /** True when the preview visual is an original illustration rather than a live screenshot. */
  isIllustration: boolean;
  /** Optional real screenshot path if available under public/ */
  imageUrl?: string;
  statusNote?: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  updated_at: string;
  pushed_at: string;
  fork: boolean;
}

export interface TechGroup {
  id: string;
  label: string;
  subtitle: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface JourneyMilestone {
  id: string;
  period: string;
  title: string;
  summary: string;
  tags: string[];
}
