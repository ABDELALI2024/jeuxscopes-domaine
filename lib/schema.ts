import { absoluteUrl, brand, entityIds } from './brand'
import type { FaqItem } from './faqs'
import { allFaqs, frFaqs, homeFaqs } from './faqs'
import type { Guide } from './guides'
import { guides } from './guides'
import type { GlossaryTerm } from './glossary'
import { glossaryTerms } from './glossary'

type Node = Record<string, unknown>

export type PageSeo = {
  title: string
  description: string
  path: string
}

const siteUrl = `${brand.url}/`

const siteImageNode: Node = {
  '@type': 'ImageObject',
  url: absoluteUrl('/jeuxscopes-hero.png'),
  width: 1536,
  height: 1024,
  caption: 'A luminous glass portal opening onto a field of distant lights',
}

function publisherNode(): Node {
  return {
    '@type': 'Organization',
    '@id': entityIds.publisher,
    name: brand.name,
    url: siteUrl,
    email: brand.contactEmail,
    description: brand.publisherDescription,
  }
}

function websiteNode(): Node {
  return {
    '@type': 'WebSite',
    '@id': entityIds.website,
    name: brand.name,
    alternateName: brand.shortName,
    url: siteUrl,
    description: brand.shortDescription,
    inLanguage: ['en', 'fr'],
    publisher: { '@id': entityIds.publisher },
    about: { '@id': entityIds.brand },
  }
}

function brandNode(): Node {
  return {
    '@type': 'Brand',
    '@id': entityIds.brand,
    name: brand.name,
    alternateName: brand.shortName,
    url: siteUrl,
    description: brand.shortDescription,
    slogan: brand.tagline,
  }
}

// Represents the domain name that is genuinely offered for acquisition.
// Intentionally omits price, reviews, ratings, and any claim not stated on the site.
function domainProductNode(): Node {
  return {
    '@type': 'Product',
    '@id': entityIds.domain,
    name: brand.name,
    alternateName: brand.shortName,
    description: brand.shortDescription,
    category: 'Premium domain name',
    url: siteUrl,
    brand: { '@id': entityIds.brand },
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Extension', value: '.com' },
      { '@type': 'PropertyValue', name: 'Status', value: brand.status },
      { '@type': 'PropertyValue', name: 'Offer scope', value: 'Domain name only' },
    ],
    offers: {
      '@type': 'Offer',
      '@id': entityIds.offer,
      url: `${siteUrl}#acquisition`,
      availability: 'https://schema.org/InStock',
      description: 'Available for acquisition. Price and terms are discussed directly with the domain owner.',
      seller: { '@id': entityIds.publisher },
    },
  }
}

function fragmentId(path: string, fragment: string): string {
  const base = absoluteUrl(path)
  return path === '/' ? `${base}/#${fragment}` : `${base}#${fragment}`
}

function coreNodes(): Node[] {
  return [publisherNode(), websiteNode(), brandNode(), domainProductNode()]
}

function questionNodes(faqs: FaqItem[]): Node[] {
  return faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  }))
}

type WebPageInput = PageSeo & {
  locale?: 'en' | 'fr'
  pageType?: 'WebPage' | 'AboutPage' | 'FAQPage' | 'CollectionPage'
  published?: string
  modified?: string
  withBreadcrumb?: boolean
  mainEntity?: Node | Node[]
  hasPart?: Node[]
}

function webPageNode({
  title,
  description,
  path,
  locale = 'en',
  pageType = 'WebPage',
  published,
  modified,
  withBreadcrumb = false,
  mainEntity,
  hasPart,
}: WebPageInput): Node {
  const url = absoluteUrl(path)
  return {
    '@type': pageType,
    '@id': fragmentId(path, 'webpage'),
    url,
    name: title,
    description,
    inLanguage: locale === 'fr' ? 'fr' : 'en',
    isPartOf: { '@id': entityIds.website },
    about: { '@id': entityIds.domain },
    primaryImageOfPage: siteImageNode,
    ...(published ? { datePublished: published } : {}),
    ...(modified ? { dateModified: modified } : {}),
    ...(withBreadcrumb ? { breadcrumb: { '@id': fragmentId(path, 'breadcrumb') } } : {}),
    ...(mainEntity ? { mainEntity } : {}),
    ...(hasPart ? { hasPart } : {}),
    publisher: { '@id': entityIds.publisher },
  }
}

function breadcrumbNode(items: { name: string; path: string }[], path: string): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': fragmentId(path, 'breadcrumb'),
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

function faqNode(faqs: FaqItem[], path: string, options?: { idSuffix?: string; locale?: 'en' | 'fr'; name?: string }): Node {
  const url = absoluteUrl(path)
  const idSuffix = options?.idSuffix ?? 'faq'
  return {
    '@type': 'FAQPage',
    '@id': fragmentId(path, idSuffix),
    url,
    name: options?.name ?? `${brand.name} — Frequently asked questions`,
    inLanguage: options?.locale === 'fr' ? 'fr' : 'en',
    mainEntity: questionNodes(faqs),
  }
}

function itemListNode(name: string, path: string, idSuffix: string, items: { name: string; url: string }[]): Node {
  const url = absoluteUrl(path)
  return {
    '@type': 'ItemList',
    '@id': `${url}#${idSuffix}`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  }
}

function articleNode(guide: Guide): Node {
  const url = absoluteUrl(`/guides/${guide.slug}`)
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: guide.title,
    name: guide.seoTitle,
    description: guide.description,
    inLanguage: 'en',
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    articleSection: guide.eyebrow,
    author: { '@id': entityIds.publisher },
    publisher: { '@id': entityIds.publisher },
    mainEntityOfPage: { '@id': `${url}#webpage` },
    about: { '@id': entityIds.domain },
    image: siteImageNode,
  }
}

function definedTermSetNode(terms: GlossaryTerm[], path: string): Node {
  const url = absoluteUrl(path)
  const setId = `${url}#glossary`
  return {
    '@type': 'DefinedTermSet',
    '@id': setId,
    name: 'Gaming Domain Name Glossary',
    description:
      'Definitions of domain name terms used when choosing, evaluating, and acquiring a domain name for a gaming brand.',
    url,
    inLanguage: 'en',
    hasDefinedTerm: terms.map((term) => ({
      '@type': 'DefinedTerm',
      '@id': `${url}#${term.id}`,
      name: term.term,
      description: term.definition,
      inDefinedTermSet: { '@id': setId },
    })),
  }
}

function graph(nodes: Node[]): Node {
  return { '@context': 'https://schema.org', '@graph': nodes }
}

export function homeGraph(seo: PageSeo): Node {
  return graph([
    ...coreNodes(),
    webPageNode({ ...seo, pageType: 'WebPage' }),
    faqNode(homeFaqs, '/', { idSuffix: 'faq', name: 'JeuxScopes.com — Frequently asked questions' }),
  ])
}

export function frHomeGraph(seo: PageSeo): Node {
  return graph([
    ...coreNodes(),
    webPageNode({ ...seo, path: '/fr', locale: 'fr', pageType: 'WebPage' }),
    faqNode(frFaqs, '/fr', { idSuffix: 'faq', locale: 'fr', name: 'JeuxScopes.com — Questions fréquentes' }),
  ])
}

export function aboutGraph(seo: PageSeo): Node {
  return graph([
    ...coreNodes(),
    webPageNode({
      ...seo,
      pageType: 'AboutPage',
      withBreadcrumb: true,
      mainEntity: { '@id': entityIds.brand },
    }),
    breadcrumbNode(
      [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ],
      '/about',
    ),
  ])
}

export function useCasesGraph(seo: PageSeo, applications: { title: string; anchor: string }[]): Node {
  return graph([
    ...coreNodes(),
    webPageNode({
      ...seo,
      pageType: 'WebPage',
      withBreadcrumb: true,
      hasPart: [{ '@id': `${absoluteUrl('/use-cases')}#applications` }],
    }),
    breadcrumbNode(
      [
        { name: 'Home', path: '/' },
        { name: 'Potential applications', path: '/use-cases' },
      ],
      '/use-cases',
    ),
    itemListNode(
      'Potential applications of JeuxScopes.com',
      '/use-cases',
      'applications',
      applications.map((application) => ({
        name: application.title,
        url: `${absoluteUrl('/use-cases')}#${application.anchor}`,
      })),
    ),
  ])
}

export function faqPageGraph(seo: PageSeo): Node {
  return graph([
    ...coreNodes(),
    webPageNode({
      ...seo,
      pageType: 'FAQPage',
      withBreadcrumb: true,
      mainEntity: questionNodes(allFaqs),
    }),
    breadcrumbNode(
      [
        { name: 'Home', path: '/' },
        { name: 'FAQ', path: '/faq' },
      ],
      '/faq',
    ),
  ])
}

export function guidesIndexGraph(seo: PageSeo): Node {
  return graph([
    ...coreNodes(),
    webPageNode({
      ...seo,
      pageType: 'CollectionPage',
      withBreadcrumb: true,
      hasPart: guides.map((guide) => ({ '@id': `${absoluteUrl(`/guides/${guide.slug}`)}#article` })),
    }),
    breadcrumbNode(
      [
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/guides' },
      ],
      '/guides',
    ),
    itemListNode(
      'Guides on gaming domain names',
      '/guides',
      'guides',
      guides.map((guide) => ({
        name: guide.title,
        url: absoluteUrl(`/guides/${guide.slug}`),
      })),
    ),
  ])
}

export function guideGraph(guide: Guide, seo: PageSeo): Node {
  const path = `/guides/${guide.slug}`
  return graph([
    ...coreNodes(),
    webPageNode({
      ...seo,
      pageType: 'WebPage',
      published: guide.publishedAt,
      modified: guide.updatedAt,
      withBreadcrumb: true,
    }),
    breadcrumbNode(
      [
        { name: 'Home', path: '/' },
        { name: 'Guides', path: '/guides' },
        { name: guide.title, path },
      ],
      path,
    ),
    articleNode(guide),
    faqNode(guide.faqs, path, { idSuffix: 'faq', name: `${guide.title} — Questions and answers` }),
  ])
}

export function glossaryGraph(seo: PageSeo): Node {
  const path = '/gaming-domain-glossary'
  return graph([
    ...coreNodes(),
    webPageNode({ ...seo, pageType: 'WebPage', withBreadcrumb: true }),
    breadcrumbNode(
      [
        { name: 'Home', path: '/' },
        { name: 'Gaming domain glossary', path },
      ],
      path,
    ),
    definedTermSetNode(glossaryTerms, path),
  ])
}
