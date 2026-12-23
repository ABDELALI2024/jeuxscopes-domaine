import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, X } from 'lucide-react'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { PageShell } from '@/components/page-shell'
import { RichText } from '@/components/rich-text'
import { inquiryHref, routes } from '@/lib/brand'
import { useCasesGraph, type PageSeo } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'
import { audienceSegments, notIncludedUnlessAgreed, useCases } from '@/lib/use-cases'

const seo: PageSeo = {
  path: routes.useCases,
  title: 'Potential Applications of JeuxScopes.com',
  description:
    'Potential uses of JeuxScopes.com: gaming platforms, browser portals, game discovery, media, communities, studios, and French-language gaming.',
}

export const metadata: Metadata = pageMetadata(seo)

export default function UseCasesPage() {
  return (
    <PageShell current={routes.useCases}>
      <JsonLd data={useCasesGraph(seo, useCases.map((item) => ({ title: item.title, anchor: item.id })))} />
      <PageHero
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Use cases', path: routes.useCases },
        ]}
        eyebrow="ROOM TO BUILD"
        title="Potential applications of JeuxScopes.com"
        lead="What the name could become in the right hands. These are possible directions for a future owner — not existing products, services, or assets included with the domain."
      />
      <div className="wrap page-content">
        <section className="content-section" aria-labelledby="applications-title">
          <div className="prose">
            <h2 className="content-title" id="applications-title">
              Nine directions the name could take
            </h2>
            <p>
              Each direction below explains why the name fits the idea. None of them describes a product that
              exists today; a future owner would define the actual offer, audience, and brand on their own terms.
            </p>
          </div>
          <div className="usecase-grid">
            {useCases.map((useCase, index) => (
              <article className="usecase-card" id={useCase.id} key={useCase.id}>
                <span className="usecase-card__index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{useCase.title}</h3>
                <p>{useCase.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" aria-labelledby="audience-title">
          <div className="prose">
            <h2 className="content-title" id="audience-title">
              Who might find it relevant
            </h2>
            <p>
              A domain name is acquired by a person or team, not by an industry. These are the kinds of buyers
              most likely to see a fit between JeuxScopes.com and their plans.
            </p>
          </div>
          <ul className="segment-list">
            {audienceSegments.map((segment) => (
              <li key={segment.title}>
                <Check size={15} aria-hidden="true" />
                <div>
                  <strong>{segment.title}</strong>
                  <span>{segment.description}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="content-section" aria-labelledby="not-included-title">
          <div className="prose">
            <h2 className="content-title" id="not-included-title">
              What the domain does not include
            </h2>
            <p>
              The acquisition concerns the domain name only. Unless separately agreed in writing, none of the
              following are part of the offer:
            </p>
            <ul>
              {notIncludedUnlessAgreed.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="content-section" aria-labelledby="starting-point-title">
          <div className="prose">
            <h2 className="content-title" id="starting-point-title">
              A name is a starting point, not a guarantee
            </h2>
            <p>
              A strong domain can make a brand easier to say, spell, and remember — but it does not create a
              product, an audience, or search visibility by itself. Those come from what a future owner builds
              and how well it serves players.
            </p>
            <p>
              <RichText text="For a practical view of how names are evaluated, read [How to choose a gaming domain name](/guides/choosing-a-gaming-domain-name) and [Premium domain vs. new registration](/guides/premium-domain-vs-new-registration). You can also [contact the owner](mailto:abdelali.domains@gmail.com) to discuss intended use and terms." />
            </p>
          </div>
        </section>

        <section className="final-cta" aria-labelledby="usecases-cta-title">
          <div className="final-cta__glow" aria-hidden="true" />
          <div>
            <p className="section-label">
              <span className="section-label__line" aria-hidden="true" />
              talk it through
            </p>
            <h2 id="usecases-cta-title">
              Have a direction in <span>mind?</span>
            </h2>
            <p>Tell the owner what you would build. Terms are discussed directly.</p>
          </div>
          <div className="final-cta__actions">
            <a className="button button--primary" href={inquiryHref}>
              Discuss acquisition <ArrowRight size={16} aria-hidden="true" />
            </a>
            <Link className="text-link" href={routes.faq}>
              Read the FAQ <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </PageShell>
  )
}
