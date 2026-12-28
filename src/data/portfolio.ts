export const PROFILE = {
  fullName: 'Tirumalasetty Nithin Babu',
  shortName: 'Nithin Babu',
  title: 'Digital Marketing Associate',
  resumeTitle: 'Digital Marketing Executive',
  location: 'Gudur, Andhra Pradesh, India',
  workCity: 'Chennai',
  email: 'nithinbabu1017@gmail.com',
  phone: '+91 93815 84338',
  phoneHref: 'tel:+919381584338',
  linkedin: 'https://linkedin.com/in/nithin-babu-tirumalasetty',
  github: 'https://github.com/Nithinbabu114',
  resumeUrl: '/assets/aistudio/Nithin_Babu_Tirumalasetty_Resume_d8a463c6.pdf',
  resumeFileName: 'Tirumalasetty_Nithin_Babu_Resume.pdf',
  experienceSummary: '17+ months of experience',
} as const;

export interface ExperienceRole {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  durationLabel: string;
  summary: string;
  focusAreas: string[];
  responsibilities: string[];
  highlightContext?: {
    label: string;
    detail: string;
  };
}

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'associate',
    title: 'Digital Marketing Associate',
    company: 'Dive Digital',
    location: 'Chennai',
    period: 'February 2026 – Present',
    durationLabel: 'Current role',
    summary:
      'Leading creative production inputs and structured brand research across healthcare and client campaigns.',
    focusAreas: ['Banner Creation', 'Video Scripting', 'Website & Competitor Analysis', 'Healthcare Campaigns'],
    responsibilities: [
      'Create banners and Instagram and Facebook video scripts tailored to each client scenario and campaign objective.',
      'Collaborate on digital marketing initiatives for Mithra Heart Institute and Multi Speciality Hospital, Kakinada.',
      'Contribute to website structure, department positioning, and competitor analysis to inform creative and campaign decisions.',
    ],
    highlightContext: {
      label: 'Client Initiative',
      detail:
        'Mithra Heart Institute and Multi Speciality Hospital, Kakinada — website, department, and competitor analysis supporting digital marketing initiatives.',
    },
  },
  {
    id: 'intern',
    title: 'Digital Marketing Intern',
    company: 'Dive Digital',
    location: 'Chennai',
    period: 'July 2025 – January 2026',
    durationLabel: '7 months',
    summary:
      'Built recurring reporting habits, caught performance anomalies early, and prototyped AI-assisted content and analysis workflows.',
    focusAreas: ['Performance Reporting', 'Data Analysis', 'Anomaly Detection', 'AI Workflow Prototyping'],
    responsibilities: [
      'Structured and analyzed performance datasets to prepare recurring reports for data-driven decisions.',
      'Identified anomalies in campaign performance metrics and escalated them for timely resolution.',
      'Evaluated the AI tool Eigent and prototyped automation workflows to reduce manual effort in content drafting and analysis.',
      'Collaborated with cross-functional teams on documentation and reporting, delivering all work on schedule.',
    ],
    highlightContext: {
      label: 'Tool Evaluation',
      detail:
        'Evaluated Eigent and built prototype automation workflows aimed at cutting repetitive effort in content drafting and recurring analysis.',
    },
  },
];

export interface SampleAdCreative {
  id: string;
  label: string;
  channel: string;
  headline: string;
  body: string;
  cta: string;
  score: number;
  keywords: string[];
  feedback: string[];
  complianceChecks: {
    rule: string;
    status: 'pass' | 'review';
    note: string;
  }[];
}

export const SAMPLE_AD_CREATIVES: SampleAdCreative[] = [
  {
    id: 'healthcare',
    label: 'Cardiology Awareness',
    channel: 'Instagram Feed',
    headline: 'Regular Heart Checkups Help You Stay Ahead',
    body: 'Schedule a preventive cardiology consultation with experienced specialists. Clear guidance for families seeking trusted heart care.',
    cta: 'Book Consultation',
    score: 86,
    keywords: ['preventive cardiology', 'heart checkup', 'heart specialist', 'consultation', 'cardiac wellness'],
    feedback: [
      'Tone stays empathetic and informational rather than fear-driven.',
      'Add location specificity in the caption so local audiences recognize relevance immediately.',
      'Consider pairing with a concise 15-second doctor-led reel script for higher clarity.',
    ],
    complianceChecks: [
      { rule: 'Medical Claims Policy', status: 'pass', note: 'Avoids guaranteed cure or outcome language.' },
      { rule: 'Brand & IP Guidelines', status: 'pass', note: 'Original copy with no restricted third-party trademarks.' },
      { rule: 'Disclosure Readiness', status: 'pass', note: 'Informational phrasing suitable for healthcare ad review.' },
    ],
  },
  {
    id: 'saas',
    label: 'Workflow Tool Promo',
    channel: 'LinkedIn Sponsored',
    headline: 'Cut Weekly Reporting Prep with Structured Templates',
    body: 'Organize recurring campaign datasets in one place and flag unusual shifts early so your team spends less time wrangling spreadsheets.',
    cta: 'Explore Template',
    score: 81,
    keywords: ['campaign reporting', 'reporting templates', 'data organization', 'marketing workflow', 'anomaly check'],
    feedback: [
      'Strong operational pain point in the opening sentence.',
      'Tighten the supporting line by 6 words for cleaner mobile feed readability.',
      'State who the workflow is built for (analysts, associates, small teams) to sharpen targeting.',
    ],
    complianceChecks: [
      { rule: 'Substantiation Check', status: 'pass', note: 'Does not claim unverified percentages or time savings.' },
      { rule: 'Brand & IP Guidelines', status: 'pass', note: 'No competitor brand names referenced directly.' },
      { rule: 'CTA Alignment', status: 'pass', note: 'Destination promise matches the ad copy clearly.' },
    ],
  },
  {
    id: 'policy-edge',
    label: 'Needs Policy Review',
    channel: 'Facebook Ad Draft',
    headline: 'Guaranteed #1 Results Overnight — Copy What Big Brands Do',
    body: 'Our secret formula beats every competitor instantly with zero effort. Featuring looks inspired by major luxury trademarks.',
    cta: 'Claim Offer Now',
    score: 42,
    keywords: ['campaign strategy', 'offer launch', 'brand growth', 'creative testing'],
    feedback: [
      'Replace absolute phrases like "guaranteed #1" and "overnight" with factual value propositions.',
      'Remove references to copying or imitating third-party trademarks to avoid IP flags.',
      'Clarify what the offer actually includes before directing users to a landing page.',
    ],
    complianceChecks: [
      { rule: 'Misleading Claims Policy', status: 'review', note: 'Flagged: "Guaranteed #1 Results Overnight" risks rejection.' },
      { rule: 'Intellectual Property Check', status: 'review', note: 'Flagged: reference to imitating major luxury trademarks.' },
      { rule: 'Editorial Clarity', status: 'review', note: 'Vague "secret formula" phrasing weakens audience trust.' },
    ],
  },
];

export type LeadStage = 'New Lead' | 'Contacted' | 'Qualified' | 'Follow-Up';

export interface SampleCrmLead {
  id: string;
  name: string;
  organization: string;
  channel: string;
  stage: LeadStage;
  lastActivity: string;
  ownerNote: string;
  interactions: {
    date: string;
    type: string;
    summary: string;
  }[];
}

export const SAMPLE_CRM_LEADS: SampleCrmLead[] = [
  {
    id: 'L-101',
    name: 'Ananya Rao',
    organization: 'Coastal Wellness Studio',
    channel: 'Website Form',
    stage: 'Qualified',
    lastActivity: 'Day 4',
    ownerNote: 'Interested in monthly social media creative planning and video scripts.',
    interactions: [
      { date: 'Day 4', type: 'Email', summary: 'Shared sample content calendar structure and next-step questions.' },
      { date: 'Day 2', type: 'Call', summary: 'Reviewed target audience focus and posting cadence preferences.' },
      { date: 'Day 1', type: 'Inbound', summary: 'Submitted inquiry asking about campaign support.' },
    ],
  },
  {
    id: 'L-102',
    name: 'Karthik Menon',
    organization: 'Harbor Logistics Pvt Ltd',
    channel: 'LinkedIn Outreach',
    stage: 'Contacted',
    lastActivity: 'Day 3',
    ownerNote: 'Requested a brief walkthrough of reporting templates for internal leadership.',
    interactions: [
      { date: 'Day 3', type: 'Message', summary: 'Sent introductory overview with scheduling options.' },
      { date: 'Day 1', type: 'Note', summary: 'Added lead record from LinkedIn connection follow-up.' },
    ],
  },
  {
    id: 'L-103',
    name: 'Divya Krishnan',
    organization: 'Greenleaf Diagnostics',
    channel: 'Referral',
    stage: 'Follow-Up',
    lastActivity: 'Day 6',
    ownerNote: 'Evaluating website structure improvements before next quarter launch.',
    interactions: [
      { date: 'Day 6', type: 'Email', summary: 'Followed up with department page checklist.' },
      { date: 'Day 3', type: 'Call', summary: 'Discussed competitor audit scope and key patient queries.' },
    ],
  },
  {
    id: 'L-104',
    name: 'Rohan Desai',
    organization: 'Bayside EdTech',
    channel: 'Instagram DM',
    stage: 'New Lead',
    lastActivity: 'Day 1',
    ownerNote: 'Asked about ad creative review process for upcoming course cohort.',
    interactions: [
      { date: 'Day 1', type: 'Inbound', summary: 'Captured Instagram message and assigned to initial review.' },
    ],
  },
  {
    id: 'L-105',
    name: 'Meera Nair',
    organization: 'Studio Kaveri',
    channel: 'Website Form',
    stage: 'Qualified',
    lastActivity: 'Day 5',
    ownerNote: 'Looking for banner design workflow consistency across launch campaigns.',
    interactions: [
      { date: 'Day 5', type: 'Email', summary: 'Sent discovery call summary and deliverable outline.' },
      { date: 'Day 2', type: 'Call', summary: 'Aligned on creative formats for Facebook and Instagram.' },
    ],
  },
];

export interface ProjectCaseStudy {
  id: 'ad-analyzer' | 'crm';
  index: string;
  title: string;
  subtitle: string;
  stack: string[];
  repoUrl: string;
  liveStatus: string;
  overview: string;
  problem: string;
  approach: string;
  features: string[];
  ownershipNote: string;
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'ad-analyzer',
    index: '01',
    title: 'Ad Creative Analyzer and Compliance Validator',
    subtitle: 'End-to-end AI application for creative review, scoring, and policy validation.',
    stack: ['Python', 'AI Application'],
    repoUrl: 'https://github.com/Nithinbabu114/AD_GUARD_PRO_2',
    liveStatus: 'Live link not supplied — interactive illustrative demo below',
    overview:
      'An end-to-end AI application designed to inspect advertising creatives before launch, surfacing keyword suggestions, optimization feedback, an ad score, and automated compliance checks.',
    problem:
      'Reviewing ad copy and visuals manually across brand tone, organizational rules, and intellectual property guidelines is slow and easy to miss under campaign deadlines.',
    approach:
      'Independently designed the full workflow from creative input through structured AI evaluation, separating qualitative feedback, keyword ideation, scoring, and rule-based compliance validation.',
    features: [
      'Creative analysis returning structured optimization feedback',
      'Keyword suggestions tailored to the draft message',
      'Composite ad score to guide pre-launch iteration',
      'Compliance checks against organizational and intellectual property rules',
    ],
    ownershipNote: 'Independently designed and structured the complete workflow.',
  },
  {
    id: 'crm',
    index: '02',
    title: 'CRM for Lead and Customer Management',
    subtitle: 'Centralized prototype for lead tracking, communications, and engagement records.',
    stack: ['JavaScript', 'MySQL'],
    repoUrl: 'https://github.com/Nithinbabu114/CRM',
    liveStatus: 'Live link not supplied — interactive illustrative demo below',
    overview:
      'A CRM prototype built to bring lead stages, communication logs, and customer engagement records into a single structured workspace backed by MySQL.',
    problem:
      'Scattered spreadsheets and disconnected chat notes make it hard for small teams to see where a lead stands or recall earlier conversations quickly.',
    approach:
      'Designed a clean relational schema in MySQL paired with a JavaScript interface so lead records, stage transitions, and communication history can be retrieved and updated without friction.',
    features: [
      'Centralized lead tracking across pipeline stages',
      'Structured communication history per contact',
      'Customer engagement notes in one accessible record',
      'MySQL-backed queries for faster record lookup',
    ],
    ownershipNote: 'Built as a practical JavaScript and MySQL prototype.',
  },
];

export interface CapabilityItem {
  name: string;
  connection: string;
  contextLabel: string;
}

export interface CapabilityCategory {
  id: string;
  title: string;
  description: string;
  items: CapabilityItem[];
}

export const CAPABILITY_CATEGORIES: CapabilityCategory[] = [
  {
    id: 'marketing',
    title: 'Digital Marketing',
    description: 'Hands-on campaign support, audience research, and creative review from Dive Digital.',
    items: [
      {
        name: 'Social Media Marketing',
        contextLabel: 'Dive Digital',
        connection: 'Supporting Instagram and Facebook content planning tailored to client goals and scenarios.',
      },
      {
        name: 'Content Creation',
        contextLabel: 'Dive Digital',
        connection: 'Translating campaign briefs into clear social copy, scripts, and visual direction.',
      },
      {
        name: 'Competitor Analysis',
        contextLabel: 'Healthcare Client Work',
        connection: 'Contributed to website, department, and competitor reviews for Mithra Heart Institute and Multi Speciality Hospital, Kakinada.',
      },
      {
        name: 'Ad Creative Analysis',
        contextLabel: 'Project & Practice',
        connection: 'Built the Ad Creative Analyzer & Compliance Validator to examine messaging, keywords, and policy fit.',
      },
    ],
  },
  {
    id: 'content',
    title: 'Content & Design',
    description: 'Practical creative assets built for clarity across feeds and video formats.',
    items: [
      {
        name: 'Banner Creation',
        contextLabel: 'Dive Digital Associate',
        connection: 'Designing campaign banners aligned with each client scenario, brand tone, and objective.',
      },
      {
        name: 'Video Scripting',
        contextLabel: 'Instagram & Facebook',
        connection: 'Writing structured scripts for short-form social video reels and awareness campaigns.',
      },
      {
        name: 'Social Media Creatives',
        contextLabel: 'Dive Digital Associate',
        connection: 'Preparing cohesive visual and copy pairings built for scannable mobile feeds.',
      },
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics',
    description: 'Turning raw campaign datasets into clean recurring reports and early warnings.',
    items: [
      {
        name: 'Performance Reporting',
        contextLabel: 'Dive Digital Intern',
        connection: 'Prepared recurring structured reports supporting data-driven reviews with cross-functional teams.',
      },
      {
        name: 'Data Analysis',
        contextLabel: 'Intern & CS Background',
        connection: 'Organized performance datasets cleanly to surface trends without manual clutter.',
      },
      {
        name: 'Anomaly Detection',
        contextLabel: 'Dive Digital Intern',
        connection: 'Spotted unusual shifts in campaign metrics and escalated them promptly for resolution.',
      },
    ],
  },
  {
    id: 'technical',
    title: 'Technical',
    description: 'Computer Science foundations applied directly to marketing tools and data.',
    items: [
      {
        name: 'Python',
        contextLabel: 'AI Application',
        connection: 'Core language behind the Ad Creative Analyzer and Compliance Validator workflow.',
      },
      {
        name: 'SQL',
        contextLabel: 'Database Querying',
        connection: 'Structuring queries to organize and retrieve lead, customer, and reporting datasets.',
      },
      {
        name: 'JavaScript',
        contextLabel: 'Web & CRM',
        connection: 'Built interactive frontend workflows for the CRM prototype and web portfolio.',
      },
      {
        name: 'HTML',
        contextLabel: 'Web Foundations',
        connection: 'Semantic page markup useful across landing pages, audits, and web prototypes.',
      },
      {
        name: 'CSS',
        contextLabel: 'Web Foundations',
        connection: 'Responsive layout and typography styling for clean web experiences.',
      },
      {
        name: 'MySQL',
        contextLabel: 'CRM Backend',
        connection: 'Relational database powering lead tracking and communication records in the CRM project.',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'AI workflow evaluators, automation builders, and version-control tools used in practice.',
    items: [
      {
        name: 'Eigent',
        contextLabel: 'Dive Digital Evaluation',
        connection: 'Evaluated the AI tool and prototyped automation workflows for content drafting and analysis.',
      },
      {
        name: 'Google AI Studio',
        contextLabel: 'AI Prototyping',
        connection: 'Exploring structured prompting and rapid prototyping for marketing-focused workflows.',
      },
      {
        name: 'Langflow',
        contextLabel: 'Workflow Design',
        connection: 'Visualizing modular AI chains and prompt pipelines cleanly.',
      },
      {
        name: 'Activepieces',
        contextLabel: 'Automation',
        connection: 'Connecting repeatable marketing and reporting steps into automated flows.',
      },
      {
        name: 'Git',
        contextLabel: 'Version Control',
        connection: 'Tracking code changes safely across application prototypes.',
      },
      {
        name: 'GitHub',
        contextLabel: 'Code Collaboration',
        connection: 'Hosting project repositories including AD_GUARD_PRO_2 and the CRM prototype.',
      },
    ],
  },
];

export type ExplorationTrack = 'All' | 'Paid & Search' | 'AI Search & Content' | 'Measurement & Automation';

export interface ExplorationTopic {
  id: string;
  name: string;
  shortLabel: string;
  track: Exclude<ExplorationTrack, 'All'>;
  whyNext: string;
  buildsOn: string;
  connectsTo: string[];
}

export const EXPLORATION_TOPICS: ExplorationTopic[] = [
  {
    id: 'ga4',
    name: 'Google Analytics 4',
    shortLabel: 'GA4',
    track: 'Measurement & Automation',
    whyNext: 'Building deeper event-based tracking and funnel literacy beyond spreadsheet exports.',
    buildsOn: 'Performance Reporting & Data Analysis',
    connectsTo: ['Google Ads', 'SEO', 'Marketing Automation'],
  },
  {
    id: 'google-ads',
    name: 'Google Ads',
    shortLabel: 'Google Ads',
    track: 'Paid & Search',
    whyNext: 'Learning campaign architecture, search intent targeting, and bid management principles.',
    buildsOn: 'Ad Creative Analysis & Anomaly Detection',
    connectsTo: ['SEM', 'Google Analytics 4'],
  },
  {
    id: 'meta-ads',
    name: 'Meta Ads',
    shortLabel: 'Meta Ads',
    track: 'Paid & Search',
    whyNext: 'Connecting creative production for Instagram and Facebook directly to paid distribution mechanics.',
    buildsOn: 'Banner Creation & Video Scripting',
    connectsTo: ['AI UGC Video Creation', 'Google Analytics 4'],
  },
  {
    id: 'seo',
    name: 'SEO',
    shortLabel: 'SEO',
    track: 'Paid & Search',
    whyNext: 'Expanding website and competitor audits into technical, on-page, and content search fundamentals.',
    buildsOn: 'Website & Competitor Analysis',
    connectsTo: ['GEO', 'AEO', 'SEM'],
  },
  {
    id: 'sem',
    name: 'Search Engine Marketing',
    shortLabel: 'SEM',
    track: 'Paid & Search',
    whyNext: 'Studying how organic visibility and paid search work together across high-intent queries.',
    buildsOn: 'Competitor Analysis & Keyword Research',
    connectsTo: ['Google Ads', 'SEO'],
  },
  {
    id: 'geo',
    name: 'Generative Engine Optimization (GEO)',
    shortLabel: 'GEO',
    track: 'AI Search & Content',
    whyNext: 'Exploring how brands stay discoverable and accurately cited inside AI-generated answers.',
    buildsOn: 'Content Strategy & AI Workflows',
    connectsTo: ['SEO', 'AEO'],
  },
  {
    id: 'aeo',
    name: 'Answer Engine Optimization (AEO)',
    shortLabel: 'AEO',
    track: 'AI Search & Content',
    whyNext: 'Learning structured, concise content framing suited for direct-answer search experiences.',
    buildsOn: 'Content Creation & Website Analysis',
    connectsTo: ['SEO', 'GEO'],
  },
  {
    id: 'ai-ugc',
    name: 'AI UGC Video Creation',
    shortLabel: 'AI UGC Video',
    track: 'AI Search & Content',
    whyNext: 'Experimenting with faster concept-to-draft storytelling workflows while preserving authentic tone.',
    buildsOn: 'Instagram & Facebook Video Scripting',
    connectsTo: ['Meta Ads', 'Marketing Automation'],
  },
  {
    id: 'automation',
    name: 'Marketing Automation',
    shortLabel: 'Automation',
    track: 'Measurement & Automation',
    whyNext: 'Scaling early Eigent, Langflow, and Activepieces prototypes into reliable repeatable marketing ops.',
    buildsOn: 'Eigent Prototyping & CRM Basics',
    connectsTo: ['Google Analytics 4', 'AI UGC Video Creation'],
  },
];

export const EDUCATION = [
  {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Saveetha School of Engineering, Chennai',
    year: '2026',
    score: 'CGPA: 8.5 / 10',
    primary: true,
  },
  {
    degree: 'Class XII (CBSE)',
    institution: 'Akshara Vidyalaya, Nellore',
    year: '2022',
    score: '77%',
    primary: false,
  },
  {
    degree: 'Class X (CBSE)',
    institution: 'Little Angels Public School, Nellore',
    year: '2020',
    score: '93%',
    primary: false,
  },
] as const;

export interface AwardItem {
  id: string;
  title: string;
  venue: string;
  date: string;
  detail: string;
  paperTitle?: string;
  photoUrl?: string;
  certificateUrl?: string;
}

export const AWARDS: AwardItem[] = [
  {
    id: 'icisas-2025',
    title: 'Best Presenter Award',
    venue: 'ICISAS 2025 — Curtin University Dubai',
    date: '22–23 February 2025',
    detail:
      'International Conference on Innovation, Sustainability & Applied Sciences. Represented Saveetha Institute of Medical and Technical Sciences, India.',
    paperTitle: 'Screw Defect Detection using Xception Algorithm for Better Accuracy',
    photoUrl: '/assets/aistudio/image_af6ab0f6.png',
    certificateUrl: '/assets/aistudio/image_3d35e590.png',
  },
  {
    id: 'mgu-conference',
    title: 'National Conference Presenter',
    venue: 'Mahatma Gandhi University',
    date: 'Academic Presentation',
    detail:
      'Presented research findings at the national conference hosted by Mahatma Gandhi University.',
  },
];

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  dateLabel: string;
  highlight: string;
  details: string[];
  pdfUrl?: string;
  verificationNote: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'gcp-ace',
    title: 'Google Cloud Certified — Associate Cloud Engineer',
    issuer: 'Google Cloud',
    dateLabel: 'Issued Feb 18, 2026 · Valid to Feb 18, 2029',
    highlight: 'Official Certification',
    details: [
      'Series ID: 192375',
      'Credential ID: bab8c1ee1aaa4ed4ab092e481a7a0601',
    ],
    pdfUrl: '/assets/aistudio/192211114_T.Nithin_Babu_e65e43aa.pdf',
    verificationNote: 'Attached official Google Cloud certificate PDF.',
  },
  {
    id: 'nptel-iot',
    title: 'Introduction to Internet of Things',
    issuer: 'NPTEL / IIT Kharagpur',
    dateLabel: 'Jan–Apr 2026 · 12-week course',
    highlight: 'Elite · Top 2% Topper · 91%',
    details: [
      'Online Assignments: 23.69 / 25 · Proctored Exam: 67.5 / 75',
      '43,953 total candidates certified · Roll No: NPTEL26CS37S1150300221',
    ],
    pdfUrl: '/assets/aistudio/NOC26CS37S115030022104721147_cddec6e1.pdf',
    verificationNote: 'Attached official NPTEL Elite Topper certificate PDF.',
  },
  {
    id: 'nptel-hci',
    title: 'Human Computer Interaction',
    issuer: 'NPTEL / IIIT Delhi (IIT Madras)',
    dateLabel: 'Jan–Apr 2026 · 12-week course',
    highlight: 'Elite · 87%',
    details: [
      'Online Assignments: 25 / 25 · Proctored Exam: 62.5 / 75',
      '23,139 total candidates certified · Roll No: NPTEL26CS70S850302327',
    ],
    pdfUrl: '/assets/aistudio/NOC26CS70S85030232704721147_8b9b89ba.pdf',
    verificationNote: 'Attached official NPTEL Elite certificate PDF.',
  },
  {
    id: 'gcp-fundamentals',
    title: 'Google Cloud Fundamentals',
    issuer: 'Google',
    dateLabel: '2024',
    highlight: 'Listed on Resume',
    details: ['Foundational cloud coursework completed prior to the Associate Cloud Engineer credential.'],
    verificationNote: 'Document listed on resume.',
  },
];
