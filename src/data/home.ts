import type { IconName } from '@/types/content';

export interface HomeCapability {
  title: string;
  description: string;
  icon: IconName;
  href: string;
}

// Homepage capability cards, as specified in the brief. They link to the matching service pillar.
export const homeCapabilities: HomeCapability[] = [
  {
    title: 'Software Engineering',
    description: 'Custom applications, web platforms and business systems.',
    icon: 'code',
    href: '/services#software-engineering',
  },
  {
    title: 'AI & Data Intelligence',
    description: 'Turn data into insights with AI, analytics and automation.',
    icon: 'brain-circuit',
    href: '/services#data-and-cloud',
  },
  {
    title: 'Systems Integration',
    description: 'Connect your systems and data across platforms.',
    icon: 'network',
    href: '/services#software-engineering',
  },
  {
    title: 'Cloud & Infrastructure',
    description: 'Build scalable and reliable cloud solutions.',
    icon: 'cloud',
    href: '/services#data-and-cloud',
  },
];
