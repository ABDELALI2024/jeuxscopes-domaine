import type { Metadata } from 'next'
import { JeuxScopesLanding } from '@/components/jeuxscopes-landing'
import { JsonLd } from '@/components/json-ld'
import { routes } from '@/lib/brand'
import { homeGraph, type PageSeo } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

const seo: PageSeo = {
  path: routes.home,
  title: 'JeuxScopes.com – Premium Gaming Domain Name for Sale',
  description:
    'JeuxScopes.com is a premium .com domain name for gaming platforms, game discovery, and interactive entertainment. Offered for acquisition by its owner.',
}

export const metadata: Metadata = pageMetadata({
  ...seo,
  absoluteTitle: seo.title,
  languages: { en: routes.home, fr: routes.frHome, 'x-default': routes.home },
})

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeGraph(seo)} />
      <JeuxScopesLanding locale="en" />
    </>
  )
}
