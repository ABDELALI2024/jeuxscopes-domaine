import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Gamepad2,
  Globe2,
  Layers3,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import type { BrandLocale } from '@/lib/brand'
import { getLandingCopy, type LandingNavItem } from '@/lib/landing-copy'
import { SiteFooter } from './site-footer'
import { Wordmark } from './wordmark'

const reasonIcons = [Sparkles, Gamepad2, Compass, Globe2, Layers3, ArrowUpRight]

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="section-label flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
      <span className="section-label__line" aria-hidden="true" />
      {children}
    </p>
  )
}

function CopyLink({
  item,
  className,
  children,
}: {
  item: LandingNavItem
  className?: string
  children: React.ReactNode
}) {
  if (item.href.startsWith('mailto:')) {
    return (
      <a className={className} href={item.href} hrefLang={item.hrefLang}>
        {children}
      </a>
    )
  }
  return (
    <Link className={className} href={item.href} hrefLang={item.hrefLang}>
      {children}
    </Link>
  )
}

export function JeuxScopesLanding({ locale }: { locale: BrandLocale }) {
  const copy = getLandingCopy(locale)
  const primaryHref = copy.nav.contactHref

  return (
    <div className="site-shell">
      <div className="ambient ambient--top" aria-hidden="true" />
      <header className="site-header wrap">
        <Wordmark href="#top" label={locale === 'fr' ? 'Accueil JeuxScopes.com' : 'JeuxScopes.com home'} />
        <div className="header-actions">
          <a className="lang-switch" href={copy.altLang.href} hrefLang={copy.altLang.hrefLang} lang={copy.altLang.hrefLang}>
            {copy.altLang.label}
          </a>
          <nav className="header-nav" aria-label={copy.nav.navLabel}>
            <CopyLink item={copy.nav.potential}>{copy.nav.potential.label}</CopyLink>
            <CopyLink item={copy.nav.guides}>{copy.nav.guides.label}</CopyLink>
            <CopyLink item={copy.nav.about}>{copy.nav.about.label}</CopyLink>
            <a className="header-nav__contact" href={copy.nav.contactHref}>
              {copy.nav.contactLabel} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero__copy">
            <p className="eyebrow">
              <span className="status-dot" /> {copy.eyebrow}
            </p>
            <p className="hero__domain">
              JEUXSCOPES<span>{copy.heroDomain}</span>
            </p>
            <p className="hero__tagline">{copy.heroTagline}</p>
            <h1 id="hero-title">{copy.heroTitle}</h1>
            <p className="hero__description">{copy.heroDescription}</p>
            <div className="hero__actions">
              <a className="button button--primary" href={primaryHref}>
                {copy.primaryCta}
                <ArrowRight aria-hidden="true" size={16} />
              </a>
              <a className="text-link" href={primaryHref}>
                {copy.secondaryCta} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <p className="escrow-trust">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>{copy.escrowNote}</span>
            </p>
            <p className="hero__note">
              <Check size={14} aria-hidden="true" /> {copy.heroNote}
            </p>
          </div>
          <div className="hero-art">
            <Image
              src="/jeuxscopes-hero.png"
              alt={copy.heroImageAlt}
              fill
              priority
              sizes="(max-width: 800px) 100vw, 50vw"
              className="hero-art__image"
            />
            <div className="hero-art__veil" aria-hidden="true" />
            <div className="hero-art__caption">
              <span>{copy.heroCaption}</span>
              <ArrowDownRight size={16} aria-hidden="true" />
            </div>
            <div className="hero-art__frame" aria-hidden="true" />
          </div>
          <div className="hero__bottomline">
            <span>{copy.heroBottomLeft}</span>
            <span>{copy.heroBottomRight}</span>
          </div>
        </section>

        <section className="intro-band" aria-label={copy.profile.label}>
          <div className="wrap intro-band__inner">
            <Sparkles size={20} aria-hidden="true" />
            <p>{copy.introText}</p>
            <a href="#meaning">
              {copy.introLink} <ArrowDownRight size={15} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="section wrap profile-section" id="profile" aria-labelledby="profile-title">
          <div className="profile-layout">
            <div className="profile-intro">
              <SectionLabel>{copy.profile.label}</SectionLabel>
              <h2 id="profile-title">{copy.profile.heading}</h2>
              <p>{copy.profile.definition}</p>
              <div className="profile-links">
                {copy.profile.links.map((item) => (
                  <CopyLink key={item.href} item={item} className="text-link">
                    {item.label} <ArrowUpRight size={15} aria-hidden="true" />
                  </CopyLink>
                ))}
              </div>
            </div>
            <dl className="fact-list">
              {copy.profile.facts.map((fact) => (
                <div className="fact-list__row" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section wrap meaning-section" id="meaning">
          <div className="section-heading">
            <SectionLabel>{copy.meaning.label}</SectionLabel>
            <h2>
              {copy.meaning.heading[0]}
              <br />
              <span>{copy.meaning.heading[1]}</span>
            </h2>
          </div>
          <div className="meaning-grid">
            {copy.meaning.cards.map((card, index) => (
              <article
                className={index === 0 ? 'meaning-card meaning-card--feature' : 'meaning-card'}
                key={card.title}
              >
                <span className="meaning-card__index">{card.index}</span>
                {index === 0 ? (
                  <div className="meaning-card__glyph" aria-hidden="true">
                    J
                  </div>
                ) : (
                  <div className="meaning-card__icon">
                    {index === 1 ? <Compass size={20} aria-hidden="true" /> : <Globe2 size={20} aria-hidden="true" />}
                  </div>
                )}
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section potential-section" id="potential">
          <div className="wrap potential-layout">
            <div className="potential-intro">
              <SectionLabel>{copy.potential.label}</SectionLabel>
              <h2>
                {copy.potential.heading[0]}
                <br />
                <span>{copy.potential.heading[1]}</span>
              </h2>
              <p>{copy.potential.intro}</p>
              <CopyLink item={copy.potential.link} className="text-link">
                {copy.potential.link.label} <ArrowUpRight size={15} aria-hidden="true" />
              </CopyLink>
            </div>
            <ul className="application-list" aria-label={copy.potential.listLabel}>
              {copy.potential.applications.map((application, index) => (
                <li key={application}>
                  <span className="application-list__number">0{index + 1}</span>
                  <span>{application}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section wrap reasons-section">
          <div className="section-heading section-heading--split">
            <div>
              <SectionLabel>{copy.reasons.label}</SectionLabel>
              <h2>
                {copy.reasons.heading[0]}
                <br />
                <span>{copy.reasons.heading[1]}</span>
              </h2>
            </div>
            <p>{copy.reasons.intro}</p>
          </div>
          <div className="reasons-grid">
            {copy.reasons.items.map((item, index) => {
              const Icon = reasonIcons[index] ?? ArrowUpRight
              return (
                <article className="reason" key={item.title}>
                  <span className="reason__icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section className="audience-section">
          <div className="wrap audience-layout">
            <div>
              <SectionLabel>{copy.audience.label}</SectionLabel>
              <h2>
                {copy.audience.heading[0]}
                <br />
                {copy.audience.heading[1]}
              </h2>
              <p className="audience-intro">{copy.audience.intro}</p>
            </div>
            <ul className="buyer-list">
              {copy.audience.buyers.map((buyer) => (
                <li key={buyer}>
                  <Check size={15} aria-hidden="true" />
                  {buyer}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section wrap process-section" id="acquisition">
          <div className="process-heading">
            <SectionLabel>{copy.process.label}</SectionLabel>
            <h2>
              {copy.process.heading[0]} <span>{copy.process.heading[1]}</span>
            </h2>
            <p>{copy.process.intro}</p>
            <CopyLink item={copy.process.link} className="text-link process-heading__link">
              {copy.process.link.label} <ArrowUpRight size={15} aria-hidden="true" />
            </CopyLink>
          </div>
          <ol className="process-list">
            {copy.process.steps.map((step, index) => (
              <li key={step.title}>
                <span>0{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section wrap resources-section" id="resources" aria-labelledby="resources-title">
          <div className="section-heading section-heading--split">
            <div>
              <SectionLabel>{copy.resources.label}</SectionLabel>
              <h2 id="resources-title">
                {copy.resources.heading[0]}
                <br />
                <span>{copy.resources.heading[1]}</span>
              </h2>
            </div>
            <p>{copy.resources.intro}</p>
          </div>
          <div className="resources-grid">
            {copy.resources.cards.map((card) => (
              <CopyLink key={card.href} item={card} className="resource-card">
                <span className="resource-card__meta">{card.meta}</span>
                <h3>{card.label}</h3>
                <p>{card.text}</p>
                <ArrowUpRight className="resource-card__arrow" size={18} aria-hidden="true" />
              </CopyLink>
            ))}
          </div>
          <p className="resources-all">
            <CopyLink item={copy.resources.all} className="text-link">
              {copy.resources.all.label} <ArrowRight size={15} aria-hidden="true" />
            </CopyLink>
          </p>
        </section>

        <section className="faq-section" id="faq">
          <div className="wrap faq-layout">
            <div>
              <SectionLabel>{copy.faq.label}</SectionLabel>
              <h2>
                {copy.faq.heading[0]} <span>{copy.faq.heading[1]}</span>
              </h2>
              <p>{copy.faq.intro}</p>
              <a className="faq-contact" href={copy.faq.contactHref}>
                <Mail size={16} aria-hidden="true" />
                {copy.faq.contactLabel}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
            <div className="faq-list">
              {copy.faq.items.map(({ id, question, answer }) => (
                <details key={id} id={id} className="faq-item">
                  <summary>
                    {question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta wrap" aria-labelledby="final-cta-heading">
          <div className="final-cta__glow" aria-hidden="true" />
          <div>
            <SectionLabel>{copy.finalCta.label}</SectionLabel>
            <h2 id="final-cta-heading">
              {copy.finalCta.heading[0]} <span>{copy.finalCta.heading[1]}</span>
            </h2>
            <p>{copy.finalCta.text}</p>
          </div>
          <a className="button button--primary" href={primaryHref}>
            {copy.finalCta.cta}
            <ArrowRight aria-hidden="true" size={16} />
          </a>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  )
}
