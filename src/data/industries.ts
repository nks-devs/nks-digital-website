import type { Industry } from '@/types/content';

export const industries: Industry[] = [
  {
    slug: 'retail-and-distribution',
    title: 'Retail & Distribution',
    summary: 'Inventory, sales channels and supply chains that need to stay in step.',
    icon: 'shopping-cart',
    challenges: [
      'Stock levels that drift between stores, warehouses and online channels',
      'Sales data spread across point-of-sale, spreadsheets and accounting tools',
      'Manual ordering and delivery coordination that slows fulfilment',
      'Limited visibility into performance by outlet, product or region',
    ],
    howWeHelp: [
      'Integrating point-of-sale, inventory and accounting systems',
      'Building reporting dashboards for sales and stock performance',
      'Automating purchase orders and delivery workflows',
      'Designing e-commerce and corporate websites that support the business',
    ],
    serviceSlugs: [
      'systems-integration-and-api',
      'data-synchronisation',
      'business-intelligence-and-analytics',
      'business-process-automation',
      'web-and-mobile-applications',
    ],
  },
  {
    slug: 'education',
    title: 'Education',
    summary: 'Administration, learning platforms and student data handled with care.',
    icon: 'graduation-cap',
    challenges: [
      'Admissions, enrolment and records managed across separate systems',
      'Paper-based approvals that delay decisions for students and staff',
      'Institution-wide reporting that takes weeks to assemble',
      'Public-facing websites and portals that are hard to keep current',
    ],
    howWeHelp: [
      'Digitising admissions and approval workflows',
      'Connecting student information, finance and learning systems',
      'Creating reporting that gives leadership timely visibility',
      'Building secure web portals for students, parents and staff',
    ],
    serviceSlugs: [
      'business-process-automation',
      'systems-integration-and-api',
      'business-intelligence-and-analytics',
      'web-and-mobile-applications',
    ],
  },
  {
    slug: 'agriculture',
    title: 'Agriculture',
    summary: 'Farm operations, supply planning and produce tracking from field to market.',
    icon: 'sprout',
    challenges: [
      'Crop, harvest and yield records kept on paper or in disconnected files',
      'Difficulty forecasting supply and planning distribution',
      'Limited traceability across suppliers, processing and buyers',
      'Market and pricing information that arrives too late to act on',
    ],
    howWeHelp: [
      'Building simple digital records for operations and inventory',
      'Forecasting demand and supply using analytics',
      'Connecting farm, logistics and buyer systems',
      'Designing websites and channels to reach buyers directly',
    ],
    serviceSlugs: [
      'custom-software-development',
      'ai-and-machine-learning',
      'data-engineering-and-etl',
      'web-and-mobile-applications',
    ],
  },
  {
    slug: 'enterprise-and-institutions',
    title: 'Enterprise & Institutions',
    summary: 'Large organisations that need governed, connected and scalable technology.',
    icon: 'building',
    challenges: [
      'Overlapping systems and duplicated data across departments',
      'Legacy applications that are costly to change and hard to integrate',
      'Cloud and infrastructure decisions made without a clear target state',
      'Governance and reporting requirements that existing tools do not meet',
    ],
    howWeHelp: [
      'Enterprise architecture and technology roadmaps',
      'Modernising legacy applications and connecting them through APIs',
      'Planning and executing cloud migration with cost and security in view',
      'Building internal platforms and reporting for governance',
    ],
    serviceSlugs: [
      'enterprise-architecture',
      'systems-integration-and-api',
      'cloud-architecture-and-migration',
      'devops-and-infrastructure-automation',
    ],
  },
];
