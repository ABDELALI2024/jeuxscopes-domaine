import { brand, inquiryHref, inquiryHrefFr, routes, type BrandLocale } from './brand'
import { frFaqs, homeFaqs, type FaqItem } from './faqs'

export type LandingNavItem = { href: string; label: string; hrefLang?: string }

export type LandingCopy = {
  locale: BrandLocale
  altLang: { href: string; label: string; hrefLang: string }
  nav: {
    potential: LandingNavItem
    guides: LandingNavItem
    about: LandingNavItem
    contactLabel: string
    contactHref: string
    navLabel: string
  }
  eyebrow: string
  heroDomain: string
  heroTagline: string
  heroTitle: string
  heroDescription: string
  primaryCta: string
  secondaryCta: string
  heroNote: string
  escrowNote: string
  heroImageAlt: string
  heroCaption: string
  heroBottomLeft: string
  heroBottomRight: string
  introText: string
  introLink: string
  profile: {
    label: string
    heading: string
    definition: string
    facts: { label: string; value: string }[]
    links: LandingNavItem[]
  }
  meaning: {
    label: string
    heading: [string, string]
    cards: { index: string; title: string; text: string }[]
  }
  potential: {
    label: string
    heading: [string, string]
    intro: string
    link: LandingNavItem
    applications: string[]
    listLabel: string
  }
  reasons: {
    label: string
    heading: [string, string]
    intro: string
    items: { title: string; description: string }[]
  }
  audience: {
    label: string
    heading: [string, string]
    intro: string
    buyers: string[]
  }
  process: {
    label: string
    heading: [string, string]
    intro: string
    steps: { title: string; text: string }[]
    link: LandingNavItem
  }
  resources: {
    label: string
    heading: [string, string]
    intro: string
    cards: (LandingNavItem & { meta: string; text: string })[]
    all: LandingNavItem
  }
  faq: {
    label: string
    heading: [string, string]
    intro: string
    items: FaqItem[]
    contactLabel: string
    contactHref: string
  }
  finalCta: {
    label: string
    heading: [string, string]
    text: string
    cta: string
  }
}

const en: LandingCopy = {
  locale: 'en',
  altLang: { href: routes.frHome, label: 'Français', hrefLang: 'fr' },
  nav: {
    potential: { href: '/#potential', label: 'Potential' },
    guides: { href: routes.guides, label: 'Guides' },
    about: { href: routes.about, label: 'About' },
    contactLabel: 'Contact owner',
    contactHref: inquiryHref,
    navLabel: 'Main navigation',
  },
  eyebrow: 'PREMIUM DOMAIN · AVAILABLE FOR ACQUISITION',
  heroDomain: '.COM',
  heroTagline: 'Explore the World of Games.',
  heroTitle: 'A Powerful Digital Identity for the Gaming World.',
  heroDescription:
    'A memorable .com domain for the next generation of gaming platforms, game discovery experiences, and interactive entertainment brands.',
  primaryCta: 'Acquire This Domain',
  secondaryCta: 'Discuss Acquisition',
  heroNote: 'Domain name only. No operating business or other assets are represented.',
  escrowNote: 'Secure domain transfer available via Escrow.com (buyer protection & safe handover).',
  heroImageAlt: 'A luminous glass portal opening onto a field of distant lights',
  heroCaption: 'DISCOVER WHAT’S NEXT',
  heroBottomLeft: 'AN ADDRESS WITH ROOM TO PLAY',
  heroBottomRight: '01 — 05',
  introText: 'One distinctive name. A whole universe of possible directions.',
  introLink: 'Explore the name',
  profile: {
    label: 'Domain profile',
    heading: 'What is JeuxScopes.com?',
    definition:
      'JeuxScopes.com is a premium .com domain name offered for acquisition by its owner. The name combines the French word for games, “jeux,” with “scopes,” a word that suggests exploration and a wide view. It is intended for potential gaming, game discovery, gaming media, and interactive entertainment projects. Only the domain name is offered; no business, website, or other assets are included unless separately agreed.',
    facts: [
      { label: 'Type', value: 'Premium .com domain name' },
      { label: 'Status', value: 'Available for acquisition' },
      { label: 'Extension', value: '.com (global)' },
      { label: 'Name meaning', value: '“Jeux” = games in French; “Scopes” = exploration and a broad view' },
      { label: 'Language relevance', value: 'French and English' },
      { label: 'Offer scope', value: 'Domain name only — no business, website, or other assets included' },
      { label: 'Official website', value: 'https://jeuxscopes.com/' },
      { label: 'Contact', value: brand.contactEmail },
    ],
    links: [
      { href: '/#faq', label: 'Read the FAQ' },
      { href: routes.about, label: 'About JeuxScopes.com' },
      { href: routes.useCases, label: 'Potential applications' },
    ],
  },
  meaning: {
    label: 'The name',
    heading: ['Rooted in games.', 'Open to possibility.'],
    cards: [
      {
        index: '01 / THE ORIGIN',
        title: 'Jeux',
        text: '“Jeux” means games in French—a natural connection to play and an invitation to French-speaking audiences.',
      },
      {
        index: '02 / THE OUTLOOK',
        title: 'Scopes',
        text: 'Suggests exploration, discovery, and a broad view of everything the gaming universe can hold.',
      },
      {
        index: '03 / THE ADDRESS',
        title: '.com',
        text: 'A familiar, globally recognized extension for an international brand strategy.',
      },
    ],
  },
  potential: {
    label: 'Room to build',
    heading: ['One name.', 'Many ways to play.'],
    intro:
      'JeuxScopes.com could suit a wide range of future gaming and entertainment concepts. These are possible applications—not existing services or assets included with the domain.',
    link: { href: inquiryHref, label: 'Talk through the possibilities' },
    applications: [
      'Online gaming platforms',
      'Browser-based gaming portals',
      'Game discovery and recommendations',
      'Gaming news and media',
      'Player communities',
      'Casual and social gaming',
      'Game studios and publishers',
      'Interactive entertainment',
      'French-language gaming experiences',
    ],
    listLabel: 'Potential applications',
  },
  reasons: {
    label: 'Why JeuxScopes.com',
    heading: ['A brand with', 'space to grow.'],
    intro:
      'A versatile gaming .com domain with a clear point of view—ready for its next chapter to be written by the right team.',
    items: [
      { title: 'Memorable by design', description: 'A distinctive, brandable name built to stay with an audience.' },
      { title: 'Gaming, understood', description: '“Jeux” means games in French, creating an immediate connection to play.' },
      { title: 'Room to explore', description: '“Scopes” evokes discovery and a wider view of the gaming universe.' },
      { title: 'Made to travel', description: 'A .com address supports an international brand strategy.' },
      {
        title: 'Flexible positioning',
        description: 'A natural fit across platforms, media, communities, and entertainment.',
      },
      { title: 'Built for the long view', description: 'A clear identity with room for a brand to grow over time.' },
    ],
  },
  audience: {
    label: 'Who it’s for',
    heading: ['For the people', 'building what’s next.'],
    intro:
      'A considered acquisition for decision-makers shaping the next generation of gaming and interactive entertainment.',
    buyers: [
      'Gaming entrepreneurs and founders',
      'Online gaming companies',
      'Browser game platforms',
      'Studios and publishers',
      'Gaming media companies',
      'Game discovery startups',
      'Interactive entertainment businesses',
      'Digital asset investors',
    ],
  },
  process: {
    label: 'Acquisition process',
    heading: ['Clear, direct,', 'secure.'],
    intro: 'Start a conversation with the owner. Terms and transfer details are discussed directly.',
    steps: [
      { title: 'Make contact', text: 'Send an acquisition inquiry to the domain owner.' },
      { title: 'Discuss terms', text: 'Talk through the acquisition terms directly.' },
      { title: 'Agree details', text: 'Confirm the transaction details together.' },
      { title: 'Transfer securely', text: 'Complete the domain transfer securely.' },
    ],
    link: { href: '/#faq', label: 'Acquisition questions, answered' },
  },
  resources: {
    label: 'Guides & resources',
    heading: ['Go deeper on', 'gaming domain names.'],
    intro:
      'Reference material on naming, acquiring, and evaluating a domain for a gaming brand—written to be useful whether or not you inquire about JeuxScopes.com.',
    cards: [
      {
        href: routes.about,
        meta: 'Domain profile',
        label: 'About JeuxScopes.com',
        text: 'What the name represents, what is offered, and the verified facts behind this site.',
      },
      {
        href: routes.guide('choosing-a-gaming-domain-name'),
        meta: 'Naming guide',
        label: 'How to choose a gaming domain name',
        text: 'Seven practical tests for clarity, pronunciation, extension choice, and language fit.',
      },
      {
        href: routes.guide('premium-domain-vs-new-registration'),
        meta: 'Decision guide',
        label: 'Premium domain vs. new registration',
        text: 'Compare costs, timelines, and due diligence before deciding how to secure a name.',
      },
      {
        href: routes.guide('french-gaming-market-naming'),
        meta: 'Market guide',
        label: 'Naming for the French-speaking market',
        text: 'Vocabulary, extension choices, and testing tips for French-speaking audiences.',
      },
    ],
    all: { href: routes.guides, label: 'All guides & the domain glossary' },
  },
  faq: {
    label: 'Good to know',
    heading: ['Questions,', 'answered.'],
    intro: 'Everything you need to know to start a conversation about JeuxScopes.com.',
    items: homeFaqs,
    contactLabel: brand.contactEmail,
    contactHref: inquiryHref,
  },
  finalCta: {
    label: 'Your next move',
    heading: ['Make it your', 'world.'],
    text: 'JeuxScopes.com is available for acquisition. Get in touch to discuss the domain.',
    cta: 'Acquire This Domain',
  },
}

const fr: LandingCopy = {
  locale: 'fr',
  altLang: { href: routes.home, label: 'English', hrefLang: 'en' },
  nav: {
    potential: { href: '/fr#potential', label: 'Applications' },
    guides: { href: routes.guides, label: 'Guides', hrefLang: 'en' },
    about: { href: routes.about, label: 'À propos', hrefLang: 'en' },
    contactLabel: 'Contacter le propriétaire',
    contactHref: inquiryHrefFr,
    navLabel: 'Navigation principale',
  },
  eyebrow: 'DOMAINE PREMIUM · DISPONIBLE À L’ACQUISITION',
  heroDomain: '.COM',
  heroTagline: 'Explorez le monde du jeu.',
  heroTitle: 'Une identité numérique forte pour l’univers du jeu.',
  heroDescription:
    'Un nom de domaine .com mémorable pour la nouvelle génération de plateformes de jeu, d’expériences de découverte de jeux et de marques de divertissement interactif.',
  primaryCta: 'Acquérir ce domaine',
  secondaryCta: 'Discuter de l’acquisition',
  heroNote: 'Nom de domaine uniquement. Aucune entreprise en activité ni aucun autre actif n’est représenté.',
  escrowNote: 'Transfert de domaine sécurisé disponible via Escrow.com (protection de l’acheteur et remise sécurisée).',
  heroImageAlt: 'Un portail de verre lumineux ouvert sur un champ de lumières lointaines',
  heroCaption: 'DÉCOUVRIR LA SUITE',
  heroBottomLeft: 'UNE ADRESSE QUI LAISSE PLACE AU JEU',
  heroBottomRight: '01 — 05',
  introText: 'Un nom distinctif. Tout un univers de directions possibles.',
  introLink: 'Explorer le nom',
  profile: {
    label: 'Profil du domaine',
    heading: 'Qu’est-ce que JeuxScopes.com ?',
    definition:
      'JeuxScopes.com est un nom de domaine .com premium proposé à l’acquisition par son propriétaire. Le nom associe le mot français « jeux » à « scopes », qui évoque l’exploration et une vision large. Il est destiné à de futurs projets de jeu, de découverte de jeux, de médias spécialisés ou de divertissement interactif. Seul le nom de domaine est proposé : aucune entreprise, aucun site web ni aucun autre actif n’est inclus, sauf accord distinct.',
    facts: [
      { label: 'Type', value: 'Nom de domaine .com premium' },
      { label: 'Statut', value: 'Disponible à l’acquisition' },
      { label: 'Extension', value: '.com (mondiale)' },
      { label: 'Sens du nom', value: '« Jeux » : les jeux ; « Scopes » : l’exploration et une vision large' },
      { label: 'Langues', value: 'Français et anglais' },
      { label: 'Portée de l’offre', value: 'Nom de domaine uniquement — ni entreprise, ni site web, ni autre actif inclus' },
      { label: 'Site officiel', value: 'https://jeuxscopes.com/' },
      { label: 'Contact', value: brand.contactEmail },
    ],
    links: [
      { href: '/fr#faq', label: 'Questions fréquentes' },
      { href: routes.about, label: 'À propos du domaine', hrefLang: 'en' },
      { href: routes.useCases, label: 'Applications potentielles', hrefLang: 'en' },
    ],
  },
  meaning: {
    label: 'Le nom',
    heading: ['Ancré dans le jeu.', 'Ouvert aux possibles.'],
    cards: [
      {
        index: '01 / L’ORIGINE',
        title: 'Jeux',
        text: '« Jeux » signifie games en anglais : un lien naturel avec le jeu et une invitation pour les publics francophones.',
      },
      {
        index: '02 / LE REGARD',
        title: 'Scopes',
        text: 'Évoque l’exploration, la découverte et une vision large de tout ce que l’univers du jeu peut contenir.',
      },
      {
        index: '03 / L’ADRESSE',
        title: '.com',
        text: 'Une extension familière et mondialement reconnue pour une stratégie de marque internationale.',
      },
    ],
  },
  potential: {
    label: 'Espace à bâtir',
    heading: ['Un nom.', 'Mille façons de jouer.'],
    intro:
      'JeuxScopes.com pourrait convenir à un large éventail de concepts futurs dans le jeu et le divertissement. Ces pistes sont des applications possibles — pas des services ni des actifs existants inclus avec le domaine.',
    link: { href: inquiryHrefFr, label: 'Discuter des possibilités' },
    applications: [
      'Plateformes de jeu en ligne',
      'Portails de jeux dans le navigateur',
      'Découverte et recommandation de jeux',
      'Actualités et médias du jeu vidéo',
      'Communautés de joueurs',
      'Jeux occasionnels et sociaux',
      'Studios et éditeurs de jeux',
      'Divertissement interactif',
      'Expériences de jeu en français',
    ],
    listLabel: 'Applications potentielles',
  },
  reasons: {
    label: 'Pourquoi JeuxScopes.com',
    heading: ['Une marque', 'avec de l’espace pour grandir.'],
    intro:
      'Un domaine .com polyvalent pour le jeu, avec un point de vue clair — prêt pour son prochain chapitre, écrit par la bonne équipe.',
    items: [
      { title: 'Mémorable par nature', description: 'Un nom distinctif et fédérateur, conçu pour rester dans les esprits.' },
      { title: 'Le jeu, immédiatement', description: '« Jeux » est le mot français pour désigner les jeux : un lien direct avec le plaisir de jouer.' },
      { title: 'De l’espace pour explorer', description: '« Scopes » évoque la découverte et un regard élargi sur l’univers du jeu.' },
      { title: 'Fait pour voyager', description: 'Une adresse .com qui accompagne une stratégie de marque internationale.' },
      {
        title: 'Un positionnement flexible',
        description: 'Un choix naturel pour les plateformes, les médias, les communautés et le divertissement.',
      },
      { title: 'Pensé pour durer', description: 'Une identité claire, avec de la place pour qu’une marque se développe dans le temps.' },
    ],
  },
  audience: {
    label: 'Pour qui',
    heading: ['Pour celles et ceux', 'qui bâtissent la suite.'],
    intro:
      'Une acquisition réfléchie pour les décideurs qui façonnent la nouvelle génération du jeu et du divertissement interactif.',
    buyers: [
      'Fondateurs et entrepreneurs du jeu',
      'Entreprises de jeu en ligne',
      'Plateformes de jeux dans le navigateur',
      'Studios et éditeurs',
      'Médias spécialisés dans le jeu',
      'Jeunes pousses de la découverte de jeux',
      'Entreprises de divertissement interactif',
      'Investisseurs en actifs numériques',
    ],
  },
  process: {
    label: 'Processus d’acquisition',
    heading: ['Clair, direct,', 'sécurisé.'],
    intro:
      'Engagez la conversation avec le propriétaire. Les conditions et les modalités de transfert sont discutées directement.',
    steps: [
      { title: 'Prendre contact', text: 'Envoyez une demande d’acquisition au propriétaire du domaine.' },
      { title: 'Discuter des conditions', text: 'Échangez directement sur les modalités de l’acquisition.' },
      { title: 'Convenir des détails', text: 'Confirmez ensemble les détails de la transaction.' },
      { title: 'Transférer en toute sécurité', text: 'Finalisez le transfert du domaine de manière sécurisée.' },
    ],
    link: { href: '/fr#faq', label: 'Questions sur l’acquisition' },
  },
  resources: {
    label: 'Guides et ressources',
    heading: ['Pour aller', 'plus loin.'],
    intro:
      'Des ressources de référence sur les noms de domaine du jeu et leur acquisition. Les guides détaillés sont disponibles en anglais.',
    cards: [
      {
        href: routes.about,
        meta: 'Ressource en anglais',
        hrefLang: 'en',
        label: 'À propos de JeuxScopes.com',
        text: 'Ce que le nom représente, ce qui est proposé et les faits vérifiables présentés sur ce site.',
      },
      {
        href: routes.guide('choosing-a-gaming-domain-name'),
        meta: 'Ressource en anglais',
        hrefLang: 'en',
        label: 'Choisir un nom de domaine pour le jeu',
        text: 'Sept tests pratiques : prononciation, orthographe, extension, langues et vérifications avant acquisition.',
      },
      {
        href: routes.guide('premium-domain-vs-new-registration'),
        meta: 'Ressource en anglais',
        hrefLang: 'en',
        label: 'Domaine premium ou nouvel enregistrement',
        text: 'Comparez les coûts, les délais et les vérifications avant de choisir.',
      },
      {
        href: routes.guide('french-gaming-market-naming'),
        meta: 'Ressource en anglais',
        hrefLang: 'en',
        label: 'Nommer une marque de jeu en français',
        text: 'Vocabulaire, choix d’extension et conseils de test pour les publics francophones.',
      },
    ],
    all: { href: routes.guides, label: 'Tous les guides et le glossaire', hrefLang: 'en' },
  },
  faq: {
    label: 'Bon à savoir',
    heading: ['Vos questions,', 'nos réponses.'],
    intro: 'L’essentiel pour engager la conversation au sujet de JeuxScopes.com.',
    items: frFaqs,
    contactLabel: brand.contactEmail,
    contactHref: inquiryHrefFr,
  },
  finalCta: {
    label: 'Votre prochain coup',
    heading: ['Faites-en', 'votre univers.'],
    text: 'JeuxScopes.com est disponible à l’acquisition. Contactez le propriétaire pour discuter du domaine.',
    cta: 'Acquérir ce domaine',
  },
}

export function getLandingCopy(locale: BrandLocale): LandingCopy {
  return locale === 'fr' ? fr : en
}
