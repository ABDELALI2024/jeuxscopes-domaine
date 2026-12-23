import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Mail, ArrowUpRight } from 'lucide-react'
import { FaqList } from '@/components/faq-list'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { PageShell } from '@/components/page-shell'
import { brand, inquiryHref, routes } from '@/lib/brand'
import { faqGroups } from '@/lib/faqs'
import { faqPageGraph, type PageSeo } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

const seo: PageSeo = {
  path: routes.faq,
  title: 'JeuxScopes.com FAQ',
  description:
    'Answers about JeuxScopes.com: what the domain is, its meaning, who it may suit, what an acquisition includes, pricing, and how transfer works.',
}

export const metadata: Metadata = pageMetadata(seo)

export default function FaqPage() {
  return (
    <PageShell current={routes.faq}>
      <JsonLd data={faqPageGraph(seo)} />
      <PageHero
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'FAQ', path: routes.faq },
        ]}
        eyebrow="GOOD TO KNOW"
        title="JeuxScopes.com FAQ"
        lead="Straight answers about the domain, its meaning, and how an acquisition conversation works. Every answer reflects the verified facts on this site."
      />
      <div className="wrap page-content">
        {faqGroups.map((group) => (
          <section className="content-section" key={group.heading} aria-labelledby={`group-${group.items[0].id}`}>
            <h2 className="content-title" id={`group-${group.items[0].id}`}>
              {group.heading}
            </h2>
            <FaqList items={group.items} />
          </section>
        ))}

        <section className="final-cta" aria-labelledby="faq-cta-title">
          <div className="final-cta__glow" aria-hidden="true" />
          <div>
            <p className="section-label">
              <span className="section-label__line" aria-hidden="true" />
              your next move
            </p>
            <h2 id="faq-cta-title">
              Still have a <span>question?</span>
            </h2>
            <p>Send an acquisition inquiry, or read more about the name and its potential applications first.</p>
          </div>
          <div className="final-cta__actions">
            <a className="button button--primary" href={inquiryHref}>
              <Mail size={16} aria-hidden="true" /> Contact the owner
            </a>
            <Link className="text-link" href={routes.about}>
              About the domain <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a className="text-link" href={inquiryHref}>
              {brand.contactEmail} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </PageShell>
  )
}
