export const site = {
  name: 'NKS Digital',
  legalName: 'NKS Digital',
  url: 'https://www.nks.com.my',
  tagline: 'Technology. Strategy. Possibility.',
  description:
    'NKS Digital is a technology consultancy and software engineering partner in Malaysia, helping organisations navigate technology, streamline operations and build digital solutions.',
  locale: 'en_MY',
  // Only rendered when a URL is provided. No social profiles are invented.
  social: {
    linkedin: undefined as string | undefined,
    youtube: undefined as string | undefined,
  },
  // Contact details are intentionally empty until confirmed by the client.
  contact: {
    email: 'nksdigitaladmin@nks.com.my',
    phone: '+60129292048',
    address: 'NO 9A,| JALAN BK5A/2, BANDAR KINRARA,| 47180, PUCHONG, SELANGOR',
  },
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Industries', href: '/industries' },
    { label: 'Our Work', href: '/our-work' },
    { label: 'About', href: '/about' },
  ],
  cta: { label: "Let's Talk", href: '/contact' },
} as const;

export type NavItem = (typeof site.nav)[number];
