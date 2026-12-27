import type { ServicePillar } from '@/types/content';

export const servicePillars: ServicePillar[] = [
  {
    id: 'technology-consulting',
    title: 'Technology Consulting',
    intro:
      'Clear direction before any build starts. We help leadership teams assess where technology can create value and how to get there.',
    services: [
      {
        slug: 'digital-transformation-strategy',
        title: 'Digital Transformation Strategy',
        summary: 'A practical roadmap that links technology investment to business priorities.',
        description:
          'We work with leadership to define goals, prioritise initiatives and sequence change so that digital investment supports the outcomes the business actually needs.',
        icon: 'compass',
        capabilities: ['Opportunity mapping', 'Roadmap and prioritisation', 'Investment business cases'],
        useCases: [
          'Deciding which manual processes to digitise first',
          'Setting a multi-year technology plan for a growing organisation',
        ],
      },
      {
        slug: 'technology-assessment',
        title: 'Technology Assessment',
        summary: 'An honest review of your current systems, risks and gaps.',
        description:
          'We review existing applications, infrastructure and data flows to identify what to keep, what to improve and what to replace.',
        icon: 'clipboard-check',
        capabilities: ['Systems and application review', 'Risk and gap analysis', 'Recommendations with options'],
        useCases: [
          'Understanding the true cost and risk of ageing internal systems',
          'Preparing for a platform change or vendor selection',
        ],
      },
      {
        slug: 'solution-architecture',
        title: 'Solution Architecture',
        summary: 'Designs that are sound, secure and ready to build.',
        description:
          'We design the structure of a solution, covering components, integrations, data and non-functional requirements, so that engineering can build with confidence.',
        icon: 'blocks',
        capabilities: ['Target architecture design', 'Integration patterns', 'Security and scalability planning'],
        useCases: [
          'Designing a new customer-facing platform',
          'Defining how a new system fits into an existing estate',
        ],
      },
      {
        slug: 'enterprise-architecture',
        title: 'Enterprise Architecture',
        summary: 'A whole-organisation view of systems, data and processes.',
        description:
          'We map the business capabilities, applications and data across the organisation to reduce duplication and guide consistent technology decisions.',
        icon: 'layers',
        capabilities: ['Capability and application mapping', 'Standards and governance', 'Target-state planning'],
        useCases: [
          'Reducing overlapping systems across departments',
          'Creating a shared reference for future technology decisions',
        ],
      },
      {
        slug: 'it-advisory',
        title: 'IT Advisory',
        summary: 'Ongoing independent guidance for technology decisions.',
        description:
          'We act as a trusted advisor on vendor choices, project governance and technology strategy, so that decisions are made with clear trade-offs in view.',
        icon: 'message-square',
        capabilities: ['Vendor and tool evaluation', 'Project health reviews', 'Technology advisory retainers'],
        useCases: [
          'Evaluating proposals from software vendors',
          'Getting an independent view on an in-flight project',
        ],
      },
    ],
  },
  {
    id: 'software-engineering',
    title: 'Software & Digital Engineering',
    intro:
      'Practical engineering that turns requirements into reliable software, from internal business systems to customer-facing applications.',
    services: [
      {
        slug: 'custom-software-development',
        title: 'Custom Software Development',
        summary: 'Business applications built around how your organisation works.',
        description:
          'We design and build custom software for workflows that off-the-shelf products do not cover well, with a focus on maintainability from the start.',
        icon: 'code',
        capabilities: ['Requirements and product discovery', 'Full-cycle development', 'Testing and release management'],
        useCases: [
          'Replacing spreadsheet-based operations with a proper system',
          'Building internal tools for approvals, reporting or inventory',
        ],
      },
      {
        slug: 'web-and-mobile-applications',
        title: 'Web & Mobile Applications',
        summary: 'Websites, web apps and mobile experiences for customers and staff.',
        description:
          'We build responsive web platforms and mobile applications with clean interfaces, fast performance and content that is easy to manage.',
        icon: 'monitor-smartphone',
        capabilities: ['Corporate and e-commerce websites', 'Web applications', 'Cross-platform mobile apps'],
        useCases: [
          'A corporate website that supports lead generation',
          'A staff-facing mobile tool for field operations',
        ],
      },
      {
        slug: 'business-process-automation',
        title: 'Business Process Automation',
        summary: 'Remove repetitive manual work and reduce errors.',
        description:
          'We map existing processes, then automate the steps that are repetitive, rule-based or prone to human error.',
        icon: 'workflow',
        capabilities: ['Process mapping', 'Workflow automation', 'Document and approval flows'],
        useCases: [
          'Automating order intake and invoice processing',
          'Streamlining onboarding and approval workflows',
        ],
      },
      {
        slug: 'ai-and-machine-learning',
        title: 'AI & Machine Learning',
        summary: 'Practical AI applied to problems with clear business value.',
        description:
          'We identify where AI and machine learning can help, prepare the data they need and build solutions that fit into everyday operations.',
        icon: 'brain-circuit',
        capabilities: ['Use-case assessment', 'Predictive models', 'AI-assisted workflows'],
        useCases: [
          'Forecasting demand to plan stock levels',
          'Classifying and routing incoming customer enquiries',
        ],
      },
      {
        slug: 'systems-integration-and-api',
        title: 'Systems Integration & API Development',
        summary: 'Connect applications so information flows without re-entry.',
        description:
          'We design and build APIs and integrations that connect your systems, whether they are cloud services, legacy applications or third-party platforms.',
        icon: 'network',
        capabilities: ['API design and development', 'Third-party platform integration', 'Legacy system connectivity'],
        useCases: [
          'Linking a point-of-sale system to inventory and accounting',
          'Exposing internal data securely to partners',
        ],
      },
    ],
  },
  {
    id: 'data-and-cloud',
    title: 'Data & Cloud Solutions',
    intro:
      'Reliable data foundations and cloud infrastructure, so that insight and growth are not held back by fragmented systems.',
    services: [
      {
        slug: 'data-engineering-and-etl',
        title: 'Data Engineering & ETL',
        summary: 'Pipelines that collect, clean and organise your data.',
        description:
          'We build extract, transform and load pipelines that bring data from multiple sources into a consistent, trusted form.',
        icon: 'database',
        capabilities: ['Data pipeline design', 'Extract, transform and load workflows', 'Data quality checks'],
        useCases: [
          'Consolidating sales data from several branches',
          'Preparing clean data for reporting and AI',
        ],
      },
      {
        slug: 'business-intelligence-and-analytics',
        title: 'Business Intelligence & Analytics',
        summary: 'Dashboards and reports that help people decide faster.',
        description:
          'We turn trusted data into dashboards and reports aligned with the questions each team needs to answer.',
        icon: 'chart-column',
        capabilities: ['KPI and dashboard design', 'Reporting automation', 'Self-service analytics'],
        useCases: [
          'Monitoring sales performance across outlets',
          'Tracking operational KPIs for management reviews',
        ],
      },
      {
        slug: 'data-synchronisation',
        title: 'Data Synchronisation',
        summary: 'Keep data consistent across systems in step with the business.',
        description:
          'We set up synchronisation between systems so that customer, product and transaction data stays consistent without manual copying.',
        icon: 'refresh-cw',
        capabilities: ['Real-time and scheduled sync', 'Conflict and error handling', 'Monitoring and alerts'],
        useCases: [
          'Keeping product catalogues aligned between e-commerce and in-store systems',
          'Syncing customer records across CRM and finance',
        ],
      },
      {
        slug: 'cloud-architecture-and-migration',
        title: 'Cloud Architecture & Migration',
        summary: 'Scalable, secure cloud foundations and a planned path to get there.',
        description:
          'We design cloud architectures and plan migrations that minimise disruption, controlling cost and security from the outset.',
        icon: 'cloud',
        capabilities: ['Cloud architecture design', 'Migration planning and execution', 'Cost and security review'],
        useCases: [
          'Moving on-premise applications to a managed cloud platform',
          'Designing a resilient environment for a growing web platform',
        ],
      },
      {
        slug: 'devops-and-infrastructure-automation',
        title: 'DevOps & Infrastructure Automation',
        summary: 'Faster, safer releases and infrastructure you can reproduce.',
        description:
          'We automate build, test and deployment pipelines and manage infrastructure as code, so that changes ship reliably.',
        icon: 'server',
        capabilities: ['CI/CD pipelines', 'Infrastructure as code', 'Monitoring and operations'],
        useCases: [
          'Shortening the time from code change to production release',
          'Recreating environments consistently for testing and recovery',
        ],
      },
    ],
  },
];

export const allServices = servicePillars.flatMap((pillar) => pillar.services);
