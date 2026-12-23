import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { brand, inquiryHref, inquiryHrefFr, routes, type BrandLocale } from '@/lib/brand'
import { Wordmark } from './wordmark'

type FooterLink = { href: string; label: string; hrefLang?: string }

const enLinks: FooterLink[] = [
  { href: '/#profile', label: 'Domain profile' },
  { href: routes.useCases, label: 'Use cases' },
  { href: routes.about, label: 'About' },
  { href: routes.guides, label: 'Guides' },
  { href: routes.glossary, label: 'Glossary' },
  { href: routes.faq, label: 'FAQ' },
  { href: routes.frHome, label: 'Français', hrefLang: 'fr' },
]

const frLinks: FooterLink[] = [
  { href: '/fr#profile', label: 'Profil' },
  { href: '/fr#potential', label: 'Applications' },
  { href: '/fr#acquisition', label: 'Acquisition' },
  { href: '/fr#faq', label: 'FAQ' },
  { href: routes.guides, label: 'Guides (en anglais)', hrefLang: 'en' },
  { href: routes.about, label: 'À propos (en anglais)', hrefLang: 'en' },
  { href: routes.home, label: 'English', hrefLang: 'en' },
]

export function SiteFooter({ locale = 'en' }: { locale?: BrandLocale }) {
  const isFr = locale === 'fr'
  const links = isFr ? frLinks : enLinks
  const contactHref = isFr ? inquiryHrefFr : inquiryHref

  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Wordmark href={isFr ? routes.frHome : routes.home} label={isFr ? 'Accueil JeuxScopes.com' : 'JeuxScopes.com home'} />
            <p>{isFr ? 'Explorez le monde du jeu.' : brand.tagline}</p>
          </div>
          <nav className="site-footer__nav" aria-label={isFr ? 'Liens de pied de page' : 'Footer'}>
            {links.map((link) => (
              <Link key={link.href} href={link.href} hrefLang={link.hrefLang}>
                {link.label}
              </Link>
            ))}
          </nav>
          <a className="site-footer__contact" href={contactHref}>
            {brand.contactEmail}
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
        <div className="site-footer__bottom">
          <p>
            © {new Date().getFullYear()} JeuxScopes.com · {isFr ? 'Nom de domaine uniquement' : 'Domain name only'}
          </p>
          <p>
            {isFr
              ? 'Site officiel du nom de domaine JeuxScopes.com'
              : 'Official website for the JeuxScopes.com domain name'}
          </p>
        </div>
      </div>
    </footer>
  )
}
