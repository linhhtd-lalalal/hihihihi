import type { ProjectCategory, ProjectItem } from '../types/portfolio';

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'Graphic Design',
  'UI/UX Design',
  'Digital Products',
  'Marketing & Campaigns',
];

/**
 * Portfolio projects array.
 * Replace placeholder items or append real projects here without touching layout components.
 */
export const projectsData: ProjectItem[] = [
  {
    id: 'slot-graphic-design',
    docCode: 'Art-01',
    title: 'Visual Campaign & Social Artworks',
    category: 'Graphic Design',
    accent: 'pinky',
    isPlaceholder: true,
    thumbnail: null,
    shortDescription:
      'Blank design canvas reserved for upcoming social visuals, posters, and brand collaterals.',
    fullDescription:
      'This scrapbook folder is ready for your actual Graphic Design artworks, visual key frames, and social media design sets. Replace the thumbnail and images array in src/data/projects.ts whenever you are ready to showcase your designs.',
    role: 'Visual Designer (Template Ready)',
    responsibilities: [
      'Upload final poster, banner, or social carousel images into public/assets/projects/.',
      'Add brief creative rationale and audience context for recruiters.',
    ],
    tools: ['Photoshop', 'Canva'],
    results: ['Ready for real campaign visuals & reach metrics when uploaded.'],
    images: [],
    externalLinks: [],
  },
  {
    id: 'slot-uiux-design',
    docCode: 'UX-02',
    title: 'Web Interface & Sitemap Blueprint',
    category: 'UI/UX Design',
    accent: 'skyblue',
    isPlaceholder: true,
    thumbnail: null,
    shortDescription:
      'Scrapbook wireframe sheet reserved for Figma flows, sitemaps, and landing page prototypes.',
    fullDescription:
      'This folder slot is structured for UX/UI case studies — including user flow diagrams, information architecture sitemaps, wireframes, and interactive Figma prototype links.',
    role: 'UI/UX Designer (Template Ready)',
    responsibilities: [
      'Showcase user journey, sitemap structure, and key screen mockups.',
      'Link directly to your live Figma file or published landing page.',
    ],
    tools: ['Figma', 'Ladipage'],
    results: ['Ready for UX screenshots, conversion notes, and Figma prototype link.'],
    images: [],
    externalLinks: [],
  },
  {
    id: 'slot-digital-products',
    docCode: 'Prod-03',
    title: 'Digital Product Case Study',
    category: 'Digital Products',
    accent: 'coral',
    isPlaceholder: true,
    thumbnail: null,
    shortDescription:
      'Document mockup folder ready for digital product builds, specs, and live launches.',
    fullDescription:
      'Dedicated case-study template for digital products you own or collaborate on — supporting product goals, feature breakdowns, multi-screen galleries, and live URLs.',
    role: 'Product Owner / Builder (Template Ready)',
    responsibilities: [
      'Document problem statement, product scope, and launch workflow.',
      'Attach product screenshots and link to the live web app or repository.',
    ],
    tools: ['Figma', 'Python', 'SQL'],
    results: ['Ready for product outcomes, user adoption, and demo links.'],
    images: [],
    externalLinks: [],
  },
  {
    id: 'slot-marketing-campaigns',
    docCode: 'Mkt-04',
    title: 'Multi-Platform Content & Ads Funnel',
    category: 'Marketing & Campaigns',
    accent: 'butter',
    isPlaceholder: true,
    thumbnail: null,
    shortDescription:
      'Campaign dossier template ready for funnel breakdowns, UTM tracking insights, and creative assets.',
    fullDescription:
      'Structured dossier slot for Marketing & Campaigns — ideal for presenting campaign objectives, channel mix, UTM attribution setup, and visual/video creatives.',
    role: 'Marketing Executive (Template Ready)',
    responsibilities: [
      'Present campaign funnel stages, target audience insights, and creative formats.',
      'Add verified campaign snapshots and post links.',
    ],
    tools: ['Market Research', 'CapCut', 'Canva', 'Google Workspace'],
    results: ['Ready for verified campaign performance screenshots and takeaways.'],
    images: [],
    externalLinks: [],
  },
];
