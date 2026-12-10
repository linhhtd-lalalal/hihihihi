export type AccentColor = 'coral' | 'pinky' | 'butter' | 'skyblue' | 'sage';

export type ProjectCategory =
  | 'Graphic Design'
  | 'UI/UX Design'
  | 'Digital Products'
  | 'Marketing & Campaigns';

export interface ProfileData {
  fullName: string;
  shortName: string;
  roleTagline: string;
  heroGreeting: string;
  heroHeadline: string;
  heroIntro: string;
  heroStickyNote: string;
  location: string;
  email: string;
  phone: string;
  linkedinLabel: string;
  linkedinUrl: string;
  cvPath: string;
  cvDownloadName: string;
  portraitImage: string | null;
  education: {
    school: string;
    program: string;
    period: string;
    gpa: string;
    scholarship: string;
    ielts: string;
    relevantCourses: string[];
  };
  interests: string[];
  careerGoals: {
    summary: string;
    shortTerm: string;
    longTerm: string;
  };
  footerQuote: string;
}

export interface ExperienceMetric {
  value: string;
  label: string;
}

export interface ExperienceRole {
  id: string;
  docCode: string;
  tabLabel: string;
  title: string;
  period: string;
  accent: AccentColor;
  bullets: string[];
  metrics: ExperienceMetric[];
  links?: { label: string; url: string }[];
}

export interface OrganizationExperience {
  organization: string;
  websiteLabel: string;
  websiteUrl: string;
  overallPeriod: string;
  department: string;
  roles: ExperienceRole[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  docCode: string;
  title: string;
  category: ProjectCategory;
  accent: AccentColor;
  isPlaceholder: boolean;
  thumbnail: string | null;
  shortDescription: string;
  fullDescription: string;
  role: string;
  responsibilities: string[];
  tools: string[];
  results: string[];
  images: { src: string; alt: string; caption?: string }[];
  externalLinks: ProjectLink[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: AccentColor;
  items: { name: string; detail?: string }[];
}
