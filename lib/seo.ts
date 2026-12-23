import type { Metadata } from 'next'
import { absoluteUrl, brand, type BrandLocale } from './brand'

export const siteImage = {
  url: '/jeuxscopes-hero.png',
  width: 1536,
  height: 1024,
  alt: 'A luminous glass portal opening onto a field of distant lights',
}

type PageMetadataInput = {
  title: string
  description: string
  path: string
  /** Full <title> override, used when the page title should not get the " | JeuxScopes.com" suffix. */
  absoluteTitle?: string
  locale?: BrandLocale
  /** Map of hreflang code -> site path. Only pass genuine language equivalents. */
  languages?: Record<string, string>
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  noindex?: boolean
  image?: typeof siteImage
}

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  locale = 'en',
  languages,
  type = 'website',
  publishedTime,
  modifiedTime,
  noindex = false,
  image = siteImage,
}: PageMetadataInput): Metadata {
  const fullTitle = absoluteTitle ?? `${title} | ${brand.name}`
  const canonical = absoluteUrl(path)
  const ogLocale = locale === 'fr' ? 'fr_FR' : 'en_US'

  const openGraph: Metadata['openGraph'] =
    type === 'article'
      ? {
          type: 'article',
          title: fullTitle,
          description,
          url: canonical,
          siteName: brand.name,
          locale: ogLocale,
          images: [image],
          publishedTime,
          modifiedTime,
        }
      : {
          type: 'website',
          title: fullTitle,
          description,
          url: canonical,
          siteName: brand.name,
          locale: ogLocale,
          images: [image],
        }

  const indexable = !noindex

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical,
      ...(languages
        ? {
            languages: Object.fromEntries(
              Object.entries(languages).map(([hrefLang, href]) => [hrefLang, absoluteUrl(href)]),
            ),
          }
        : {}),
    },
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
    robots: {
      index: indexable,
      follow: indexable,
      googleBot: {
        index: indexable,
        follow: indexable,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  }
}

// Verification tokens are optional; when the corresponding environment
// variables are set, the meta tags are emitted for Search Console and Bing.
export function getSiteVerification(): Metadata['verification'] {
  const google = process.env.GOOGLE_SITE_VERIFICATION
  const bing = process.env.BING_SITE_VERIFICATION
  if (!google && !bing) return undefined
  return {
    ...(google ? { google } : {}),
    ...(bing ? { other: { 'msvalidate.01': bing } } : {}),
  }
}
