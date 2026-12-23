import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import '../globals.css'
import { Ga4Analytics } from '@/components/third-party-analytics'
import { brand } from '@/lib/brand'
import { fontClassNames } from '@/lib/fonts'
import { getSiteVerification, siteImage } from '@/lib/seo'

const defaultTitle = 'JeuxScopes.com – Premium Gaming Domain Name for Sale'
const defaultDescription =
  'JeuxScopes.com is a premium .com domain name for gaming platforms, game discovery, and interactive entertainment. Offered for acquisition by its owner.'

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: { absolute: defaultTitle },
  description: defaultDescription,
  applicationName: brand.name,
  category: 'Domain names',
  publisher: brand.name,
  openGraph: {
    type: 'website',
    url: `${brand.url}/`,
    siteName: brand.name,
    locale: 'en_US',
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

export default function EnRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fontClassNames} bg-background`}>
      <body className="antialiased">
        {children}
        <Analytics />
        <Ga4Analytics />
      </body>
    </html>
  )
}
