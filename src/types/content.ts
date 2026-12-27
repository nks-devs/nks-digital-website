export const iconNames = [
  'code',
  'brain-circuit',
  'network',
  'cloud',
  'compass',
  'clipboard-check',
  'blocks',
  'layers',
  'message-square',
  'monitor-smartphone',
  'workflow',
  'database',
  'chart-column',
  'refresh-cw',
  'server',
  'search',
  'lightbulb',
  'rocket',
  'trending-up',
  'shopping-cart',
  'graduation-cap',
  'sprout',
  'building',
  'menu',
  'x',
  'chevron-down',
  'arrow-up-right',
  'arrow-right',
  'check',
  'map-pin',
  'mail',
  'phone',
  'shield-check',
  'target',
  'users',
  'globe',
  'store',
  'factory',
  'boxes',
  'cpu',
  'cog',
  'waypoints',
  'send',
  'cloud-upload',
] as const;

export type IconName = (typeof iconNames)[number];

export interface Service {
  slug: string;
  title: string;
  /** Short summary used on cards. */
  summary: string;
  /** Longer description used on the services page. */
  description: string;
  icon: IconName;
  capabilities: string[];
  useCases: string[];
}

export interface ServicePillar {
  id: string;
  title: string;
  intro: string;
  services: Service[];
}

export interface Industry {
  slug: string;
  title: string;
  /** One-line summary for cards. */
  summary: string;
  icon: IconName;
  /** Business challenges this sector commonly faces. Describes problems, not client history. */
  challenges: string[];
  /** Areas where NKS Digital can help. */
  howWeHelp: string[];
  /** Slugs of services from data/services.ts that apply to this sector. */
  serviceSlugs: string[];
}

export type ProjectStatus = 'Delivered' | 'Prototype' | 'Internal initiative';

export interface Project {
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  /** Short description for cards. */
  summary: string;
  /** Who the work was for, described generically. */
  client: string;
  /** Scope of work delivered. */
  scope: string[];
  /** Image path under /public. Omit to show the neutral placeholder. */
  image?: string;
  imageAlt?: string;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
  icon: IconName;
}
