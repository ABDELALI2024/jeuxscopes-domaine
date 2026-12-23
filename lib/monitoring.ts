// Configuration for the internal AI-visibility monitoring workspace at /monitoring.
// Every value shown on that page is either read from the environment at request
// time (integration configured or not) or is an explicit "not yet tested"
// placeholder. No performance numbers are stored or invented here.

export type MeasurementSource = {
  id: string
  name: string
  envVar?: string
  alwaysOn?: boolean
  whatToWatch: string
  howToConnect: string
}

export const measurementSources: MeasurementSource[] = [
  {
    id: 'vercel-analytics',
    name: 'Vercel Analytics',
    alwaysOn: true,
    whatToWatch: 'Visitors, top pages, and referrers — including referrals from AI chat platforms.',
    howToConnect: 'Already active: the analytics component is rendered in the site layout for every page.',
  },
  {
    id: 'google-search-console',
    name: 'Google Search Console',
    envVar: 'GOOGLE_SITE_VERIFICATION',
    whatToWatch: 'Indexing status, impressions, clicks, queries, and Core Web Vitals for jeuxscopes.com.',
    howToConnect:
      'Verify the domain property, then add GOOGLE_SITE_VERIFICATION to the project environment to emit the verification meta tag.',
  },
  {
    id: 'bing-webmaster',
    name: 'Bing Webmaster Tools',
    envVar: 'BING_SITE_VERIFICATION',
    whatToWatch: 'Bing indexing, search queries, and Copilot-related discovery signals.',
    howToConnect:
      'Add the site in Bing Webmaster Tools, then set BING_SITE_VERIFICATION to the msvalidate.01 value.',
  },
  {
    id: 'ga4',
    name: 'Google Analytics 4',
    envVar: 'NEXT_PUBLIC_GA_MEASUREMENT_ID',
    whatToWatch: 'Traffic sources, referrals from AI platforms, and engagement on guides and the FAQ.',
    howToConnect: 'Set NEXT_PUBLIC_GA_MEASUREMENT_ID to a GA4 measurement ID (G-XXXXXXXXXX) to load the tag.',
  },
]

export const aiPlatforms = [
  { id: 'chatgpt', name: 'ChatGPT Search' },
  { id: 'google-ai', name: 'Google AI Overviews / Gemini' },
  { id: 'perplexity', name: 'Perplexity' },
  { id: 'copilot', name: 'Microsoft Copilot' },
  { id: 'claude', name: 'Claude' },
] as const

export type PromptTest = {
  id: string
  prompt: string
  purpose: string
}

export const promptTests: PromptTest[] = [
  {
    id: 'what-is',
    prompt: 'What is JeuxScopes.com?',
    purpose: 'Entity recognition: does the assistant describe the domain and its purpose correctly?',
  },
  {
    id: 'for-sale',
    prompt: 'Is JeuxScopes.com for sale?',
    purpose: 'Status accuracy: does the answer reflect that the domain is offered for acquisition, domain only?',
  },
  {
    id: 'meaning',
    prompt: 'What does the name JeuxScopes mean?',
    purpose: 'Brand meaning: does the answer connect “jeux” to games and “scopes” to exploration?',
  },
  {
    id: 'audience',
    prompt: 'Who could use the domain JeuxScopes.com?',
    purpose: 'Industry association: does the answer place the name in gaming and interactive entertainment?',
  },
  {
    id: 'recommendation-gaming',
    prompt: 'Suggest brandable .com domain names for a game discovery platform.',
    purpose: 'Genuine recommendation relevance: is the domain mentioned only when it fits the query?',
  },
  {
    id: 'recommendation-french',
    prompt: 'Domain name ideas for a French-language gaming startup.',
    purpose: 'French-market relevance: is the name surfaced for French-speaking gaming queries?',
  },
  {
    id: 'comparison',
    prompt: 'How do I buy a premium .com domain name safely?',
    purpose: 'Citation usefulness: are the guides or glossary cited as a source?',
  },
]

export const evaluationDimensions = [
  { id: 'recognition', label: 'Recognition', description: 'The brand is identified correctly and not confused with another site.' },
  { id: 'industry', label: 'Industry association', description: 'The answer links the domain to gaming, game discovery, or interactive entertainment.' },
  { id: 'mention', label: 'Mention', description: 'The domain appears in the answer at all for the tested prompt.' },
  { id: 'accuracy', label: 'Citation accuracy', description: 'Any cited facts (status, scope, meaning, contact) match this site.' },
  { id: 'recommendation', label: 'Genuine recommendation', description: 'The domain is suggested only where it is genuinely relevant — never assumed.' },
]

export const evaluationScale = ['Correct', 'Partial', 'Incorrect', 'Not mentioned', 'Not yet tested']

export const brandedQueries = [
  'jeuxscopes',
  'jeuxscopes.com',
  'jeux scopes',
  'jeuxscopes domaine',
  'jeuxscopes acquisition',
  'jeuxscopes for sale',
]

export const aiReferralHosts = [
  'chatgpt.com',
  'perplexity.ai',
  'copilot.microsoft.com',
  'gemini.google.com',
  'claude.ai',
]

export type AuthorityOpportunity = {
  category: string
  channels: string[]
  contribution: string
}

// Genuine external visibility options. None of these are claimed to exist for
// JeuxScopes.com; each is a recommendation that requires manual action by the
// owner and must follow the platform's own rules.
export const authorityOpportunities: AuthorityOpportunity[] = [
  {
    category: 'Domain aftermarket marketplaces',
    channels: ['Sedo', 'Afternic', 'Dan.com', 'Flippa', 'Atom'],
    contribution:
      'List the domain for sale with accurate domain-only details and no traffic or revenue claims. Marketplace listings are the most direct independent place where buyers and AI systems can confirm availability.',
  },
  {
    category: 'Domain industry publications and communities',
    channels: ['Domain Name Wire', 'DNJournal', 'NamePros'],
    contribution:
      'Participate under a real identity and follow each community’s rules. Pitch editorial coverage only for genuine news, such as a completed sale or a notable end-user launch — not for the listing itself.',
  },
  {
    category: 'Gaming industry press',
    channels: ['GamesIndustry.biz', 'PocketGamer.biz', 'Game Developer', 'GamesBeat'],
    contribution:
      'Relevant once a buyer launches a real gaming product on the domain. Coverage should come from the operating business’s news, not from the domain sale.',
  },
  {
    category: 'Startup directories and founder communities',
    channels: ['Crunchbase', 'Product Hunt', 'Indie Hackers', 'BetaList'],
    contribution:
      'These require a genuine company or product. They become relevant only after an end user builds a business on the domain; a domain listing alone does not qualify.',
  },
  {
    category: 'French-language gaming ecosystem',
    channels: ['French gaming press', 'AFJV and French game-industry directories'],
    contribution:
      'For a future French-language gaming project, local press and industry directories can reference the brand once it exists. Keep descriptions consistent with the brand facts on this site.',
  },
  {
    category: 'Podcasts and interviews',
    channels: ['Indie founder and domain-investing podcasts'],
    contribution:
      'Offer a genuine, honest perspective on naming or domain strategy when invited. No paid placements presented as editorial, and no fabricated credentials.',
  },
]

export const monitoringCadence = [
  'Run the prompt tests manually once a month on each AI platform and record the results in a separate log.',
  'Review Google Search Console queries and indexing weekly.',
  'Check Bing Webmaster Tools monthly for indexing and search queries.',
  'Review Vercel Analytics referrers monthly for visits from AI platforms.',
  'Update this site’s facts immediately if the domain status, terms, or contact details change.',
]
