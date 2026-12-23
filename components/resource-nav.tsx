import Link from 'next/link'
import { routes } from '@/lib/brand'

const sectionLinks = [
  { href: routes.about, label: 'About' },
  { href: routes.useCases, label: 'Use cases' },
  { href: routes.guides, label: 'Guides' },
  { href: routes.glossary, label: 'Glossary' },
  { href: routes.faq, label: 'FAQ' },
  { href: routes.frHome, label: 'Français', hrefLang: 'fr' },
]

export function ResourceNav({ current }: { current?: string }) {
  return (
    <nav className="section-nav" aria-label="Site sections">
      <div className="wrap section-nav__inner">
        {sectionLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            hrefLang={link.hrefLang}
            aria-current={current === link.href ? 'page' : undefined}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
