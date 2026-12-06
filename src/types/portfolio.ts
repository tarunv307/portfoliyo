export type StageMode = 'hero' | 'case';

export interface ArchitectureNode {
  layer: string;
  detail: string;
}

export interface FeaturedProject {
  id: string;
  number: string;
  ticketTitle: string;
  title: string;
  tagline: string;
  ticketRows: [string, string, string];
  descKey: string;
  descText: string;
  description: string;
  problemSolved: string;
  engineeringApproach: string;
  architectureNodes: ArchitectureNode[];
  functionality: string[];
  demoUrl?: string;
  githubUrl: string;
  githubLabel: string;
  isGithubProfileFallback: boolean;
  repoName?: string;
  stack: string[];
  category: string;
  statusNote?: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  homepage: string | null;
  fork: boolean;
  stargazers_count: number;
  updated_at: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  roleSummary: string;
  items: string[];
  verifiedProjects: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  detail: string;
  tag: string;
}
