import { Breadcrumbs } from './breadcrumbs'

export function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  lead,
}: {
  breadcrumbs: { name: string; path: string }[]
  eyebrow: string
  title: string
  lead: string
}) {
  return (
    <section className="wrap page-hero" aria-labelledby="page-title">
      <Breadcrumbs items={breadcrumbs} />
      <p className="eyebrow">
        <span className="status-dot" aria-hidden="true" /> {eyebrow}
      </p>
      <h1 id="page-title">{title}</h1>
      <p className="page-hero__lead">{lead}</p>
    </section>
  )
}
