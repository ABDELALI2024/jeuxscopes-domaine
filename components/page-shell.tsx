import { ContentHeader } from './content-header'
import { ResourceNav } from './resource-nav'
import { SiteFooter } from './site-footer'

export function PageShell({ current, children }: { current?: string; children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <div className="ambient ambient--top" aria-hidden="true" />
      <ContentHeader />
      <ResourceNav current={current} />
      <main>{children}</main>
      <SiteFooter />
    </div>
  )
}
