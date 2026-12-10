import type { SkillGroup } from '../types/portfolio';

export const skillsData: SkillGroup[] = [
  {
    id: 'technical',
    title: 'Technical & Creative',
    subtitle: 'Analytics, design & production tools',
    accent: 'coral',
    items: [
      { name: 'Python for Data Analysis' },
      { name: 'SQL' },
      { name: 'Market Research' },
      { name: 'Photoshop' },
      { name: 'Canva' },
      { name: 'Figma' },
      { name: 'Ladipage' },
      { name: 'CapCut' },
      { name: 'After Effects', detail: 'Basic' },
    ],
  },
  {
    id: 'office',
    title: 'Office & Productivity',
    subtitle: 'Documentation, decks & spreadsheets',
    accent: 'butter',
    items: [
      { name: 'Microsoft Office', detail: 'PowerPoint, Excel, Word' },
      { name: 'Google Workspace', detail: 'Docs, Sheets, Slides, Drive' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Cross-cultural communication',
    accent: 'skyblue',
    items: [
      { name: 'English', detail: 'IELTS 7.0 — Proficient verbal & written' },
      { name: 'Chinese', detail: 'Beginner' },
    ],
  },
  {
    id: 'interpersonal',
    title: 'Interpersonal & Leadership',
    subtitle: 'How I work with teams',
    accent: 'sage',
    items: [
      { name: 'Problem-solving' },
      { name: 'Leadership' },
      { name: 'Teamwork' },
      { name: 'Adaptability' },
      { name: 'Project Management' },
    ],
  },
];
