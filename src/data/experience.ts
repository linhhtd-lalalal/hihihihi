import type { OrganizationExperience } from '../types/portfolio';

export const experienceData: OrganizationExperience = {
  organization: 'Human Resources Club (HRC), FTU',
  websiteLabel: 'www.hrc.com.vn',
  websiteUrl: 'https://www.hrc.com.vn',
  overallPeriod: 'October 2025 – Present',
  department: 'Communications Department Member',
  roles: [
    {
      id: 'product-owner-2026',
      docCode: 'Doc-01',
      tabLabel: 'Product Owner',
      title: 'Product Owner – Member Recruitment 2026 & The Talented Candidate 2026',
      period: 'Sep 2026 – Nov 2026',
      accent: 'coral',
      metrics: [
        { value: '2,000+', label: 'Visits in 20 days' },
        { value: '700+', label: 'Applications in 20 days' },
        { value: '1,000+', label: 'Final-round registrations' },
        { value: '75%', label: 'Conversion in 5 days' },
      ],
      bullets: [
        'Designed the end-to-end sitemap and user interface in Figma, optimizing user flow for prospective applicants.',
        'Drove 2,000+ visits and 700+ applications within 20 days by distributing format-tailored content across Facebook, Threads, TikTok, Instagram, and community groups, tracking source conversion via UTM links.',
        'Built the landing page for The Final Round – The Talented Candidate 2026 with 1,000+ registrations and 75% conversion within 5 days.',
      ],
    },
    {
      id: 'marketing-executive-2026',
      docCode: 'Doc-02',
      tabLabel: 'Marketing Exec',
      title: 'Marketing Executive – Website www.hrc.com.vn',
      period: 'Jul 2026 – Sep 2026',
      accent: 'pinky',
      metrics: [
        { value: '900+', label: 'CVs converted in 3 months' },
        { value: '100,000+', label: 'Fanpage views in 2 months' },
      ],
      bullets: [
        'Converted 900+ CVs in 3 months through hrc.com.vn by running a multi-platform content funnel on Facebook, Threads, and TikTok.',
        'Produced visuals (Photoshop, Canva) for official fanpage HRC - Kênh thông tin tuyển dụng và kỹ năng uy tín cho sinh viên, reaching 100,000+ views within 2 months.',
      ],
      links: [
        { label: 'HRC Website', url: 'https://www.hrc.com.vn' },
        { label: 'HRC Official Fanpage', url: 'https://www.facebook.com/hrc.fanpage' },
      ],
    },
    {
      id: 'org-dev-executive-2026',
      docCode: 'Doc-03',
      tabLabel: 'Org Dev Exec',
      title: 'Organizational Development Executive',
      period: 'Feb 2026 – Jun 2026',
      accent: 'skyblue',
      metrics: [
        { value: '75%', label: 'Internal interaction lift' },
        { value: '3C', label: 'Research for EVP & USPs' },
      ],
      bullets: [
        "Conducted 3C research (Company, Customers, Competitors) to define HRC's employer value proposition and USPs, then turned it into TikTok and Facebook content that attracted candidates for the recruitment season.",
        'Lifted internal interaction to 75% with data-driven, multi-channel communication, including member engagement content (birthdays, gatherings) and the internal page.',
        'Expanded engagement networks across project teams, departments, and the HRC community through targeted campaigns.',
      ],
    },
  ],
};
