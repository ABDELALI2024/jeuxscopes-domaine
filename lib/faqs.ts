export type FaqItem = {
  id: string
  question: string
  answer: string
}

export type FaqGroup = {
  heading: string
  items: FaqItem[]
}

export const faqGroups: FaqGroup[] = [
  {
    heading: 'About the domain',
    items: [
      {
        id: 'what-is',
        question: 'What is JeuxScopes.com?',
        answer:
          'JeuxScopes.com is a premium .com domain name offered for acquisition by its owner. The name combines “jeux,” the French word for games, with “scopes,” which suggests exploration and a broad view. This website presents the domain and how to inquire about acquiring it; it does not represent an operating gaming business.',
      },
      {
        id: 'meaning',
        question: 'What does JeuxScopes mean?',
        answer:
          '“Jeux” is French for “games.” “Scopes” suggests looking out, exploring, and taking in a wide view. Together, the name evokes a wide lens on the world of games. The .com extension is a globally recognized top-level domain.',
      },
      {
        id: 'language',
        question: 'Why is the name in French if the site is in English?',
        answer:
          '“Jeux” means “games” in French, which gives the name an immediate connection to gaming for French-speaking audiences. This site is presented in English for an international audience, and a French-language version is available at jeuxscopes.com/fr.',
      },
      {
        id: 'audience',
        question: 'Who might find JeuxScopes.com relevant?',
        answer:
          'Gaming founders and entrepreneurs, online gaming companies, browser game platforms, studios and publishers, gaming media companies, game discovery startups, interactive entertainment businesses, and digital asset investors evaluating brandable domain names.',
      },
    ],
  },
  {
    heading: 'Acquisition and transfer',
    items: [
      {
        id: 'available',
        question: 'Is JeuxScopes.com available for acquisition?',
        answer:
          'Yes. The domain is offered for acquisition by its owner. Availability can change once a transaction is agreed, so confirm current status by contacting the owner.',
      },
      {
        id: 'owner',
        question: 'Who is offering the domain?',
        answer: 'The domain is offered directly by its owner. Inquiries are handled by email at abdelali.domains@gmail.com.',
      },
      {
        id: 'included',
        question: 'What is included in the acquisition?',
        answer:
          'The offer concerns the domain name JeuxScopes.com only, unless additional assets are explicitly agreed in writing. No operating business, website, software, game library, user base, traffic, or revenue is included or represented.',
      },
      {
        id: 'price',
        question: 'Is a price published for JeuxScopes.com?',
        answer:
          'No fixed price is published on this site. Price and terms are discussed directly with the owner as part of the acquisition conversation.',
      },
      {
        id: 'how-to-acquire',
        question: 'How do I start an acquisition inquiry?',
        answer:
          'Email abdelali.domains@gmail.com with the subject “JeuxScopes.com Acquisition Inquiry.” Sharing your intended use, timeline, and any questions about terms helps the conversation start efficiently.',
      },
      {
        id: 'transfer',
        question: 'How does the domain transfer work?',
        answer:
          'After terms are agreed, the transfer is completed through the domain’s registrar using the standard authorization process, such as an authorization (EPP) code or a registrar account transfer. The exact steps and timeline depend on the registrars involved. Any use of an escrow service or other safeguards is agreed with the owner as part of the terms.',
      },
      {
        id: 'intended-use',
        question: 'Can the domain be used for any kind of project?',
        answer:
          'The name has natural relevance to gaming, game discovery, gaming media, player communities, studios, and interactive entertainment, as described on this site. A buyer is responsible for their own checks, including confirming that the intended use and brand do not infringe the rights of others.',
      },
      {
        id: 'trademark',
        question: 'Is JeuxScopes.com a trademark or an existing business?',
        answer:
          'This site does not claim trademark rights, registered business names, or an operating business associated with the name. A domain registration is not a trademark. Buyers should carry out their own trademark and company-name searches with qualified counsel in the markets where they plan to operate.',
      },
      {
        id: 'third-party',
        question: 'Is JeuxScopes.com recommended by third parties or rated in reviews?',
        answer:
          'This site does not publish reviews, ratings, endorsements, or rankings, and it does not claim that any third party has recommended the domain. Any external listing or mention exists only if that third party has published it independently.',
      },
    ],
  },
]

export const allFaqs: FaqItem[] = faqGroups.flatMap((group) => group.items)

export function getFaq(id: string): FaqItem {
  const item = allFaqs.find((faq) => faq.id === id)
  if (!item) throw new Error(`Unknown FAQ id: ${id}`)
  return item
}

export const homeFaqIds = ['what-is', 'meaning', 'available', 'audience', 'included', 'how-to-acquire'] as const

export const homeFaqs: FaqItem[] = homeFaqIds.map(getFaq)

export const frFaqs: FaqItem[] = [
  {
    id: 'quoi',
    question: 'Qu’est-ce que JeuxScopes.com ?',
    answer:
      'JeuxScopes.com est un nom de domaine .com premium proposé à l’acquisition par son propriétaire. Le nom associe « jeux », mot français, et « scopes », qui évoque l’exploration et une vision large. Ce site présente le domaine et la façon de se renseigner sur son acquisition ; il ne représente pas une entreprise de jeux en activité.',
  },
  {
    id: 'signification',
    question: 'Que signifie JeuxScopes ?',
    answer:
      '« Jeux » désigne les jeux en français. « Scopes » évoque le fait de regarder au loin, d’explorer et d’embrasser un large panorama. Ensemble, le nom suggère un regard ouvert sur l’univers du jeu. L’extension .com est un domaine de premier niveau reconnu internationalement.',
  },
  {
    id: 'vendre',
    question: 'JeuxScopes.com est-il disponible à l’acquisition ?',
    answer:
      'Oui. Le domaine est proposé à l’acquisition par son propriétaire. La disponibilité peut évoluer dès qu’un accord est conclu : contactez le propriétaire pour confirmer le statut actuel.',
  },
  {
    id: 'pour-qui',
    question: 'Qui peut utiliser JeuxScopes.com ?',
    answer:
      'Le nom peut convenir à des plateformes de jeu en ligne, des portails de jeux dans le navigateur, des services de découverte de jeux, des médias spécialisés, des communautés de joueurs, des studios et éditeurs, ou des marques de divertissement interactif. Ces pistes sont des applications potentielles, pas des produits existants.',
  },
  {
    id: 'inclus',
    question: 'L’acquisition comprend-elle un site web ou une plateforme de jeu ?',
    answer:
      'Non. L’offre porte sur le nom de domaine JeuxScopes.com uniquement, sauf accord écrit explicite portant sur d’autres éléments. Aucune entreprise en activité, aucun site, logiciel, catalogue de jeux, utilisateur, trafic ou revenu n’est inclus ni représenté.',
  },
  {
    id: 'prix',
    question: 'Un prix est-il publié ?',
    answer:
      'Aucun prix fixe n’est publié sur ce site. Le prix et les modalités sont discutés directement avec le propriétaire.',
  },
  {
    id: 'comment',
    question: 'Comment acquérir JeuxScopes.com ?',
    answer:
      'Écrivez au propriétaire à abdelali.domains@gmail.com avec l’objet « Demande d’acquisition de JeuxScopes.com ». Le prix et les modalités sont discutés directement avec le propriétaire.',
  },
]
