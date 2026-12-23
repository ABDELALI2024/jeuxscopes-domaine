import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { inquiryHref, routes } from '@/lib/brand'
import { Wordmark } from './wordmark'

export function ContentHeader() {
  return (
    <header className="site-header wrap">
      <Wordmark />
      <nav className="header-nav" aria-label="Main navigation">
        <Link href={routes.guides}>Guides</Link>
        <Link href={routes.faq}>FAQ</Link>
        <Link href={routes.about}>About</Link>
        <a className="header-nav__contact" href={inquiryHref}>
          Contact owner <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}
