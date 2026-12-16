import { useEffect, useState } from 'react';
import {
  FEATURED_PROJECTS,
  GITHUB_HIGHLIGHTS,
  PROFILE,
  PROGRAMMING_FOUNDATIONS,
  PROJECT_TOOL_GROUPS,
  ProjectItem,
  SkillGroup,
} from '../data/portfolio';

export interface PortfolioProfile {
  name: string;
  initials: string;
  role: string;
  roles: string[];
  tagline: string;
  location: string;
  institute: string;
  degree: string;
  studyPeriod: string;
  codingExperience: string;
  webExperience: string;
  email: string;
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string;
  profilePhotos: string[];
}

export interface PortfolioData {
  profile: PortfolioProfile;
  programmingFoundations: { name: string; focus: string }[];
  projectToolGroups: SkillGroup[];
  experiencePoints: string[];
  featuredProjects: ProjectItem[];
  githubHighlights: { label: string; value: string; detail: string }[];
}

export const DEFAULT_EXPERIENCE_POINTS = [
  'Building fullstack web apps, FastAPI backends, and native Kotlin Android prototypes from scratch.',
  'Debugging, cleaning up codebases, and shipping iterative improvements across releases.',
  'Managing Git & GitHub workflows, dependency setups, and live Vercel deployments.',
  'Practicing data structures and algorithms alongside college coursework.',
];

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    ...PROFILE,
    roles: [
      'Fullstack Developer',
      'DevOps Practitioner',
      'ML Engineer',
      'Android App Builder',
    ],
  },
  programmingFoundations: PROGRAMMING_FOUNDATIONS,
  projectToolGroups: PROJECT_TOOL_GROUPS,
  experiencePoints: DEFAULT_EXPERIENCE_POINTS,
  featuredProjects: FEATURED_PROJECTS,
  githubHighlights: GITHUB_HIGHLIGHTS,
};

export function usePortfolioData() {
  const [data, setData] = useState<PortfolioData>(DEFAULT_PORTFOLIO_DATA);
  const [source, setSource] = useState<'fallback' | 'json'>('fallback');

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function loadPortfolioJson() {
      try {
        const res = await fetch('/data/portfolio.json', {
          signal: controller.signal,
          cache: 'no-cache',
        });
        if (!res.ok) return;
        const json = (await res.json()) as Partial<PortfolioData>;
        if (!active || !json) return;

        setData({
          profile: {
            ...DEFAULT_PORTFOLIO_DATA.profile,
            ...(json.profile ?? {}),
          },
          programmingFoundations:
            Array.isArray(json.programmingFoundations) && json.programmingFoundations.length > 0
              ? json.programmingFoundations
              : DEFAULT_PORTFOLIO_DATA.programmingFoundations,
          projectToolGroups:
            Array.isArray(json.projectToolGroups) && json.projectToolGroups.length > 0
              ? json.projectToolGroups
              : DEFAULT_PORTFOLIO_DATA.projectToolGroups,
          experiencePoints:
            Array.isArray(json.experiencePoints) && json.experiencePoints.length > 0
              ? json.experiencePoints
              : DEFAULT_PORTFOLIO_DATA.experiencePoints,
          featuredProjects:
            Array.isArray(json.featuredProjects) && json.featuredProjects.length > 0
              ? json.featuredProjects
              : DEFAULT_PORTFOLIO_DATA.featuredProjects,
          githubHighlights:
            Array.isArray(json.githubHighlights) && json.githubHighlights.length > 0
              ? json.githubHighlights
              : DEFAULT_PORTFOLIO_DATA.githubHighlights,
        });
        setSource('json');
      } catch {
        // Keep bundled fallback data silently when offline or aborted
      }
    }

    loadPortfolioJson();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return { data, source };
}
