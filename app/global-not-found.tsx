import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { routes } from '@/lib/brand'
import { fontClassNames } from '@/lib/fonts'

export const metadata: Metadata = {
  title: 'Page not found | JeuxScopes.com',
  description: 'The page you requested could not be found on JeuxScopes.com.',
}

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${fontClassNames} bg-background`}>
      <body className="antialiased">
        <main className="wrap notfound">
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" /> ERROR 404
          </p>
          <h1>This page is out of scope.</h1>
          <p className="notfound__lead">
            The page you requested could not be found. JeuxScopes.com is the official domain profile for the
            JeuxScopes.com domain name, which is offered for acquisition by its owner.
          </p>
          <div className="hero__actions">
            <Link className="button button--primary" href={routes.home}>
              Back to JeuxScopes.com <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="text-link" href={routes.faq}>
              Read the FAQ <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </main>
      </body>
    </html>
  )
}
