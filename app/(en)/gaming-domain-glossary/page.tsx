import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { PageShell } from '@/components/page-shell'
import { routes } from '@/lib/brand'
import { glossaryTerms } from '@/lib/glossary'
import { glossaryGraph, type PageSeo } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

const seo: PageSeo = {
  path: routes.glossary,
  title: 'Gaming Domain Name Glossary',
  description:
    'Definitions of domain name terms for gaming brands: premium domains, brandable names, TLDs, transfers, authorization codes, escrow, and more.',
}

export const metadata: Metadata = pageMetadata(seo)

const relatedLinks = [
  {
    href: routes.guide('choosing-a-gaming-domain-name'),
    meta: 'Naming guide',
    title: 'How to choose a gaming domain name',
    text: 'Seven practical tests for clarity, pronunciation, extension choice, and language fit.',
  },
  {
    href: routes.guide('premium-domain-vs-new-registration'),
    meta: 'Decision guide',
    title: 'Premium domain vs. new registration',
    text: 'Compare costs, timelines, and due diligence before choosing how to secure a name.',
  },
  {
    href: routes.faq,
    meta: 'Questions',
    title: 'JeuxScopes.com FAQ',
    text: 'How an acquisition inquiry works for this specific domain, and what the offer includes.',
  },
]

export default function GlossaryPage() {
  return (
    <PageShell current={routes.glossary}>
      <JsonLd data={glossaryGraph(seo)} />
      <PageHero
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Glossary', path: routes.glossary },
        ]}
        eyebrow="TERMINOLOGY"
        title="Gaming domain name glossary"
        lead="Clear definitions for the domain-name terms that come up when choosing, evaluating, and acquiring a name for a gaming project."
      />
      <div className="wrap page-content">
        <section className="content-section" aria-labelledby="terms-title">
          <div className="prose">
            <h2 className="content-title" id="terms-title">
              Domain terms, defined
            </h2>
            <p>
              {glossaryTerms.length} terms used across the guides and the acquisition conversation, written to be
              understood without prior domain-industry knowledge.
            </p>
          </div>
          <dl className="glossary-list">
            {glossaryTerms.map((term, index) => (
              <div className="glossary-term" id={term.id} key={term.id}>
                <dt>
                  <span className="glossary-term__index">{String(index + 1).padStart(2, '0')}</span>
                  {term.term}
                </dt>
                <dd>{term.definition}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="content-section" aria-labelledby="glossary-next-title">
          <h2 className="content-title" id="glossary-next-title">
            Put the terms to work
          </h2>
          <div className="resources-grid">
            {relatedLinks.map((item) => (
              <Link key={item.href} href={item.href} className="resource-card">
                <span className="resource-card__meta">{item.meta}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <ArrowUpRight className="resource-card__arrow" size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  )
}
