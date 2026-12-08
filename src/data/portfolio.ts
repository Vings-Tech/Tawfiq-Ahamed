export type SectionId = 'home' | 'about' | 'experience' | 'skills' | 'contact';

export interface NavItem {
  id: Extract<SectionId, 'home' | 'about' | 'experience' | 'contact'>;
  label: string;
}

export interface ProfileFact {
  label: string;
  value: string;
  isNumeric?: boolean;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  cgpa: string;
}

export interface ExperienceEntry {
  id: string;
  index: string;
  title: string;
  organization: string;
  location: string;
  duration: string;
  categoryLabel: string;
  description?: string;
  responsibilities: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
}

export interface AchievementEntry {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
}

export interface EmailConfig {
  /**
   * Extracted PDF text showed "taw 546@gmail.com".
   * Keep verifiedAddress as null until the exact email address is confirmed.
   */
  verifiedAddress: string | null;
  pendingNote: string;
}

export interface ContactConfig {
  email: EmailConfig;
  phone: {
    display: string;
    href: string;
  };
  whatsapp: {
    display: string;
    href: string;
  };
  location: {
    city: string;
    country: string;
    full: string;
  };
  /**
   * Optional LinkedIn URL. Only rendered when a real verified URL is provided.
   */
  linkedinUrl: string | null;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_DATA = {
  initials: 'TA',
  greeting: "Hello, I'm",
  name: 'Tawfiq Ahamed',
  title: 'Business Research & Development',
  description:
    'Turning complex information into meaningful insights and informed business decisions through research, analytical thinking and structured communication.',
  highlights: [
    'Public Policy Graduate',
    'Research & Analysis',
    'Based in Dubai, UAE',
  ],
  resumePath: '/resume/Tawfiq_Ahamed_Resume_Dubai_Business-1.pdf',
  resumeFilename: 'Tawfiq_Ahamed_Resume_Dubai_Business-1.pdf',
};

export const ABOUT_DATA = {
  heading: 'About Me',
  subtitle: 'A little about my background and professional journey.',
  paragraphs: [
    'B.A. Public Policy graduate with strong research, analytical and structured-communication skills built through intensive independent study and a published policy project. Comfortable distilling complex data into clear, decision-ready reports under deadline pressure.',
    "Interested in applying research discipline and client-facing communication skills to business development, market research and coordination opportunities in Dubai's commercial sector.",
  ],
  facts: [
    { label: 'Full Name', value: 'Tawfiq Ahamed' },
    { label: 'Location', value: 'Dubai, UAE' },
    { label: 'Degree', value: 'B.A. Public Policy' },
    { label: 'Graduation', value: '2024', isNumeric: true },
    { label: 'CGPA', value: '7.84/10', isNumeric: true },
    { label: 'Residence Visa', value: 'Valid until 2028', isNumeric: true },
  ] satisfies ProfileFact[],
  education: {
    degree: 'B.A. Public Policy',
    institution:
      'BS Abdur Rahman Crescent Institute of Science and Technology (Deemed University)',
    location: 'Chennai, India',
    duration: '2021–2024',
    cgpa: '7.84/10',
  } satisfies EducationEntry,
};

export const EXPERIENCE_DATA = {
  heading: 'Experience & Research',
  subtitle:
    'Independent analytical discipline and structured academic sector research.',
  entries: [
    {
      id: 'exp-01',
      index: '01',
      title: 'Independent Research & Analysis',
      organization: 'Self-directed',
      location: 'Chennai, India',
      duration: '2024 – Present',
      categoryLabel: 'Independent Study',
      description:
        'Independent research and analytical work through full-time competitive examination preparation.',
      responsibilities: [
        'Research and synthesise large volumes of economic, regulatory and current-affairs data.',
        'Prepare structured, time-bound written reports.',
        'Manage independent multi-month work plans.',
        'Consistently meet deadlines without external supervision.',
        'Apply structured frameworks to complex problems.',
        'Present clear, evidence-based conclusions.',
        'Use ChatGPT and Gemini to accelerate information gathering and first-draft report production.',
      ],
    },
    {
      id: 'exp-02',
      index: '02',
      title: 'Policy Research Project — Tamil Nadu Edible Oils Sector',
      organization: 'BS Abdur Rahman Crescent Institute of Science and Technology',
      location: 'Chennai, India',
      duration: 'January 2024 – May 2024',
      categoryLabel: 'Academic Research Project',
      responsibilities: [
        'Led primary and secondary market and sector research.',
        'Studied production, distribution and demand trends.',
        'Translated research findings into a client-ready policy document.',
        'Presented practical recommendations to an evaluation panel.',
        'Coordinated with a four-member team.',
        'Divided data collection, analysis and presentation responsibilities.',
        'Delivered the project within a fixed deadline.',
      ],
    },
  ] satisfies ExperienceEntry[],
};

export const SKILLS_DATA = {
  heading: 'Skills & Expertise',
  subtitle:
    'Core analytical methodologies, communication practices, and research tools.',
  categories: [
    {
      id: 'research-strategy',
      title: 'Research & Strategy',
      items: [
        'Market Research',
        'Internet Research',
        'Data Analysis',
        'Report Writing',
        'Competitive Analysis Basics',
      ],
    },
    {
      id: 'communication',
      title: 'Communication',
      items: ['Structured Business Communication', 'Stakeholder Reporting'],
    },
    {
      id: 'tools-technology',
      title: 'Tools & Technology',
      items: [
        'Microsoft Word',
        'Microsoft Excel',
        'Microsoft PowerPoint',
        'ChatGPT',
        'Gemini',
        'Social Media Platforms',
      ],
    },
    {
      id: 'core-competencies',
      title: 'Core Competencies',
      items: [
        'Critical Thinking',
        'Problem Solving',
        'Time Management',
        'Attention to Detail',
        'Adaptability',
      ],
    },
  ] satisfies SkillCategory[],
};

export const ACHIEVEMENTS_DATA = {
  heading: 'Achievements & Activities',
  subtitle: 'Leadership training and applied policy framework milestones.',
  items: [
    {
      id: 'ncc-b',
      title: "NCC 'B' Certificate",
      subtitle: 'National Cadet Corps',
      description:
        'Trained in discipline, leadership and teamwork through structured drills and camps.',
    },
    {
      id: 'capstone-2024',
      title: 'Public Policy Capstone Project — 2024',
      description:
        'Built and presented a complete sector framework covering production, distribution and welfare policy.',
    },
  ] satisfies AchievementEntry[],
};

export const CONTACT_DATA: {
  heading: string;
  supportingText: string;
  closingStatement: string;
  config: ContactConfig;
} = {
  heading: "Let's Connect.",
  supportingText:
    "Have an opportunity or an idea to discuss? I'm interested in connecting with professionals, exploring opportunities and contributing to meaningful business research and development initiatives.",
  closingStatement:
    'Open to meaningful conversations and professional opportunities.',
  config: {
    email: {
      verifiedAddress: 'realtortawfi@gmail.com',
      pendingNote:
        'Email address pending verification. Reach out directly via Phone or WhatsApp.',
    },
    phone: {
      display: '+971 58 571 0622',
      href: 'tel:+971585710622',
    },
    whatsapp: {
      display: '+971 58 571 0622',
      href: 'https://wa.me/971585710622',
    },
    location: {
      city: 'Dubai',
      country: 'United Arab Emirates',
      full: 'Saeed Tower, Sheikh Zayed Road, Dubai',
    },
    linkedinUrl: null,
  },
};
