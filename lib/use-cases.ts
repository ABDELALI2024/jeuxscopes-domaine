export type UseCase = {
  id: string
  title: string
  description: string
}

export const useCases: UseCase[] = [
  {
    id: 'online-gaming-platforms',
    title: 'Online gaming platforms',
    description:
      'A home for games played in the browser or in an app. “Jeux” states the category in French, while the .com ending keeps the address familiar for an international player base.',
  },
  {
    id: 'browser-gaming-portals',
    title: 'Browser-based gaming portals',
    description:
      'Portals depend on players returning directly. A two-word .com name is easy to type, bookmark, and repeat in a video, stream, or voice chat.',
  },
  {
    id: 'game-discovery',
    title: 'Game discovery and recommendations',
    description:
      '“Scopes” evokes looking outward and taking in a wider view — a natural fit for discovery feeds, curated lists, and recommendation tools that help players find their next game.',
  },
  {
    id: 'gaming-media',
    title: 'Gaming news and media',
    description:
      'Media brands benefit from a name that sounds like a lens on the industry. JeuxScopes.com reads as a place to see the wider picture of games.',
  },
  {
    id: 'player-communities',
    title: 'Player communities',
    description:
      'Communities spread by word of mouth and voice chat. A name that is easy to say once and spell correctly lowers friction when members invite others.',
  },
  {
    id: 'casual-social-gaming',
    title: 'Casual and social gaming',
    description:
      '“Jeux” covers games of every scale, from quick puzzle sessions to social play. The name carries a broad, friendly tone rather than a narrow genre.',
  },
  {
    id: 'studios-publishers',
    title: 'Game studios and publishers',
    description:
      'A studio or publishing label can use the name as an umbrella for French-language and international titles, or as the address for a dedicated publishing brand.',
  },
  {
    id: 'interactive-entertainment',
    title: 'Interactive entertainment',
    description:
      'For projects that go beyond conventional games — interactive stories, experiences, or platforms — the name leaves room to define the category on a future owner’s terms.',
  },
  {
    id: 'french-language-gaming',
    title: 'French-language gaming experiences',
    description:
      'For French-speaking players, “jeux” is an immediate signal. Combined with .com, the name can speak to audiences in France, Belgium, Switzerland, Canada, and French-speaking Africa without being tied to one country.',
  },
]

export type AudienceSegment = {
  title: string
  description: string
}

export const audienceSegments: AudienceSegment[] = [
  {
    title: 'Gaming founders and entrepreneurs',
    description: 'Building a new platform, portal, community, or discovery product from the ground up.',
  },
  {
    title: 'Online gaming companies',
    description: 'Launching a new brand, product line, or French-language offering.',
  },
  {
    title: 'Browser game platforms',
    description: 'Looking for a memorable direct-visit address that players can type from memory.',
  },
  {
    title: 'Studios and publishers',
    description: 'Naming a studio, publishing label, or hub for a portfolio of titles.',
  },
  {
    title: 'Gaming media companies',
    description: 'Starting a news, reviews, or features brand with a distinctive lens.',
  },
  {
    title: 'Game discovery startups',
    description: 'Needing a name that suggests exploration and a wide view of games.',
  },
  {
    title: 'Interactive entertainment businesses',
    description: 'Expanding beyond traditional games into broader interactive experiences.',
  },
  {
    title: 'Digital asset investors',
    description: 'Evaluating a brandable .com domain with a clear category signal.',
  },
]

export const notIncludedUnlessAgreed = [
  'An operating business, company, or trading history',
  'A website, app, software, or game library',
  'Users, mailing lists, traffic, or revenue',
  'Trademarks, brand registrations, or social media accounts',
  'Partnerships, endorsements, or press coverage',
]
