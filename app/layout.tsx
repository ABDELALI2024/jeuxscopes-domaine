import type { Metadata, Viewport } from 'next'
import './globals.css'

const description =
  'JeuxScopes.com is a memorable premium .com domain for gaming platforms, online games, game discovery, and interactive entertainment. Inquire about acquisition.'

export const metadata: Metadata = {
  metadataBase: new URL('https://jeuxscopes.com'),
  title: 'JeuxScopes.com – Premium Gaming Domain Name for Sale',
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: 'https://jeuxscopes.com/',
    siteName: 'JeuxScopes.com',
    title: 'JeuxScopes.com – Premium Gaming Domain Name for Sale',
    description,
    images: [{ url: '/jeuxscopes-hero.png', width: 1536, height: 1024, alt: 'A luminous portal suggesting a world of games' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JeuxScopes.com – Premium Gaming Domain Name for Sale',
    description,
    images: [{ url: '/jeuxscopes-hero.png', alt: 'A luminous portal suggesting a world of games' }],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#080b16',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="antialiased">{children}</body>
    </html>
  )
}
