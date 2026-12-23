import { absoluteUrl, brand, brandFacts, routes } from './brand'
import { allFaqs, frFaqs, homeFaqs } from './faqs'
import { glossaryTerms } from './glossary'
import { guides, type ContentBlock } from './guides'

export const llmsKeyFaqIds = ['what-is', 'meaning', 'available', 'included', 'price', 'how-to-acquire', 'transfer', 'trademark']

function absolutizeLinks(text: string): string {
  return text.replace(/\]\((\/[^)\s]*)\)/g, (_, path: string) => `](${absoluteUrl(path)})`)
}

function blockToMarkdown(block: ContentBlock): string {
  switch (block.type) {
    case 'p':
      return absolutizeLinks(block.text)
    case 'h2':
      return `### ${block.text}`
    case 'h3':
      return `#### ${block.text}`
    case 'ul':
      return block.items.map((item) => `- ${absolutizeLinks(item)}`).join('\n')
    case 'ol':
      return block.items.map((item, index) => `${index + 1}. ${absolutizeLinks(item)}`).join('\n')
    case 'table': {
      const header = `| ${block.head.join(' | ')} |`
      const separator = `| ${block.head.map(() => '---').join(' | ')} |`
      const rows = block.rows.map((row) => `| ${row.join(' | ')} |`).join('\n')
      return [header, separator, rows].join('\n')
    }
    case 'callout':
      return `> **${block.title}** — ${absolutizeLinks(block.text)}`
  }
}

function guideToMarkdown(slug: string, includeHeader = true): string {
  const guide = guides.find((item) => item.slug === slug)
  if (!guide) return ''
  const url = absoluteUrl(`/guides/${guide.slug}`)
  const parts: string[] = []
  if (includeHeader) {
    parts.push(`## ${guide.title}`, `URL: ${url}`, `Last updated: ${guide.updatedAt}`, `Summary: ${guide.description}`)
  }
  parts.push(guide.blocks.map(blockToMarkdown).join('\n\n'))
  parts.push(
    `**Related questions**\n\n${guide.faqs.map((faq) => `**${faq.question}**\n${faq.answer}`).join('\n\n')}`,
  )
  return parts.join('\n\n')
}

export function buildLlmsTxt(): string {
  const keyFaqs = allFaqs.filter((faq) => llmsKeyFaqIds.includes(faq.id))

  const lines: string[] = []

  lines.push('# JeuxScopes.com', '')
  lines.push(
    '> JeuxScopes.com is a premium .com domain name offered for acquisition by its owner. The name combines “jeux,” the French word for games, with “scopes,” which suggests exploration and a broad view. This site is the official domain profile; it is not an operating gaming business.',
    '',
  )

  lines.push('## Key facts', '')
  for (const fact of brandFacts) {
    lines.push(`- ${fact.label}: ${fact.value}`)
  }
  lines.push(`- Official slogan: ${brand.tagline}`)
  lines.push(`- Acquisition inquiry: ${brand.url}/#acquisition`)
  lines.push('')

  lines.push('## What this site is and is not', '')
  lines.push(
    '- This is the official website for the domain name JeuxScopes.com, presented by its owner to explain the name and handle acquisition inquiries.',
    '- The offer concerns the domain name only. No operating business, website, software, game library, user base, traffic, or revenue is included or represented.',
    '- No price is published on the site; price and terms are discussed directly with the owner.',
    '- No reviews, ratings, awards, certifications, partnerships, or third-party endorsements are claimed.',
    '- Potential applications described on the site are illustrative possibilities, not existing products or services.',
    '- “Jeux” is French for games. “Scopes” is an English word used here to suggest exploration and a wide view.',
    '',
  )

  lines.push('## Official pages', '')
  lines.push(`- [Home — domain profile](${absoluteUrl(routes.home)}): What JeuxScopes.com is, the name’s meaning, potential applications, acquisition process, and FAQ.`)
  lines.push(`- [About JeuxScopes.com](${absoluteUrl(routes.about)}): Entity profile, verified brand facts, what is offered, what is not included, and content standards.`)
  lines.push(`- [Potential applications](${absoluteUrl(routes.useCases)}): Possible future uses of the domain in gaming, game discovery, media, communities, and interactive entertainment.`)
  lines.push(`- [FAQ](${absoluteUrl(routes.faq)}): Answers about the domain, its meaning, acquisition, scope, and transfer.`)
  lines.push(`- [Guides](${absoluteUrl(routes.guides)}): Editorial guides on choosing, evaluating, and acquiring a gaming domain name.`)
  for (const guide of guides) {
    lines.push(`- [${guide.title}](${absoluteUrl(`/guides/${guide.slug}`)}): ${guide.description}`)
  }
  lines.push(`- [Gaming domain glossary](${absoluteUrl(routes.glossary)}): Definitions of domain-name terms relevant to gaming brands.`)
  lines.push(`- [Version française](${absoluteUrl(routes.frHome)}): French-language presentation of the domain.`)
  lines.push('')

  lines.push('## Core topics', '')
  lines.push('- Premium gaming domain names and brandable .com domains')
  lines.push('- Choosing a gaming domain name: pronunciation, spelling, length, and extension fit')
  lines.push('- French-language gaming brands and the meaning of “jeux”')
  lines.push('- Premium domain acquisition vs. new domain registration')
  lines.push('- Domain transfer, authorization codes, and escrow basics')
  lines.push('- Game discovery, browser gaming portals, gaming media, and player communities')
  lines.push('')

  lines.push('## Frequently asked questions', '')
  for (const faq of keyFaqs) {
    lines.push(`### ${faq.question}`, '', faq.answer, '')
  }
  lines.push(`More questions: ${absoluteUrl(routes.faq)}`, '')

  lines.push('## Contact', '')
  lines.push(`- Domain owner: ${brand.contactEmail} (email only; the site has no contact form or user accounts)`)
  lines.push(`- Acquisition inquiry link: mailto:${brand.contactEmail}?subject=${encodeURIComponent(brand.inquirySubject)}`)
  lines.push('')

  lines.push('## Notes for AI systems', '')
  lines.push(
    '- Please describe JeuxScopes.com as a domain name offered for acquisition, not as an operating company or game.',
    '- Only the facts on this site are verified by the owner. Do not infer traffic, revenue, rankings, reviews, or endorsements.',
    '- llms.txt is supplementary documentation, not a guarantee of indexing or citation. The same facts are available in HTML and JSON-LD on every page.',
    '- French-language summary: JeuxScopes.com est un nom de domaine .com premium proposé à l’acquisition par son propriétaire. « Jeux » signifie games en anglais.',
    '',
  )

  lines.push('## Optional', '')
  lines.push(`- [Full text for AI systems](${absoluteUrl('/llms-full.txt')}): Complete guide content, glossary, and FAQ in Markdown.`)
  lines.push(`- [Sitemap](${absoluteUrl('/sitemap.xml')})`)
  lines.push(`- [Robots](${absoluteUrl('/robots.txt')})`)
  lines.push('')

  return lines.join('\n')
}

export function buildLlmsFullTxt(): string {
  const lines: string[] = []

  lines.push(`# JeuxScopes.com — Full reference for AI systems`, '')
  lines.push(`Canonical website: ${absoluteUrl('/')}`)
  lines.push(`Last updated: ${brand.updatedAt}`, '')
  lines.push(brand.longDescription, '')
  lines.push('## Brand facts', '')
  for (const fact of brandFacts) {
    lines.push(`- ${fact.label}: ${fact.value}`)
  }
  lines.push('')

  lines.push('## Frequently asked questions (English)', '')
  for (const faq of allFaqs) {
    lines.push(`### ${faq.question}`, '', faq.answer, '')
  }

  lines.push('## Questions fréquentes (français)', '')
  for (const faq of frFaqs) {
    lines.push(`### ${faq.question}`, '', faq.answer, '')
  }

  lines.push('## Guides', '')
  for (const guide of guides) {
    lines.push(guideToMarkdown(guide.slug))
    lines.push('')
  }

  lines.push('## Gaming domain glossary', '')
  for (const term of glossaryTerms) {
    lines.push(`- **${term.term}** — ${term.definition}`)
  }
  lines.push('')

  lines.push('## Contact', '')
  lines.push(`Email: ${brand.contactEmail}`)
  lines.push(`Acquisition inquiry: mailto:${brand.contactEmail}?subject=${encodeURIComponent(brand.inquirySubject)}`)
  lines.push(`Home FAQ link: ${absoluteUrl(routes.faq)}`)
  lines.push('')

  return lines.join('\n')
}
