import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { PageShell } from '@/components/page-shell'
import { routes } from '@/lib/brand'
import {
  aiPlatforms,
  aiReferralHosts,
  authorityOpportunities,
  brandedQueries,
  evaluationDimensions,
  evaluationScale,
  measurementSources,
  monitoringCadence,
  promptTests,
  type MeasurementSource,
} from '@/lib/monitoring'
import { pageMetadata } from '@/lib/seo'

// Reads environment variables at request time so configuration status stays current.
export const dynamic = 'force-dynamic'

const seo = {
  path: routes.monitoring,
  title: 'AI Visibility Monitoring',
  description:
    'Internal AI visibility monitoring workspace for JeuxScopes.com: integration status, manual prompt tests, and an authority plan. Not indexed.',
}

export const metadata: Metadata = pageMetadata({ ...seo, noindex: true })

function getSourceStatus(source: MeasurementSource): { label: string; configured: boolean } {
  if (source.alwaysOn) return { label: 'Active', configured: true }
  const configured = Boolean(source.envVar && process.env[source.envVar])
  return { label: configured ? 'Configured' : 'Not configured', configured }
}

export default function MonitoringPage() {
  return (
    <PageShell>
      <PageHero
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'AI visibility monitoring', path: routes.monitoring },
        ]}
        eyebrow="INTERNAL · NOT INDEXED"
        title="AI visibility monitoring"
        lead="A working dashboard for tracking how search engines and AI assistants describe JeuxScopes.com. Everything here is either a live configuration status or an explicit placeholder — no performance numbers are shown until real data is connected."
      />
      <div className="wrap page-content">
        <section className="content-section" aria-labelledby="stack-title">
          <div className="prose">
            <h2 className="content-title" id="stack-title">
              Measurement stack
            </h2>
            <p>
              Status reflects the current environment configuration. For Search Console and Bing, the site emits
              the verification meta tag only when the matching variable is set.
            </p>
          </div>
          <div className="monitor-grid">
            {measurementSources.map((source) => {
              const status = getSourceStatus(source)
              return (
                <article className="monitor-card" key={source.id}>
                  <span
                    className={
                      status.configured ? 'status-pill status-pill--on' : 'status-pill status-pill--off'
                    }
                  >
                    {status.label}
                  </span>
                  <h3>{source.name}</h3>
                  <p>{source.whatToWatch}</p>
                  <p className="monitor-card__how">{source.howToConnect}</p>
                  {source.envVar ? <code className="monitor-card__env">{source.envVar}</code> : null}
                </article>
              )
            })}
          </div>
        </section>

        <section className="content-section" aria-labelledby="prompts-title">
          <div className="prose">
            <h2 className="content-title" id="prompts-title">
              AI answer visibility checks
            </h2>
            <p>
              Test each prompt manually on every platform once a month, using a fresh session. Record the date,
              the answer summary, and any source the assistant cited in a separate log. Cells below stay at “Not
              yet tested” until a real observation is recorded — estimates are never entered.
            </p>
          </div>
          <div className="prose-table-scroll matrix-wrap">
            <table className="matrix-table">
              <thead>
                <tr>
                  <th scope="col">Prompt</th>
                  {aiPlatforms.map((platform) => (
                    <th scope="col" key={platform.id}>
                      {platform.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {promptTests.map((test) => (
                  <tr key={test.id}>
                    <th scope="row">
                      <span className="matrix-prompt">“{test.prompt}”</span>
                      <span className="matrix-purpose">{test.purpose}</span>
                    </th>
                    {aiPlatforms.map((platform) => (
                      <td key={platform.id}>
                        <span className="matrix-status">Not yet tested</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="split-cards monitor-rubric">
            <div className="info-card">
              <p className="info-card__meta">What to record</p>
              <h3>Evaluation dimensions</h3>
              <ul className="monitor-dimension-list">
                {evaluationDimensions.map((dimension) => (
                  <li key={dimension.id}>
                    <div>
                      <strong>{dimension.label}</strong>
                      <span>{dimension.description}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="info-card info-card--muted">
              <p className="info-card__meta">Scale</p>
              <h3>Result labels</h3>
              <div className="chip-row">
                {evaluationScale.map((label) => (
                  <span className="chip" key={label}>
                    {label}
                  </span>
                ))}
              </div>
              <p className="monitor-note">
                Guidance, never guarantees: an AI assistant may describe the brand correctly, partially, or not
                at all on any given day. Record what actually happened.
              </p>
            </div>
          </div>
        </section>

        <section className="content-section" aria-labelledby="referrals-title">
          <div className="prose">
            <h2 className="content-title" id="referrals-title">
              Traffic sources to watch
            </h2>
            <p>
              Vercel Analytics is active on every page and records referrers without cookies. Check these hosts
              in the Referrers report; actual visit numbers appear there only once real traffic exists.
            </p>
          </div>
          <div className="chip-row">
            {aiReferralHosts.map((host) => (
              <code className="chip chip--code" key={host}>
                {host}
              </code>
            ))}
          </div>
        </section>

        <section className="content-section" aria-labelledby="queries-title">
          <div className="prose">
            <h2 className="content-title" id="queries-title">
              Branded search queries
            </h2>
            <p>
              Track these queries in Google Search Console and Bing Webmaster Tools once verification is
              configured. They show whether the brand is discoverable by its own name and how it is spelled.
            </p>
          </div>
          <div className="chip-row">
            {brandedQueries.map((query) => (
              <code className="chip chip--code" key={query}>
                {query}
              </code>
            ))}
          </div>
        </section>

        <section className="content-section" aria-labelledby="authority-title">
          <div className="prose">
            <h2 className="content-title" id="authority-title">
              External authority plan
            </h2>
            <p>
              Genuine third-party references cannot be generated on the site — they require manual action by the
              owner and must follow each platform’s rules. None of the channels below are claimed to exist for
              JeuxScopes.com today; each is a candidate worth pursuing with a real contribution.
            </p>
          </div>
          <div className="authority-list">
            {authorityOpportunities.map((opportunity) => (
              <article className="authority-card" key={opportunity.category}>
                <h3>{opportunity.category}</h3>
                <div className="chip-row">
                  {opportunity.channels.map((channel) => (
                    <span className="chip" key={channel}>
                      {channel}
                    </span>
                  ))}
                </div>
                <p>{opportunity.contribution}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" aria-labelledby="cadence-title">
          <div className="prose">
            <h2 className="content-title" id="cadence-title">
              Monitoring cadence
            </h2>
            <ol>
              {monitoringCadence.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </PageShell>
  )
}
