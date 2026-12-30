export type BrandLocale = 'en' | 'fr'

// Single source of truth for the site's entity information.
// Every page, metadata block, structured-data node and machine-readable file
// reads from here so brand details stay consistent across the site.
export const brand = {
  name: 'JeuxScopes.com',
  shortName: 'JeuxScopes',
  domain: 'jeuxscopes.com',
  url: 'https://jeuxscopes.com',
  tagline: 'Explore the World of Games.',
  contactEmail: 'contact@jeuxscopes.com',
  inquirySubject: 'Inquiry regarding JeuxScopes.com',
  category: 'Premium domain name',
  industry: 'Domain names — gaming and interactive entertainment',
  languages: ['en', 'fr'] as const,
  status: 'Available for acquisition',
  // No verified official social profiles exist for this domain, so `sameAs`
  // is intentionally omitted from structured data.
  socialProfiles: [] as string[],
  updatedAt: '2026-12-23',
  shortDescription:
    'JeuxScopes.com is a premium .com domain name offered for acquisition by its owner, suited to potential gaming, game discovery, gaming media, and interactive entertainment projects.',
  longDescription:
    'JeuxScopes.com is the official website for the JeuxScopes.com domain name, which is offered for acquisition by its owner. The name combines “jeux,” the French word for games, with “scopes,” which suggests exploration and a broad view. Only the domain name is offered; this site does not represent an operating gaming business, and no website, software, user base, traffic, or revenue is included.',
  publisherDescription:
    'Official website for the JeuxScopes.com domain name, which is offered for acquisition by its owner.',
} as const

export const routes = {
  home: '/',
  frHome: '/fr',
  about: '/about',
  useCases: '/use-cases',
  faq: '/faq',
  guides: '/guides',
  guide: (slug: string) => `/guides/${slug}`,
  glossary: '/gaming-domain-glossary',
  monitoring: '/monitoring',
} as const

const inquiryBody = [
  'Hello Abdelali,',
  '',
  `I am interested in acquiring ${brand.name}. Please share your pricing details and the Escrow transfer process.`,
  '',
  'Best regards,',
].join('\r\n')

export const inquiryHref = `mailto:${brand.contactEmail}?subject=${encodeURIComponent(brand.inquirySubject)}&body=${encodeURIComponent(inquiryBody)}`
export const inquiryHrefFr = inquiryHref

export function absoluteUrl(path: string): string {
  if (!path || path === '/') return brand.url
  return new URL(path, `${brand.url}/`).toString()
}

export const entityIds = {
  website: `${brand.url}/#website`,
  publisher: `${brand.url}/#publisher`,
  brand: `${brand.url}/#brand`,
  domain: `${brand.url}/#domain`,
  offer: `${brand.url}/#offer`,
} as const

export type BrandFact = {
  label: string
  value: string
}

export const brandFacts: BrandFact[] = [
  { label: 'Official brand name', value: brand.name },
  { label: 'Official domain', value: brand.domain },
  { label: 'Official website', value: `${brand.url}/` },
  { label: 'Status', value: 'Available for acquisition — confirm current status with the owner' },
  { label: 'Category', value: 'Premium .com domain name' },
  { label: 'Industry relevance', value: 'Gaming, game discovery, gaming media, and interactive entertainment' },
  {
    label: 'Brand meaning',
    value:
      '“Jeux” is French for games; “Scopes” suggests exploration and a broad view; “.com” is a globally recognized extension',
  },
  { label: 'Offer scope', value: 'Domain name only — no business, website, users, traffic, or revenue included' },
  { label: 'Languages', value: 'English (primary) and French' },
  { label: 'Geographic relevance', value: 'International, with a natural connection to French-speaking audiences' },
  { label: 'Contact', value: brand.contactEmail },
  { label: 'Official social profiles', value: 'None listed on this site' },
]
