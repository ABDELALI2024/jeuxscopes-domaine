import Image from 'next/image'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Gamepad2,
  Globe2,
  Layers3,
  Mail,
  Sparkles,
} from 'lucide-react'

const inquiryLink = 'mailto:abdelali.domains@gmail.com?subject=JeuxScopes.com%20Acquisition%20Inquiry'
const contactEmail = 'abdelali.domains@gmail.com'

const applications = [
  'Online gaming platforms',
  'Browser-based gaming portals',
  'Game discovery and recommendations',
  'Gaming news and media',
  'Player communities',
  'Casual and social gaming',
  'Game studios and publishers',
  'Interactive entertainment',
  'French-language gaming experiences',
]

const reasons = [
  ['Memorable by design', 'A distinctive, brandable name built to stay with an audience.'],
  ['Gaming, understood', '“Jeux” means games in French, creating an immediate connection to play.'],
  ['Room to explore', '“Scopes” evokes discovery and a wider view of the gaming universe.'],
  ['Made to travel', 'A .com address supports an international brand strategy.'],
  ['Flexible positioning', 'A natural fit across platforms, media, communities, and entertainment.'],
  ['Built for the long view', 'A clear identity with room for a brand to grow over time.'],
]

const buyers = [
  'Gaming entrepreneurs and founders',
  'Online gaming companies',
  'Browser game platforms',
  'Studios and publishers',
  'Gaming media companies',
  'Game discovery startups',
  'Interactive entertainment businesses',
  'Digital asset investors',
]

const faqs = [
  {
    question: 'What is JeuxScopes.com?',
    answer: 'JeuxScopes.com is a .com domain name available for acquisition, suitable for potential gaming, online entertainment, and game discovery projects.',
  },
  {
    question: 'Is JeuxScopes.com for sale?',
    answer: 'Yes. The domain is available for acquisition. Contact the owner to discuss the terms.',
  },
  {
    question: 'Who could use JeuxScopes.com?',
    answer: 'Gaming startups, game studios, online gaming platforms, gaming media companies, and interactive entertainment brands could use the domain.',
  },
  {
    question: 'Does the sale include a website or gaming platform?',
    answer: 'The offer concerns the domain name only unless additional assets are explicitly agreed upon.',
  },
  {
    question: 'How can I acquire JeuxScopes.com?',
    answer: 'Contact the owner at abdelali.domains@gmail.com to discuss the acquisition.',
  },
]

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="section-label flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
      <span className="section-label__line" aria-hidden="true" />
      {children}
    </p>
  )
}

function AcquisitionLink({ children, secondary = false }: { children: React.ReactNode; secondary?: boolean }) {
  return (
    <a className={secondary ? 'button button--secondary' : 'button button--primary'} href={inquiryLink}>
      {children}
      {secondary ? <ArrowUpRight aria-hidden="true" size={16} /> : <ArrowRight aria-hidden="true" size={16} />}
    </a>
  )
}

export function JeuxScopesLanding() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'JeuxScopes.com',
    url: 'https://jeuxscopes.com/',
    description:
      'JeuxScopes.com is a .com domain name available for acquisition, suited to potential gaming, online games, game discovery, and interactive entertainment projects.',
    inLanguage: 'en',
  }

  return (
    <main className="site-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className="ambient ambient--top" aria-hidden="true" />
      <header className="site-header wrap">
        <a className="wordmark" href="#top" aria-label="JeuxScopes.com home">
          <span className="wordmark__mark"><Compass size={19} strokeWidth={1.8} aria-hidden="true" /></span>
          <span>JEUXSCOPES<span className="wordmark__dot">.COM</span></span>
        </a>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#potential">Potential</a>
          <a href="#acquisition">Process</a>
          <a className="header-nav__contact" href={inquiryLink}>Contact owner <ArrowUpRight size={14} aria-hidden="true" /></a>
        </nav>
      </header>

      <section className="hero wrap" id="top" aria-labelledby="hero-title">
        <div className="hero__copy">
          <p className="eyebrow"><span className="status-dot" /> PREMIUM DOMAIN · AVAILABLE FOR ACQUISITION</p>
          <p className="hero__domain">JEUXSCOPES<span>.COM</span></p>
          <p className="hero__tagline">Explore the World of Games.</p>
          <h1 id="hero-title">A Powerful Digital Identity for the Gaming World.</h1>
          <p className="hero__description">A memorable .com domain for the next generation of gaming platforms, game discovery experiences, and interactive entertainment brands.</p>
          <div className="hero__actions">
            <AcquisitionLink>Acquire This Domain</AcquisitionLink>
            <a className="text-link" href={inquiryLink}>Discuss Acquisition <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <p className="hero__note"><Check size={14} aria-hidden="true" /> Domain name only. No operating business or other assets are represented.</p>
        </div>
        <div className="hero-art">
          <Image src="/jeuxscopes-hero.png" alt="A luminous glass portal opening onto a field of distant lights" fill priority sizes="(max-width: 800px) 100vw, 50vw" className="hero-art__image" />
          <div className="hero-art__veil" aria-hidden="true" />
          <div className="hero-art__caption"><span>DISCOVER WHAT’S NEXT</span><ArrowDownRight size={16} aria-hidden="true" /></div>
          <div className="hero-art__frame" aria-hidden="true" />
        </div>
        <div className="hero__bottomline"><span>AN ADDRESS WITH ROOM TO PLAY</span><span>01 — 05</span></div>
      </section>

      <section className="intro-band" aria-label="Domain overview">
        <div className="wrap intro-band__inner">
          <Sparkles size={20} aria-hidden="true" />
          <p>One distinctive name. A whole universe of possible directions.</p>
          <a href="#meaning">Explore the name <ArrowDownRight size={15} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="section wrap meaning-section" id="meaning">
        <div className="section-heading">
          <SectionLabel>The name</SectionLabel>
          <h2>Rooted in games.<br /><span>Open to possibility.</span></h2>
        </div>
        <div className="meaning-grid">
          <article className="meaning-card meaning-card--feature">
            <span className="meaning-card__index">01 / THE ORIGIN</span>
            <div className="meaning-card__glyph" aria-hidden="true">J</div>
            <h3>Jeux</h3>
            <p>“Jeux” means <em>games</em> in French—a natural connection to play and an invitation to French-speaking audiences.</p>
          </article>
          <article className="meaning-card">
            <span className="meaning-card__index">02 / THE OUTLOOK</span>
            <div className="meaning-card__icon"><Compass size={20} aria-hidden="true" /></div>
            <h3>Scopes</h3>
            <p>Suggests exploration, discovery, and a broad view of everything the gaming universe can hold.</p>
          </article>
          <article className="meaning-card">
            <span className="meaning-card__index">03 / THE ADDRESS</span>
            <div className="meaning-card__icon"><Globe2 size={20} aria-hidden="true" /></div>
            <h3>.com</h3>
            <p>A familiar, globally recognized extension for an international brand strategy.</p>
          </article>
        </div>
      </section>

      <section className="section potential-section" id="potential">
        <div className="wrap potential-layout">
          <div className="potential-intro">
            <SectionLabel>Room to build</SectionLabel>
            <h2>One name.<br /><span>Many ways to play.</span></h2>
            <p>JeuxScopes.com could suit a wide range of future gaming and entertainment concepts. These are possible applications—not existing services or assets included with the domain.</p>
            <a href={inquiryLink} className="text-link">Talk through the possibilities <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <ul className="application-list" aria-label="Potential applications">
            {applications.map((application, index) => (
              <li key={application}><span className="application-list__number">0{index + 1}</span><span>{application}</span><ArrowUpRight size={15} aria-hidden="true" /></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section wrap reasons-section">
        <div className="section-heading section-heading--split">
          <div><SectionLabel>Why JeuxScopes.com</SectionLabel><h2>A brand with<br /><span>space to grow.</span></h2></div>
          <p>A versatile gaming .com domain with a clear point of view—ready for its next chapter to be written by the right team.</p>
        </div>
        <div className="reasons-grid">
          {reasons.map(([title, description], index) => (
            <article className="reason" key={title}>
              <span className="reason__icon">{index === 0 ? <Sparkles size={18} aria-hidden="true" /> : index === 1 ? <Gamepad2 size={18} aria-hidden="true" /> : index === 2 ? <Compass size={18} aria-hidden="true" /> : index === 3 ? <Globe2 size={18} aria-hidden="true" /> : index === 4 ? <Layers3 size={18} aria-hidden="true" /> : <ArrowUpRight size={18} aria-hidden="true" />}</span>
              <h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="audience-section">
        <div className="wrap audience-layout">
          <div><SectionLabel>Who it’s for</SectionLabel><h2>For the people<br />building what’s next.</h2><p className="audience-intro">A considered acquisition for decision-makers shaping the next generation of gaming and interactive entertainment.</p></div>
          <ul className="buyer-list">{buyers.map((buyer) => <li key={buyer}><Check size={15} aria-hidden="true" />{buyer}</li>)}</ul>
        </div>
      </section>

      <section className="section wrap process-section" id="acquisition">
        <div className="process-heading"><SectionLabel>Acquisition process</SectionLabel><h2>Clear, direct, <span>secure.</span></h2><p>Start a conversation with the owner. Terms and transfer details are discussed directly.</p></div>
        <ol className="process-list">
          <li><span>01</span><div><h3>Make contact</h3><p>Send an acquisition inquiry to the domain owner.</p></div></li>
          <li><span>02</span><div><h3>Discuss terms</h3><p>Talk through the acquisition terms directly.</p></div></li>
          <li><span>03</span><div><h3>Agree details</h3><p>Confirm the transaction details together.</p></div></li>
          <li><span>04</span><div><h3>Transfer securely</h3><p>Complete the domain transfer securely.</p></div></li>
        </ol>
      </section>

      <section className="faq-section" id="faq">
        <div className="wrap faq-layout">
          <div><SectionLabel>Good to know</SectionLabel><h2>Questions, <span>answered.</span></h2><p>Everything you need to know to start a conversation about JeuxScopes.com.</p><a className="faq-contact" href={inquiryLink}><Mail size={16} aria-hidden="true" />{contactEmail}<ArrowUpRight size={14} aria-hidden="true" /></a></div>
          <div className="faq-list">{faqs.map(({ question, answer }) => <details key={question} className="faq-item"><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className="final-cta wrap" aria-labelledby="final-cta-heading">
        <div className="final-cta__glow" aria-hidden="true" />
        <div><SectionLabel>Your next move</SectionLabel><h2 id="final-cta-heading">Make it your <span>world.</span></h2><p>JeuxScopes.com is available for acquisition. Get in touch to discuss the domain.</p></div>
        <AcquisitionLink>Acquire This Domain</AcquisitionLink>
      </section>

      <footer className="site-footer wrap">
        <a className="wordmark" href="#top"><span className="wordmark__mark"><Compass size={19} aria-hidden="true" /></span><span>JEUXSCOPES<span className="wordmark__dot">.COM</span></span></a>
        <p>Explore the World of Games.</p>
        <a href={inquiryLink}>{contactEmail}<ArrowUpRight size={13} aria-hidden="true" /></a>
        <span className="site-footer__copyright">© {new Date().getFullYear()} JeuxScopes.com · Domain name only</span>
      </footer>
    </main>
  )
}
