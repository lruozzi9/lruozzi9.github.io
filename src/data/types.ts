import type { PackageRole } from './shared';

export type CaseStudy = {
  client: string;
  url: string;
  platform: string;
  sector: string;
  summary: string;
  highlights: string[];
  stack: string[];
  draft?: boolean;
};

export type Experience = {
  period: string;
  title: string;
  org: string;
  orgUrl?: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type QuestionId = 'what' | 'work' | 'proof' | 'beyond' | 'how' | 'curious' | 'personal' | 'contact';

export type Question = {
  question: string;
  answer: string;
  points?: string[];
};

export type Content = {
  meta: { description: string; cvDescription: string };
  role: string;
  location: string;
  headline: string;
  intro: string;
  questions: Record<QuestionId, Question>;
  architecture: string;
  languages: { name: string; level: string }[];
  caseStudies: CaseStudy[];
  packageDescriptions: Record<string, string>;
  infrastructure: { summary: string; steps: { title: string; text: string }[] };
  skills: { group: string; items: string[] }[];
  experience: Experience[];
  now: { title: string; text: string }[];
};

export type Ui = {
  languageName: string;
  switchLabel: string;
  cvLabel: string;
  cta: { contact: string; cv: string };
  questionsLabel: string;
  fullCareer: string;
  photoAlt: string;
  toolbox: string;
  stats: { syliusCore: string; phpstan: string; external: string; installs: string };
  packagesTitle: string;
  packagesSubtitle: string;
  installs: string;
  upstream: string;
  certification: string;
  conferences: string;
  draft: string;
  roles: Record<PackageRole, string>;
  footer: string;
  cv: {
    title: string;
    back: string;
    save: string;
    experience: string;
    projects: string;
    openSource: string;
    openSourceText: (syliusCore: number, external: number) => string;
    authorOf: string;
    skills: string;
    certification: string;
    conferences: string;
    languages: string;
  };
};
