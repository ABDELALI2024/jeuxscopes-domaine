import type { MetadataRoute } from 'next'
import { absoluteUrl, brand, routes } from '@/lib/brand'
import { guides } from '@/lib/guides'

type StaticPage = {
  path: string
  priority: number
  alternates?: { languages: Record<string, string> }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUpdated = new Date(brand.updatedAt)
  const homeLanguages = {
    en: absoluteUrl(routes.home),
    fr: absoluteUrl(routes.frHome),
    'x-default': absoluteUrl(routes.home),
  }

  const staticPages: StaticPage[] = [
    { path: routes.home, priority: 1, alternates: { languages: homeLanguages } },
    { path: routes.frHome, priority: 0.8, alternates: { languages: homeLanguages } },
    { path: routes.about, priority: 0.8 },
    { path: routes.useCases, priority: 0.7 },
    { path: routes.faq, priority: 0.8 },
    { path: routes.guides, priority: 0.7 },
    { path: routes.glossary, priority: 0.6 },
  ]

  return [
    ...staticPages.map((page) => ({
      url: absoluteUrl(page.path),
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: page.priority,
      ...(page.alternates ? { alternates: page.alternates } : {}),
    })),
    ...guides.map((guide) => ({
      url: absoluteUrl(routes.guide(guide.slug)),
      lastModified: new Date(guide.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
