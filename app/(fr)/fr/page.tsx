import type { Metadata } from 'next'
import { JeuxScopesLanding } from '@/components/jeuxscopes-landing'
import { JsonLd } from '@/components/json-ld'
import { routes } from '@/lib/brand'
import { frHomeGraph, type PageSeo } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

const seo: PageSeo = {
  path: routes.frHome,
  title: 'JeuxScopes.com – Nom de domaine gaming premium à acquérir',
  description:
    'Nom de domaine .com premium proposé à l’acquisition par son propriétaire : JeuxScopes.com est pensé pour des projets de jeu et de divertissement interactif.',
}

export const metadata: Metadata = pageMetadata({
  ...seo,
  absoluteTitle: seo.title,
  locale: 'fr',
  languages: { en: routes.home, fr: routes.frHome, 'x-default': routes.home },
})

export default function FrHomePage() {
  return (
    <>
      <JsonLd data={frHomeGraph(seo)} />
      <JeuxScopesLanding locale="fr" />
    </>
  )
}
