export type GlossaryTerm = {
  id: string
  term: string
  definition: string
  context?: string
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: 'domain-name',
    term: 'Domain name',
    definition:
      'A human-readable name that identifies a website or online service, such as jeuxscopes.com. It maps to a numeric internet address so people can reach a site by typing a name instead of numbers.',
  },
  {
    id: 'tld',
    term: 'Top-level domain (TLD)',
    definition:
      'The rightmost part of a domain name, after the final dot. Examples include .com, .fr, and .games. Every domain name ends in a TLD.',
  },
  {
    id: 'dot-com',
    term: '.com',
    definition:
      'The most widely recognized generic top-level domain. The .com registry is operated by Verisign under ICANN oversight, and .com names are registered through accredited registrars.',
  },
  {
    id: 'cctld',
    term: 'Country-code top-level domain (ccTLD)',
    definition:
      'A two-letter TLD associated with a country or territory, such as .fr for France or .ca for Canada. Registration eligibility rules are set by each country’s registry and vary.',
  },
  {
    id: 'new-gtld',
    term: 'New generic top-level domain (new gTLD)',
    definition:
      'A generic TLD introduced in ICANN’s expanded program from 2012 onward, such as .games or .studio. They can make a domain more descriptive, but are generally less familiar to the public than .com.',
  },
  {
    id: 'premium-domain',
    term: 'Premium domain name',
    definition:
      'A domain name that is already registered and offered for resale or acquisition, often because it is short, memorable, descriptive, or in a desirable extension. Price and terms are set by its owner or a marketplace rather than by a standard registration fee.',
  },
  {
    id: 'brandable-domain',
    term: 'Brandable domain name',
    definition:
      'A distinctive, often coined or evocative name that is easy to say, spell, and remember. Brandable names are chosen to support a unique identity rather than to describe a category literally.',
  },
  {
    id: 'exact-match-domain',
    term: 'Exact-match domain (EMD)',
    definition:
      'A domain made up of a literal keyword phrase describing a topic or category. A descriptive domain can make a site’s focus clear to visitors, but search engines do not guarantee higher rankings because of the name alone.',
  },
  {
    id: 'registrar',
    term: 'Domain registrar',
    definition:
      'A company accredited by ICANN (or acting as its reseller) where a domain name is registered, renewed, and managed, and where transfers are initiated.',
  },
  {
    id: 'domain-transfer',
    term: 'Domain transfer',
    definition:
      'Moving management of a domain name from one registrar account to another. A transfer between registrars typically requires the domain to be unlocked and an authorization code from the current registrar, and can take several days to complete.',
  },
  {
    id: 'authorization-code',
    term: 'Authorization code (EPP code)',
    definition:
      'A short code issued by the current registrar that authorizes a domain transfer to another registrar. Sharing it is a normal step in a domain sale, usually once terms and payment arrangements are in place.',
  },
  {
    id: 'domain-escrow',
    term: 'Domain escrow',
    definition:
      'A third-party service that holds funds or the domain during a sale until agreed conditions are met. Escrow is common in domain aftermarket transactions; the specific terms depend on the provider chosen.',
  },
  {
    id: 'whois-rdap',
    term: 'WHOIS and RDAP',
    definition:
      'Systems for looking up domain registration records. WHOIS is the older query protocol and RDAP is its structured successor. Since privacy rules such as GDPR took effect, most registries redact personal contact details from public records.',
  },
  {
    id: 'domain-parking',
    term: 'Domain parking',
    definition:
      'Registering a domain name without building a full website, often displaying a placeholder page, advertisements, or a “domain for sale” notice instead.',
  },
]
