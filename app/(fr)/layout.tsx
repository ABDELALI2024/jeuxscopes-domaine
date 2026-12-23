import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import '../globals.css'
import { Ga4Analytics } from '@/components/third-party-analytics'
import { brand } from '@/lib/brand'
import { fontClassNames } from '@/lib/fonts'
import { getSiteVerification, siteImage } from '@/lib/seo'

const defaultTitle = 'JeuxScopes.com – Nom de domaine gaming premium à acquérir'
const defaultDescription =
  'Nom de domaine .com premium proposé à l’acquisition par son propriétaire : JeuxScopes.com est pensé pour des projets de jeu et de divertissement interactif.'

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: { absolute: defaultTitle },
  description: defaultDescription,
  applicationName: brand.name,
  category: 'Noms de domaine',
  publisher: brand.name,
  openGraph: {
    type: 'website',
    url: `${brand.url}/fr`,
    siteName: brand.name,
    locale: 'fr_FR',
    title: defaultTitle,
    description: defaultDescription,
    images: [{ url: siteImage.url, width: siteImage.width, height: siteImage.height, alt: siteImage.alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: defaultDescription,
    images: [{ url: siteImage.url, alt: siteImage.alt }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: getSiteVerification(),
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#080b16',
  width: 'device-width',
  initialScale: 1,
}

export default function FrRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${fontClassNames} bg-background`}>
      <body className="antialiased">
        {children}
        <Analytics />
        <Ga4Analytics />
      </body>
    </html>
  )
}
