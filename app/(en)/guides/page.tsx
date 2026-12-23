import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { PageShell } from '@/components/page-shell'
import { routes } from '@/lib/brand'
import { estimateReadingMinutes, guides, formatLongDate } from '@/lib/guides'
import { guidesIndexGraph, type PageSeo } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

const seo: PageSeo = {
  path: routes.guides,
  title: 'Gaming Domain Name Guides',
  description:
    'Practical guides on choosing, evaluating, and acquiring a gaming domain name — a naming framework, premium vs. new registration, and French-market naming.',
}

export const metadata: Metadata = pageMetadata(seo)

const extraResources = [
  {
    href: routes.glossary,
    meta: 'Terminology',
    title: 'Gaming domain name glossary',
    text: 'Definitions of premium domains, brandable names, TLDs, transfers, authorization codes, escrow, and more.',
  },
  {
    href: routes.useCases,
    meta: 'Application',
    title: 'Potential applications of JeuxScopes.com',
    text: 'How the naming ideas on this site could apply to a specific gaming domain.',
  },
  {
    href: routes.about,
    meta: 'Reference',
    title: 'About JeuxScopes.com',
    text: 'The verified brand facts, offer scope, and content standards behind this site.',
  },
  {
    href: routes.faq,
    meta: 'Questions',
    title: 'JeuxScopes.com FAQ',
    text: 'Answers about the domain, its meaning, acquisition scope, pricing, and transfer.',
  },
]

export default function GuidesPage() {
  return (
    <PageShell current={routes.guides}>
      <JsonLd data={guidesIndexGraph(seo)} />
      <PageHero
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Guides', path: routes.guides },
        ]}
        eyebrow="RESOURCES"
        title="Gaming domain name guides"
        lead="Original guides on choosing a name for a gaming brand, comparing premium domains with new registrations, and naming for French-speaking audiences."
      />
      <div className="wrap page-content">
        <div className="guides-list">
          {guides.map((guide) => (
            <article className="guide-card" key={guide.slug}>
              <div className="guide-card__meta">
                <span>{guide.eyebrow}</span>
                <span>{estimateReadingMinutes(guide)} min read</span>
              </div>
              <h2>
                <Link href={routes.guide(guide.slug)}>{guide.title}</Link>
              </h2>
              <p>{guide.description}</p>
              <div className="guide-card__footer">
                <Link className="text-link" href={routes.guide(guide.slug)}>
                  Read the guide <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <span className="guide-card__date">Updated {formatLongDate(guide.updatedAt)}</span>
              </div>
            </article>
          ))}
        </div>

        <section className="content-section" aria-labelledby="more-resources-title">
          <h2 className="content-title" id="more-resources-title">
            More resources
          </h2>
          <div className="resources-grid">
            {extraResources.map((item) => (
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
