import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { ArticleBlocks } from '@/components/article-blocks'
import { FaqList } from '@/components/faq-list'
import { JsonLd } from '@/components/json-ld'
import { PageHero } from '@/components/page-hero'
import { PageShell } from '@/components/page-shell'
import { inquiryHref, routes } from '@/lib/brand'
import { estimateReadingMinutes, formatLongDate, getGuide, guides, type ContentBlock, type Guide } from '@/lib/guides'
import { guideGraph, type PageSeo } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

type GuidePageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }))
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) return {}
  return pageMetadata({
    path: routes.guide(guide.slug),
    title: guide.seoTitle,
    description: guide.description,
    type: 'article',
    publishedTime: guide.publishedAt,
    modifiedTime: guide.updatedAt,
  })
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) notFound()

  const seo: PageSeo = {
    path: routes.guide(guide.slug),
    title: guide.title,
    description: guide.description,
  }
  const toc = guide.blocks.filter(
    (block): block is Extract<ContentBlock, { type: 'h2' }> => block.type === 'h2',
  )
  const related = guide.related
    .map((relatedSlug) => getGuide(relatedSlug))
    .filter((item): item is Guide => Boolean(item))

  return (
    <PageShell current={routes.guides}>
      <JsonLd data={guideGraph(guide, seo)} />
      <PageHero
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Guides', path: routes.guides },
          { name: guide.title, path: routes.guide(guide.slug) },
        ]}
        eyebrow={guide.eyebrow}
        title={guide.title}
        lead={guide.description}
      />
      <div className="wrap page-content">
        <div className="guide-meta">
          <span>Published {formatLongDate(guide.publishedAt)}</span>
          <span>Updated {formatLongDate(guide.updatedAt)}</span>
          <span>{estimateReadingMinutes(guide)} min read</span>
        </div>
        <div className="guide-layout">
          <article className="prose guide-article">
            <aside className="takeaways" aria-labelledby="takeaways-title">
              <p className="takeaways__title" id="takeaways-title">
                Key takeaways
              </p>
              <ul>
                {guide.takeaways.map((takeaway) => (
                  <li key={takeaway}>
                    <Check size={14} aria-hidden="true" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </aside>
            <ArticleBlocks blocks={guide.blocks} />
            <section className="guide-faq" aria-labelledby="guide-faq-title">
              <h2 id="guide-faq-title">Questions and answers</h2>
              <FaqList items={guide.faqs} />
            </section>
          </article>
          <aside className="guide-toc" aria-labelledby="toc-title">
            <p className="guide-toc__title" id="toc-title">
              On this page
            </p>
            <ol>
              {toc.map((heading, index) => (
                <li key={heading.id}>
                  <a href={`#${heading.id}`}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {heading.text}
                  </a>
                </li>
              ))}
            </ol>
            <div className="guide-toc__cta">
              <p>Evaluating JeuxScopes.com for a project?</p>
              <Link className="text-link" href={routes.about}>
                About the domain <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>

        {related.length > 0 ? (
          <section className="content-section guide-related" aria-labelledby="related-title">
            <h2 className="content-title" id="related-title">
              Related guides
            </h2>
            <div className="resources-grid">
              {related.map((item) => (
                <Link key={item.slug} href={routes.guide(item.slug)} className="resource-card">
                  <span className="resource-card__meta">{item.eyebrow}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <ArrowUpRight className="resource-card__arrow" size={18} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <section className="final-cta guide-cta" aria-labelledby="guide-cta-title">
          <div className="final-cta__glow" aria-hidden="true" />
          <div>
            <p className="section-label">
              <span className="section-label__line" aria-hidden="true" />
              apply the framework
            </p>
            <h2 id="guide-cta-title">
              Considering <span>JeuxScopes.com?</span>
            </h2>
            <p>The domain is offered for acquisition by its owner. Terms are discussed directly.</p>
          </div>
          <div className="final-cta__actions">
            <a className="button button--primary" href={inquiryHref}>
              Contact the owner <ArrowRight size={16} aria-hidden="true" />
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
