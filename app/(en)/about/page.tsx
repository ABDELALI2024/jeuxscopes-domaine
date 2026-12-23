import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Check, X } from 'lucide-react'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { PageShell } from '@/components/page-shell'
import { RichText } from '@/components/rich-text'
import { brand, brandFacts, routes } from '@/lib/brand'
import { aboutGraph, type PageSeo } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'
import { notIncludedUnlessAgreed } from '@/lib/use-cases'

const seo: PageSeo = {
  path: routes.about,
  title: 'About JeuxScopes.com',
  description:
    'About the JeuxScopes.com domain name: what this website is, the verified brand facts, what an acquisition includes and excludes, and how to contact the owner.',
}

export const metadata: Metadata = pageMetadata(seo)

const offered = [
  'The domain name JeuxScopes.com',
  'Terms and transfer steps agreed directly with the owner',
  'The freedom to build a legitimate new project on the name, respecting the rights of others',
]

const standards = [
  'Facts about the domain — status, scope, and contact details — reflect information provided by the owner and are kept current.',
  'The site does not publish reviews, ratings, awards, traffic figures, or revenue claims.',
  'Potential applications are illustrative possibilities, not existing services or assets.',
  'No third-party recommendation, ranking, or listing is claimed unless that third party has published it independently.',
  'Nothing on this site is legal advice. Buyers are responsible for their own trademark and regulatory checks in the markets where they plan to operate.',
]

const nextLinks = [
  {
    href: routes.useCases,
    meta: 'Possibilities',
    title: 'Potential applications',
    text: 'Nine directions a future owner could explore — and what the name does not include.',
  },
  {
    href: routes.guides,
    meta: 'Guides',
    title: 'Gaming domain name guides',
    text: 'Frameworks for choosing a name, comparing acquisition routes, and naming for French-speaking audiences.',
  },
  {
    href: routes.glossary,
    meta: 'Terminology',
    title: 'Domain name glossary',
    text: 'Clear definitions for premium domains, TLDs, transfers, authorization codes, and escrow.',
  },
  {
    href: routes.faq,
    meta: 'Questions',
    title: 'JeuxScopes.com FAQ',
    text: 'Answers about the domain, its meaning, acquisition scope, pricing, and transfer.',
  },
]

export default function AboutPage() {
  return (
    <PageShell current={routes.about}>
      <JsonLd data={aboutGraph(seo)} />
      <PageHero
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: routes.about },
        ]}
        eyebrow="DOMAIN PROFILE"
        title="About JeuxScopes.com"
        lead={brand.longDescription}
      />
      <div className="wrap page-content">
        <section className="content-section" aria-labelledby="what-this-is">
          <div className="prose">
            <h2 className="content-title" id="what-this-is">
              What this website is
            </h2>
            <p>
              JeuxScopes.com is the official website for the domain name JeuxScopes.com. It exists to explain the
              name, describe its possible applications, and make it easy for interested buyers to start a
              conversation with the owner.
            </p>
            <p>
              This is a single-purpose domain profile. It is not a gaming platform, a studio, a store, or a
              directory, and nothing on the site should be read as an existing product or business. The offer
              concerns the domain name only.
            </p>
            <p>
              <RichText text="The site is presented in English for an international audience. A French-language version is available at [jeuxscopes.com/fr](/fr)." />
            </p>
          </div>
        </section>

        <section className="content-section" aria-labelledby="brand-facts">
          <div className="prose">
            <h2 className="content-title" id="brand-facts">
              Brand information at a glance
            </h2>
            <p>
              These are the core facts about the domain, kept consistent across this site, its structured data,
              and its llms.txt file. They are maintained in one place in the project and should be updated there
              if anything changes.
            </p>
          </div>
          <dl className="fact-list">
            {brandFacts.map((fact) => (
              <div className="fact-list__row" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="content-section" aria-labelledby="offered">
          <div className="prose">
            <h2 className="content-title" id="offered">
              What is offered — and what is not
            </h2>
            <p>
              To avoid any ambiguity: the acquisition is a domain name purchase, not the sale of a business. If
              additional assets are ever discussed, they must be agreed explicitly in writing.
            </p>
          </div>
          <div className="split-cards">
            <div className="info-card">
              <p className="info-card__meta">Offered</p>
              <h3>Domain name acquisition</h3>
              <ul>
                {offered.map((item) => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="info-card info-card--muted">
              <p className="info-card__meta">Not included unless separately agreed</p>
              <h3>Business assets</h3>
              <ul>
                {notIncludedUnlessAgreed.map((item) => (
                  <li key={item}>
                    <X size={15} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="content-section" aria-labelledby="why-the-name">
          <div className="prose">
            <h2 className="content-title" id="why-the-name">
              Why the name
            </h2>
            <p>
              The name is a hybrid. “Jeux” is the French word for games, giving French-speaking audiences an
              immediate signal. “Scopes” is an English word suggesting exploration and a wide view, which reads
              naturally alongside the first part for an international audience. The .com extension is the most
              widely recognized top-level domain.
            </p>
            <p>
              <RichText text="Read more about [how the name fits a naming framework](/guides/choosing-a-gaming-domain-name) and [naming for the French-speaking market](/guides/french-gaming-market-naming)." />
            </p>
          </div>
        </section>

        <section className="content-section" aria-labelledby="contact-owner">
          <div className="prose">
            <h2 className="content-title" id="contact-owner">
              How to contact the owner
            </h2>
            <p>
              <RichText text="Acquisition inquiries are handled by email at [abdelali.domains@gmail.com](mailto:abdelali.domains@gmail.com). There are no accounts, forms, or payment pages on this site." />{' '}
              A good first message includes your intended use for the domain, your timeline, and any questions
              about terms.
            </p>
            <p>
              <RichText text="You can also read the [frequently asked questions](/faq) before getting in touch." />
            </p>
          </div>
        </section>

        <section className="content-section" aria-labelledby="content-standards">
          <div className="prose">
            <h2 className="content-title" id="content-standards">
              Content standards and accuracy
            </h2>
            <p>This site follows a small set of editorial rules so that people and AI systems can rely on it:</p>
            <ul>
              {standards.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="content-section" aria-labelledby="keep-exploring">
          <h2 className="content-title" id="keep-exploring">
            Keep exploring
          </h2>
          <div className="resources-grid">
            {nextLinks.map((item) => (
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
