import type { FaqItem } from './faqs'

export type ContentBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; id: string; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; caption?: string; head: string[]; rows: string[][] }
  | { type: 'callout'; title: string; text: string }

export type Guide = {
  slug: string
  title: string
  seoTitle: string
  description: string
  eyebrow: string
  publishedAt: string
  updatedAt: string
  takeaways: string[]
  blocks: ContentBlock[]
  faqs: FaqItem[]
  related: string[]
}

export const guides: Guide[] = [
  {
    slug: 'choosing-a-gaming-domain-name',
    title: 'How to Choose a Gaming Domain Name: A Practical Framework',
    seoTitle: 'How to Choose a Gaming Domain Name',
    description:
      'A practical framework for choosing a gaming domain name — clarity, pronunciation, extension choice, French-market considerations, and pre-acquisition checks.',
    eyebrow: 'Naming guide',
    publishedAt: '2026-12-23',
    updatedAt: '2026-12-23',
    takeaways: [
      'A gaming domain should be easy to say once, spell correctly, and remember after hearing it.',
      'Brandable names leave room to grow; descriptive names explain the category but can be longer and harder to make distinctive.',
      '.com remains the most recognized extension, while .fr, .gg, and newer TLDs can suit specific audiences or budgets.',
      'A French word adds reach with French-speaking players if it survives English pronunciation and typing.',
      'Compare registering a new name with acquiring a premium domain before committing.',
    ],
    blocks: [
      { type: 'h2', id: 'why-the-name-still-matters', text: 'Why the domain still matters in gaming' },
      {
        type: 'p',
        text: 'Players hear about games in voice chat, on streams, in short videos, and in app stores. A domain name is often the one piece of branding that has to survive being spoken aloud, typed from memory, and squeezed into a username field. A clear name lowers the chance that a recommendation turns into a search that lands somewhere else.',
      },
      {
        type: 'p',
        text: 'That does not mean the domain decides whether a gaming project succeeds. It is one brand asset among many. What a good domain does is make every other channel slightly easier to use.',
      },
      { type: 'h2', id: 'start-with-the-product', text: 'Start with the product, not the keyword' },
      {
        type: 'p',
        text: 'Before comparing names, write one sentence describing what the project will actually do: a browser games portal, a game discovery app, an esports community, a studio, or a gaming media site. That sentence determines which words the name should echo and how broad it should be.',
      },
      {
        type: 'p',
        text: 'A name tied to a single genre or mechanic can feel dated if the roadmap grows. A name that speaks to the wider experience — playing, discovering, exploring — usually ages better. Ask whether the name would still fit if the product added a new platform, a new audience, or a new format two years from now.',
      },
      {
        type: 'callout',
        title: 'A useful test',
        text: 'Describe the product in one sentence without saying the domain name. Then say the domain name. If the name reinforces the sentence, it is doing its job.',
      },
      { type: 'h2', id: 'seven-tests', text: 'Seven tests for a gaming domain name' },
      {
        type: 'p',
        text: 'Run every shortlisted name through the same tests, in the same order. The goal is not a perfect score; it is spotting the weakness before it becomes expensive.',
      },
      { type: 'h3', id: 'say-it-once', text: '1. The say-it-once test' },
      {
        type: 'p',
        text: 'Read the name aloud once, without spelling it, and ask a friend to type it. Voice chat, podcasts, and video intros all depend on this. If the name regularly needs “with a k” or “two words,” it will lose traffic.',
      },
      { type: 'h3', id: 'spelling', text: '2. The spelling test' },
      {
        type: 'p',
        text: 'Unusual spellings can feel distinctive on paper and fragile in practice. Dropped vowels and deliberate misspellings are hard to dictate. Prefer words whose spelling follows from their sound.',
      },
      { type: 'h3', id: 'length', text: '3. The length and shape test' },
      {
        type: 'p',
        text: 'There is no official maximum, but shorter names are easier to fit into usernames, app icons, and social bios. Two short words joined together often balance meaning with brevity better than a long descriptive phrase.',
      },
      { type: 'h3', id: 'room-to-grow', text: '4. The room-to-grow test' },
      {
        type: 'p',
        text: 'Would the name still fit if the project expanded beyond its first product? A name that describes one narrow feature can box a brand in; a broader, evocative name leaves space.',
      },
      { type: 'h3', id: 'language', text: '5. The language test' },
      {
        type: 'p',
        text: 'Check what the name means or resembles in the languages your audience speaks. A word that sounds playful in one language can sound awkward or unrelated in another. French words are common in gaming names, and pairing one with an internationally readable word can travel well.',
      },
      { type: 'h3', id: 'extension', text: '6. The extension test' },
      {
        type: 'p',
        text: 'Could someone who hears the name guess the ending? For a general audience, .com is the easiest default. For a country-specific or niche community, another extension may be equally natural.',
      },
      { type: 'h3', id: 'protection', text: '7. The protection test' },
      {
        type: 'p',
        text: 'Before falling in love with a name, check whether it conflicts with existing brands, trademarks, or confusingly similar domains. This is not legal advice; a qualified trademark professional should handle clearance in the markets where you plan to operate.',
      },
      { type: 'h2', id: 'brandable-vs-descriptive', text: 'Brandable, descriptive, or hybrid?' },
      {
        type: 'table',
        caption: 'Three naming approaches compared',
        head: ['Approach', 'How it reads', 'Strengths', 'Trade-offs'],
        rows: [
          [
            'Descriptive',
            'Says what the site is, often with a keyword phrase',
            'Immediate clarity; easy to associate with the category',
            'Longer; common phrases are often taken; harder to make distinctive',
          ],
          [
            'Brandable',
            'Coined or evocative rather than literal',
            'Distinctive; short; room to grow; easier to own as a brand',
            'Requires marketing to teach what it means',
          ],
          [
            'Hybrid',
            'One meaningful word plus one evocative word',
            'Balances a clue with character; reads as a name rather than a label',
            'Needs a say-it-once check so the combination does not feel arbitrary',
          ],
        ],
      },
      {
        type: 'p',
        text: 'Many gaming brands land on the hybrid approach: enough meaning to hint at the experience, enough distance from generic keywords to feel like a name.',
      },
      { type: 'h2', id: 'choosing-extension', text: 'Choosing the extension: .com, ccTLD, or new gTLD' },
      {
        type: 'p',
        text: 'Extension choice is a trade-off between familiarity, market signal, and availability.',
      },
      {
        type: 'ul',
        items: [
          '.com — the most recognized extension worldwide. It sounds neutral and global, and it is the easiest ending for people to remember after hearing a name.',
          'Country-code TLDs such as .fr or .ca — a clear signal of a specific market. They can build local recognition, but eligibility rules apply and the name may feel anchored to one country.',
          '.gg and similar gaming-favored endings — .gg is the country-code domain of Guernsey that has become popular with gaming and esports communities. It signals gaming culture to those who know it, but it is less universal than .com.',
          'New gTLDs such as .games or .studio — descriptive and often available, but less familiar to a broad audience and dependent on the registry’s pricing and policies.',
        ],
      },
      {
        type: 'p',
        text: 'For a brand that expects players across many countries, .com is usually the safest default. For a France-only or community-specific project, a local extension can make sense — see [the French-market naming guide](/guides/french-gaming-market-naming) for the trade-offs.',
      },
      { type: 'h2', id: 'french-market', text: 'If your audience speaks French' },
      {
        type: 'p',
        text: 'French adds a large potential audience across Europe, North America, and Africa. Using a French word in the name can signal that the experience is made with those players in mind.',
      },
      {
        type: 'p',
        text: 'Keep two practical points in mind. First, accented characters are possible in domain names through internationalized domain names, but most brands use the unaccented ASCII form because it is easier to type and share. Second, test the French word with non-French speakers too: a short word like “jeux” (games) is usually easy to read and pronounce, while longer French phrases may be harder for an international audience.',
      },
      {
        type: 'p',
        text: 'Hybrid names that combine a French word with an internationally readable word can work well, because they carry a French cue without requiring fluency.',
      },
      { type: 'h2', id: 'new-vs-premium', text: 'Register a new name or acquire an existing one?' },
      {
        type: 'p',
        text: 'If the ideal name is unregistered, standard registration is the simplest route. If the name you want is already registered — or if every short, clear option in your category is taken — acquiring an existing domain becomes a practical alternative. A premium name comes with a negotiated price and a transfer process rather than a standard registration fee.',
      },
      {
        type: 'p',
        text: 'The [premium domain vs. new registration comparison](/guides/premium-domain-vs-new-registration) walks through the costs, timelines, and due diligence for each route.',
      },
      { type: 'h2', id: 'checklist', text: 'A pre-acquisition checklist' },
      { type: 'p', text: 'Before agreeing to acquire any gaming domain, confirm the following:' },
      {
        type: 'ol',
        items: [
          'Ownership: confirm that the seller controls the domain and can authorize a transfer.',
          'Scope: ask exactly what is included — usually the domain name only, not a website, user base, or social accounts.',
          'Terms: get the price, payment method, and transfer steps in writing.',
          'Transfer route: agree on the registrar transfer process and who covers any fees; consider an escrow service for larger amounts.',
          'History: check whether the domain has a previous website, and whether that history matters to you.',
          'Clearance: run your own trademark and company-name searches in your target markets.',
          'Renewals: confirm the renewal fee for the extension you choose and budget for it annually.',
        ],
      },
      { type: 'h2', id: 'where-jeuxscopes-fits', text: 'Where JeuxScopes.com fits this framework' },
      {
        type: 'p',
        text: 'JeuxScopes.com is a hybrid name: “jeux” is the French word for games, and “scopes” is an English word that suggests exploration and a wide view. Read together, it points to looking broadly across the world of games without naming a single genre.',
      },
      {
        type: 'p',
        text: 'Against the tests above: it is two readable words joined without hyphens, it ends in .com, and its meaning does not lock a future owner into one platform. A French word gives it an immediate gaming cue for French-speaking audiences while remaining short enough to travel internationally. As with any name, “Scopes” is an existing word rather than a coined sound, so it is worth checking how it reads aloud for your specific market.',
      },
      {
        type: 'p',
        text: 'This is a description of the name’s fit, not an objective ranking. JeuxScopes.com is offered for acquisition by its owner as a domain name only; you can read more [about JeuxScopes.com](/about), explore [potential applications](/use-cases), or [contact the owner](mailto:abdelali.domains@gmail.com) to discuss terms.',
      },
    ],
    faqs: [
      {
        id: 'how-long',
        question: 'How long should a gaming domain name be?',
        answer:
          'There is no fixed limit. Shorter names are easier to spell, say, and fit into usernames and app icons. A two-word compound can balance meaning and distinctiveness; prioritize being understood at first hearing over hitting an arbitrary character count.',
      },
      {
        id: 'dot-com-necessary',
        question: 'Is .com necessary for a gaming brand?',
        answer:
          '.com is the most globally recognized extension and the easiest for a mixed audience to remember. Other extensions can work well — .fr for a France-focused brand, .gg for a gaming-native community, or a new gTLD such as .games — but they carry a different signal and may need more explanation.',
      },
      {
        id: 'keyword-domain',
        question: 'Should a gaming domain include words like “games” or “play”?',
        answer:
          'Including a descriptive word can make the category obvious, which helps with first impressions. It also tends to make names longer and closer to phrases that are already widespread. Many brands use a hybrid: one word that hints at the category and one that adds character.',
      },
    ],
    related: ['premium-domain-vs-new-registration', 'french-gaming-market-naming'],
  },
  {
    slug: 'premium-domain-vs-new-registration',
    title: 'Buying a Premium Domain vs. Registering a New Domain Name',
    seoTitle: 'Premium Domain vs. New Registration',
    description:
      'A decision guide comparing a premium domain acquisition with registering a new domain — costs, brandability, timelines, and due diligence.',
    eyebrow: 'Decision guide',
    publishedAt: '2026-12-23',
    updatedAt: '2026-12-23',
    takeaways: [
      'A new registration is fast and inexpensive; a premium domain is a negotiated purchase of a name that already exists.',
      'Premium names matter most when the exact name is central to the brand and short alternatives are unavailable.',
      'Compare total cost: acquisition price plus renewals, against the cost of marketing a weaker name or rebranding later.',
      'A domain purchase moves only the name unless a written agreement says otherwise; confirm scope before paying.',
      'Due diligence — ownership, history, trademark clearance, written terms — matters more than the price tag.',
    ],
    blocks: [
      { type: 'h2', id: 'two-routes', text: 'Two routes to a name' },
      {
        type: 'p',
        text: 'Almost every domain decision comes down to one of two paths. You can register a new name that is currently unregistered, or you can acquire an existing domain from its owner. Both end with the same thing — a domain you control — but the cost structure, speed, and trade-offs are different.',
      },
      {
        type: 'p',
        text: 'A premium domain is a name that is already registered and offered for acquisition. It may be valuable because it is short, memorable, descriptive, in a strong extension such as .com, or some combination of these. The [gaming domain glossary](/gaming-domain-glossary) defines these terms in more detail.',
      },
      { type: 'h2', id: 'comparison', text: 'Side-by-side comparison' },
      {
        type: 'table',
        caption: 'Premium domain acquisition vs. new registration',
        head: ['Factor', 'Premium domain acquisition', 'New registration'],
        rows: [
          ['Availability', 'The exact name may be available from its owner, subject to negotiation', 'Only names that are currently unregistered'],
          ['Cost structure', 'A negotiated purchase price, then standard annual renewal', 'A registration fee, then standard annual renewal'],
          ['Time to secure', 'Days to weeks, including negotiation and transfer', 'Minutes to register'],
          ['Brand fit', 'You get the name you actually wanted', 'You adapt the brand to what is free'],
          ['History', 'May have past use, links, or listings — research it', 'Clean slate unless the name was previously registered and dropped'],
          ['Extension', 'Often a strong extension such as .com', 'Wide choice, especially in newer extensions'],
          ['Effort', 'Negotiation, payment arrangements, transfer steps', 'Self-service checkout'],
          ['Search visibility', 'No guaranteed ranking advantage from the name alone', 'No guaranteed ranking advantage from the name alone'],
        ],
      },
      { type: 'h2', id: 'when-premium', text: 'When a premium domain is worth considering' },
      {
        type: 'p',
        text: 'A premium acquisition tends to make sense when the name itself carries a large part of the brand strategy. If your product is a game discovery platform, a studio, or a media brand, the name will appear in app stores, streams, thumbnails, and word-of-mouth recommendations for years. In that situation, settling for a name that needs clarifying every time can be a lasting cost.',
      },
      {
        type: 'p',
        text: 'It can also be the practical route when the short, natural names in your category are already registered. If every one-word or two-word .com you would want is taken, the realistic choice is between a premium name, a longer compound, or a different extension.',
      },
      {
        type: 'callout',
        title: 'No name is worth an unsustainable price',
        text: 'Set a budget before starting the conversation. A domain is one asset; it should not consume the resources the product needs to launch and grow.',
      },
      { type: 'h2', id: 'when-new', text: 'When registering a new name makes sense' },
      {
        type: 'ul',
        items: [
          'You are testing an idea and need a working address quickly.',
          'You are comfortable with a compound or coined name that you can build into a brand.',
          'Your budget is better spent on product and early marketing.',
          'Your project is niche or local enough that a distinctive new name is an advantage rather than a limitation.',
        ],
      },
      {
        type: 'p',
        text: 'A new registration is not a lesser choice. Many strong brands use coined names that were registered for a standard fee. The question is whether the name can do the job you need.',
      },
      { type: 'h2', id: 'real-cost', text: 'The real cost of a “cheap” domain' },
      {
        type: 'p',
        text: 'Registration fees are only the first payment. Renewals repeat every year, and some extensions carry renewal prices far above the initial registration price. A name that is easy to register but hard to spell also has a cost: every mistyped address is a visitor who does not arrive.',
      },
      {
        type: 'p',
        text: 'On the other side of the ledger, a premium name is a one-time negotiated purchase plus standard renewals. Comparing only the two upfront prices can be misleading; compare what each name will require in marketing, spelled-out explanations, and possible rebranding.',
      },
      { type: 'h2', id: 'purchase-process', text: 'What a premium domain purchase involves' },
      {
        type: 'ol',
        items: [
          'Inquiry — contact the owner with your intended use and questions about terms.',
          'Negotiation — discuss price, payment method, and timeline.',
          'Written terms — capture what is included and what is not.',
          'Payment and transfer — commonly arranged through an escrow service, followed by a registrar transfer using an authorization code or a same-registrar account move.',
          'Confirmation — verify the domain appears in your registrar account before releasing any held funds.',
        ],
      },
      {
        type: 'p',
        text: 'Timelines depend on the registrars and the chosen safeguards. Transfers between registrars often take several days, while same-registrar moves can complete faster.',
      },
      { type: 'h2', id: 'due-diligence', text: 'Due diligence checklist' },
      {
        type: 'ul',
        items: [
          'Confirm ownership and authority to sell.',
          'Confirm the exact scope: domain only, or any accompanying assets.',
          'Review the domain’s past use and history.',
          'Check trademarks and company names in your target markets with qualified counsel.',
          'Confirm the renewal price for the extension.',
          'Get the key terms in writing before sending money.',
          'Use a transfer method you understand and can verify.',
        ],
      },
      { type: 'h2', id: 'jeuxscopes', text: 'How JeuxScopes.com fits the comparison' },
      {
        type: 'p',
        text: 'JeuxScopes.com is a premium .com domain name offered directly by its owner. It fits the brand-first case: a two-word hybrid name that signals games to French speakers and suggests wide-ranging exploration to an international audience, in the most recognized extension.',
      },
      {
        type: 'p',
        text: 'The offer concerns the domain name only unless additional assets are explicitly agreed in writing. No price is published on this site; price and terms are discussed with the owner. You can [read the FAQ](/faq) for acquisition questions or [contact the owner](mailto:abdelali.domains@gmail.com) to begin a conversation.',
      },
    ],
    faqs: [
      {
        id: 'worth-it',
        question: 'Is a premium domain worth the cost?',
        answer:
          'It depends on your brand plan, budget, and the alternatives available. Compare the acquisition price and renewals against what a weaker name would cost in marketing and confusion over time. There is no universal answer, and the right decision for one project may not suit another.',
      },
      {
        id: 'exact-match-seo',
        question: 'Do exact-match domains rank better in search?',
        answer:
          'Search engines do not guarantee better rankings because a domain name contains a keyword. Relevance, helpful content, links, and user experience drive visibility. A clear name can still help through recall, direct visits, and recognition of your brand.',
      },
      {
        id: 'transfer-time',
        question: 'How long does a domain transfer take?',
        answer:
          'A transfer between registrars commonly takes several days once the domain is unlocked and the authorization code is submitted. A move between accounts at the same registrar can be quicker. Total time depends on the registrars and any transfer lock.',
      },
      {
        id: 'what-you-receive',
        question: 'What do I receive after buying a domain?',
        answer:
          'Control of the domain in the registrar account you choose. Confirm the transfer has completed and the domain appears in your account before releasing any held payment. Assets such as websites or social accounts are separate and included only if agreed in writing.',
      },
    ],
    related: ['choosing-a-gaming-domain-name', 'french-gaming-market-naming'],
  },
  {
    slug: 'french-gaming-market-naming',
    title: 'Naming a Gaming Brand for the French-Speaking Market',
    seoTitle: 'Naming a Gaming Brand for the French-Speaking Market',
    description:
      'How to name a gaming project for French-speaking audiences — vocabulary, pronunciation, extension choices, and testing advice.',
    eyebrow: 'Market guide',
    publishedAt: '2026-12-23',
    updatedAt: '2026-12-23',
    takeaways: [
      'French is spoken across Europe, North America, and Africa, so a French cue can reach a wide and varied audience.',
      'Short, familiar French words travel best; avoid accented characters in the domain and check pronunciation with non-French speakers.',
      '.com travels across borders; .fr signals France specifically — and eligibility rules apply.',
      'Test every candidate by reading it aloud to native speakers and asking them to type it from dictation.',
      '“Jeux” is the French word for games and a natural anchor for gaming names; JeuxScopes.com pairs it with an internationally readable word.',
    ],
    blocks: [
      { type: 'h2', id: 'why-french', text: 'Why French matters in gaming' },
      {
        type: 'p',
        text: 'French is an official language in dozens of countries and territories, including France, Canada, Belgium, Switzerland, Luxembourg, and many countries in Africa, and it is one of the world’s most widely studied second languages. A gaming brand aimed at French speakers can therefore reach more than one market — with slightly different cultures and expectations in each.',
      },
      {
        type: 'p',
        text: 'A French word in the name is a signal of intent. It tells French-speaking players that the product was designed with them in mind, while a clear international extension keeps the door open elsewhere.',
      },
      { type: 'h2', id: 'vocabulary', text: 'Useful French vocabulary for gaming names' },
      {
        type: 'table',
        caption: 'Common French gaming words and their meanings',
        head: ['French word', 'Meaning', 'Notes for naming'],
        rows: [
          ['jeux', 'games', 'Plural of “jeu”; short, easy to pronounce, and directly names the category'],
          ['jeu', 'game', 'Singular; even shorter, but “jeux” is more familiar as a category word'],
          ['jouer', 'to play', 'A verb; energetic but can be ambiguous outside French'],
          ['joueur / joueuse', 'player', 'Useful for community brands; longer and gender-specific'],
          ['monde', 'world', 'Evocative for platforms or open worlds'],
          ['découverte', 'discovery', 'Descriptive for discovery products, but long and accented'],
          ['communauté', 'community', 'Clear for community platforms; long and accented'],
          ['arène', 'arena', 'Strong for competitive gaming; written “arene” without the accent'],
        ],
      },
      {
        type: 'p',
        text: 'Shorter words tend to travel better. The four-letter “jeux” is unusually practical: it is the standard French word for games, and English speakers can usually pronounce it after hearing it once.',
      },
      { type: 'h2', id: 'international-brand', text: 'French words in an international brand' },
      {
        type: 'p',
        text: 'A domain can only use the unaccented ASCII form in practice: accented characters exist through internationalized domain names, but most people type and share domains without accents. A name that depends on an accent to be read correctly will be mistyped often, so choose words that survive without diacritics.',
      },
      {
        type: 'p',
        text: 'It helps to combine a French word with something internationally readable. A French cue plus an English or neutral word gives French speakers a point of connection and gives everyone else a name they can still say. The combination should feel like a name, not a translation.',
      },
      {
        type: 'callout',
        title: 'The read-aloud check',
        text: 'If you have to explain how to spell the name within five seconds of saying it, keep testing names. Ask native French speakers from different regions to read it, and ask non-French speakers to type it after hearing it once.',
      },
      { type: 'h2', id: 'extension-choice', text: 'Should a French-facing brand use .com or .fr?' },
      { type: 'p', text: 'The answer depends on where your players are.' },
      {
        type: 'ul',
        items: [
          '.com — globally recognized and neutral. It suits a product that expects players across several French-speaking regions or beyond. It is also the extension people guess first when they hear a name.',
          '.fr — signals France specifically. Registration eligibility rules are set by AFNIC, and the extension can support local recognition for a France-focused business.',
          'Regional alternatives — for Canada, .ca is available and .quebec exists for Québec-focused brands; for Belgium and Switzerland, local extensions exist alongside .com. These can work well as secondary domains.',
        ],
      },
      {
        type: 'p',
        text: 'For a French-language product with international ambitions, .com is usually the primary recommendation. If France is a core market, consider protecting the .fr as a redirect once the brand is established — if you are eligible.',
      },
      { type: 'h2', id: 'pitfalls', text: 'Common naming pitfalls in French' },
      {
        type: 'ul',
        items: [
          'Accents and elisions — “jeu” and “jeux” are easy; words with accents or apostrophes become hard to type.',
          'False friends — a French word that looks like an English one may mean something different (for example, “société” means company or society in the institutional sense, not “society” casually).',
          'Grammatical agreement — French nouns carry gender and number; a wrong ending can look careless to native speakers.',
          'Regional meaning — a word used in France may feel unfamiliar or carry different connotations in Québec or West Africa. Check with speakers from your actual target market.',
          'Brand conflicts — a common French word may already be a company or trademark; clearance is still required.',
        ],
      },
      { type: 'h2', id: 'testing', text: 'How to test a French gaming name' },
      {
        type: 'ol',
        items: [
          'Read it aloud to five native French speakers from more than one region and ask them to spell it.',
          'Ask what they think it means before you explain the product.',
          'Have non-French speakers type it from dictation.',
          'Check how it fits in a sentence: “Va sur … pour jouer.”',
          'Search for existing companies and trademarks before investing in the name.',
        ],
      },
      { type: 'h2', id: 'where-jeuxscopes-fits', text: 'Where JeuxScopes.com fits' },
      {
        type: 'p',
        text: '“Jeux” is the French word for games, and “scopes” is an English word suggesting exploration and a wide view. For a French speaker, the first part of the name immediately signals gaming; the second part stays readable and memorable for an international audience.',
      },
      {
        type: 'p',
        text: 'Paired with the .com extension, the name travels across France, Belgium, Switzerland, Canada, and French-speaking Africa without being tied to one country. It is offered for acquisition by its owner as a domain name only — you can [read more about JeuxScopes.com](/about) or [contact the owner](mailto:abdelali.domains@gmail.com) for terms.',
      },
    ],
    faqs: [
      {
        id: 'jeux-singular-plural',
        question: 'Is “jeux” singular or plural?',
        answer:
          '“Jeux” is the plural of “jeu,” so it means “games.” It is the standard word for games in general and appears in phrases about gaming and play. In a compound name, it reads naturally as the gaming element.',
      },
      {
        id: 'fr-or-com',
        question: 'Should a French brand use .fr or .com?',
        answer:
          'Use .fr when France is the primary market and local identity matters; eligibility rules are set by AFNIC. Use .com when the audience spans several French-speaking regions or you want a globally neutral extension. A French-language brand with international ambitions often starts with .com.',
      },
      {
        id: 'accents-in-domains',
        question: 'Can domain names include French accents?',
        answer:
          'Technically, internationalized domain names support accented characters in some extensions. In practice, most brands use the unaccented ASCII form because it is easier to remember, typed more reliably, and works in every application and email setup.',
      },
      {
        id: 'pronunciation-regions',
        question: 'How do I check pronunciation across French-speaking regions?',
        answer:
          'Ask native speakers from the specific regions you plan to serve — for example, France, Québec, Belgium, Switzerland, or West African countries — to say the name aloud and explain what it means to them. Regional usage and connotations can differ.',
      },
    ],
    related: ['choosing-a-gaming-domain-name', 'premium-domain-vs-new-registration'],
  },
]

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug)
}

export function estimateReadingMinutes(guide: Guide): number {
  const words = guide.blocks.reduce((total, block) => {
    switch (block.type) {
      case 'p':
      case 'h2':
      case 'h3':
        return total + block.text.split(/\s+/).length
      case 'ul':
      case 'ol':
        return total + block.items.join(' ').split(/\s+/).length
      case 'table':
        return total + block.rows.flat().join(' ').split(/\s+/).length
      case 'callout':
        return total + `${block.title} ${block.text}`.split(/\s+/).length
    }
  }, 0)
  return Math.max(1, Math.round(words / 220))
}

export function formatLongDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}
