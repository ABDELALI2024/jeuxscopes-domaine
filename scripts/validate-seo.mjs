// Validates metadata, canonical URLs, JSON-LD, hreflang, internal links, and
// the machine-readable files (robots.txt, sitemap.xml, llms.txt) against a
// running server. Usage: BASE_URL=http://localhost:3100 node scripts/validate-seo.mjs

const BASE = (process.env.BASE_URL || 'http://localhost:3100').replace(/\/$/, '')
const ORIGIN = 'https://jeuxscopes.com'
const EMAIL = 'abdelali.domains@gmail.com'

const pages = [
  { path: '/', lang: 'en', titleIncludes: 'JeuxScopes.com', types: ['WebSite', 'WebPage', 'Product', 'Brand', 'FAQPage', 'Organization'] },
  { path: '/fr', lang: 'fr', titleIncludes: 'JeuxScopes.com', types: ['WebSite', 'WebPage', 'Product', 'FAQPage'] },
  { path: '/about', lang: 'en', types: ['AboutPage', 'BreadcrumbList', 'Brand'] },
  { path: '/use-cases', lang: 'en', types: ['ItemList', 'BreadcrumbList'] },
  { path: '/faq', lang: 'en', types: ['FAQPage', 'BreadcrumbList'] },
  { path: '/guides', lang: 'en', types: ['CollectionPage', 'ItemList', 'BreadcrumbList'] },
  { path: '/guides/choosing-a-gaming-domain-name', lang: 'en', types: ['Article', 'FAQPage', 'BreadcrumbList'] },
  { path: '/guides/premium-domain-vs-new-registration', lang: 'en', types: ['Article', 'FAQPage', 'BreadcrumbList'] },
  { path: '/guides/french-gaming-market-naming', lang: 'en', types: ['Article', 'FAQPage', 'BreadcrumbList'] },
  { path: '/gaming-domain-glossary', lang: 'en', types: ['DefinedTermSet', 'BreadcrumbList'] },
]

const failures = []
const warnings = []
const check = (condition, message) => {
  if (!condition) failures.push(message)
}
const warn = (condition, message) => {
  if (!condition) warnings.push(message)
}

const decodeHtml = (value) =>
  value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')

function parseTags(html, tag) {
  const rawTags = html.match(new RegExp(`<${tag}\\b[^>]*>`, 'g')) || []
  return rawTags.map((raw) => {
    const attrs = {}
    // React may serialize attributes such as hrefLang with mixed case; HTML attribute names are case-insensitive.
    for (const match of raw.matchAll(/([a-zA-Z][a-zA-Z0-9:-]*)="([^"]*)"/g)) {
      attrs[match[1].toLowerCase()] = decodeHtml(match[2])
    }
    return attrs
  })
}

const canonicalFor = (path) => (path === '/' ? ORIGIN : `${ORIGIN}${path}`)

const FORBIDDEN_KEYS = ['aggregateRating', 'review', 'reviews', 'ratingValue', 'award', 'awards', 'price', 'priceCurrency']

function walkJson(value, onKey) {
  if (Array.isArray(value)) {
    value.forEach((item) => walkJson(item, onKey))
  } else if (value && typeof value === 'object') {
    for (const [key, nested] of Object.entries(value)) {
      onKey(key, nested)
      walkJson(nested, onKey)
    }
  }
}

async function get(path) {
  const response = await fetch(`${BASE}${path}`, { redirect: 'manual' })
  const text = await response.text()
  return { response, text }
}

const internalLinks = new Set()
const titles = new Map()
const descriptions = new Map()

async function main() {
  console.log(`Validating ${BASE}\n`)

  // 1. Pages: status, metadata, canonical, JSON-LD, hreflang, links.
  for (const page of pages) {
    const { response, text } = await get(page.path)
    const label = page.path
    check(response.status === 200, `${label}: expected 200, got ${response.status}`)

    const htmlTag = text.match(/<html[^>]*lang="([^"]+)"/)
    check(htmlTag && htmlTag[1] === page.lang, `${label}: <html lang> should be "${page.lang}" (got "${htmlTag?.[1]}")`)

    const titleMatch = text.match(/<title>([^<]*)<\/title>/)
    const title = titleMatch ? decodeHtml(titleMatch[1]) : ''
    check(title.length > 0, `${label}: missing <title>`)
    if (page.titleIncludes) {
      check(title.includes(page.titleIncludes), `${label}: title should include "${page.titleIncludes}"`)
    }
    warn(title.length <= 70, `${label}: title is ${title.length} chars (>70): ${title}`)
    if (titles.has(title)) failures.push(`${label}: duplicate title with ${titles.get(title)}`)
    titles.set(title, label)

    const metas = parseTags(text, 'meta')
    const descriptionMeta = metas.find((meta) => meta.name === 'description')
    const description = descriptionMeta?.content || ''
    check(description.length > 0, `${label}: missing meta description`)
    warn(description.length >= 70 && description.length <= 170, `${label}: description length ${description.length}`)
    if (descriptions.has(description)) failures.push(`${label}: duplicate description with ${descriptions.get(description)}`)
    descriptions.set(description, label)

    const links = parseTags(text, 'link')
    const canonical = links.find((link) => link.rel === 'canonical')?.href
    const expectedCanonical = canonicalFor(page.path)
    check(canonical === expectedCanonical, `${label}: canonical should be ${expectedCanonical} (got ${canonical})`)

    const alternates = links.filter((link) => link.rel === 'alternate' && link.hreflang)
    if (page.path === '/' || page.path === '/fr') {
      const map = Object.fromEntries(alternates.map((link) => [link.hreflang, link.href]))
      check(map.en === ORIGIN, `${label}: missing hreflang en -> ${ORIGIN}`)
      check(map.fr === `${ORIGIN}/fr`, `${label}: missing hreflang fr -> ${ORIGIN}/fr`)
      check(map['x-default'] === ORIGIN, `${label}: missing hreflang x-default -> ${ORIGIN}`)
    } else {
      check(alternates.length === 0, `${label}: unexpected hreflang alternates on a page with no translated equivalent`)
    }

    const ogUrl = metas.find((meta) => meta.property === 'og:url')?.content
    check(ogUrl === expectedCanonical, `${label}: og:url should equal canonical`)
    check(metas.some((meta) => meta.property === 'og:title' && meta.content), `${label}: missing og:title`)
    check(metas.some((meta) => meta.name === 'twitter:card'), `${label}: missing twitter:card`)

    // JSON-LD
    const scripts = [...text.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    check(scripts.length > 0, `${label}: no JSON-LD found`)
    const types = new Set()
    for (const [, raw] of scripts) {
      let data
      try {
        data = JSON.parse(raw)
      } catch (error) {
        failures.push(`${label}: invalid JSON-LD (${error.message})`)
        continue
      }
      check(data['@context'] === 'https://schema.org', `${label}: JSON-LD @context should be https://schema.org`)
      check(Array.isArray(data['@graph']) && data['@graph'].length > 0, `${label}: JSON-LD should use @graph`)
      walkJson(data, (key, value) => {
        if (FORBIDDEN_KEYS.includes(key)) failures.push(`${label}: forbidden claim key "${key}" in JSON-LD`)
        if (key === '@id' && typeof value === 'string' && value.startsWith('http') && !value.startsWith(`${ORIGIN}/`)) {
          failures.push(`${label}: @id outside site origin: ${value}`)
        }
        if (key === 'sameAs') failures.push(`${label}: sameAs present without verified profiles`)
      })
      for (const node of data['@graph'] || []) {
        if (node['@type']) types.add(node['@type'])
        check(Boolean(node['@id']), `${label}: JSON-LD node without @id (${node['@type']})`)
      }
    }
    for (const expectedType of page.types) {
      check(types.has(expectedType), `${label}: JSON-LD missing node type ${expectedType}`)
    }
    check(text.includes('"availability":"https://schema.org/InStock"') || page.path === '/monitoring', `${label}: Offer availability missing`)

    // Internal links
    const hrefs = parseTags(text, 'a').map((anchor) => anchor.href).filter(Boolean)
    check(hrefs.some((href) => href.startsWith('mailto:')), `${label}: no mailto link found`)
    for (const href of hrefs) {
      if (href.startsWith('mailto:')) {
        check(href.startsWith(`mailto:${EMAIL}`), `${label}: unexpected mailto ${href}`)
        continue
      }
      if (href.startsWith('/') && !href.startsWith('//')) {
        const path = href.split('#')[0] || '/'
        if (!path.startsWith('/_next/')) internalLinks.add(path)
      } else if (href.startsWith(ORIGIN)) {
        const path = href.slice(ORIGIN.length).split('#')[0] || '/'
        internalLinks.add(path)
      } else if (href.startsWith('http')) {
        failures.push(`${label}: external link found (${href}) — none are expected or verified`)
      }
    }

    // lang attribute on cross-language links
    if (page.path === '/fr') {
      const crossLinks = parseTags(text, 'a').filter((anchor) => anchor.href === '/guides' || anchor.href === '/about')
      check(crossLinks.length > 0, '/fr: expected links to English resources')
      check(crossLinks.every((anchor) => anchor.hreflang === 'en'), '/fr: links to English pages should carry hreflang="en"')
    }

    console.log(`  ✓ ${label}  (${title.length} char title, ${description.length} char description, ${scripts.length} JSON-LD block)`)
  }

  // 2. Internal links resolve.
  for (const path of [...internalLinks].sort()) {
    const { response } = await get(path)
    check(response.status === 200, `internal link ${path} returned ${response.status}`)
  }
  console.log(`  ✓ internal links checked: ${internalLinks.size}`)

  // 3. 404 handling.
  const notFound = await get('/this-page-does-not-exist-404')
  check(notFound.response.status === 404, `404 page returned ${notFound.response.status}`)
  check(notFound.text.includes('noindex'), '404 page should be noindex')
  console.log('  ✓ 404 status and noindex')

  // 4. robots.txt
  const robots = await get('/robots.txt')
  check(robots.response.status === 200, 'robots.txt should return 200')
  check(robots.text.includes(`Sitemap: ${ORIGIN}/sitemap.xml`), 'robots.txt missing sitemap declaration')
  check(robots.text.includes('Disallow: /monitoring'), 'robots.txt should disallow /monitoring')
  for (const agent of ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended']) {
    check(robots.text.includes(`User-Agent: ${agent}`), `robots.txt missing rule for ${agent}`)
  }
  check(!robots.text.includes('Disallow: /\n') && !/Disallow: \/\s*$/.test(robots.text), 'robots.txt must not block the whole site')
  console.log('  ✓ robots.txt')

  // 5. sitemap.xml
  const sitemap = await get('/sitemap.xml')
  check(sitemap.response.status === 200, 'sitemap.xml should return 200')
  const locs = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
  check(locs.length === pages.length, `sitemap has ${locs.length} URLs, expected ${pages.length}`)
  for (const page of pages) {
    check(locs.includes(canonicalFor(page.path)), `sitemap missing ${page.path}`)
  }
  check(!sitemap.text.includes('/monitoring'), 'sitemap must not include /monitoring')
  check(/hreflang="en"/.test(sitemap.text) && /hreflang="fr"/.test(sitemap.text), 'sitemap missing hreflang alternates')
  for (const loc of locs) {
    const { response } = await get(loc.replace(ORIGIN, ''))
    check(response.status === 200, `sitemap URL ${loc} returned ${response.status}`)
  }
  console.log(`  ✓ sitemap.xml (${locs.length} URLs, all 200)`)

  // 6. llms.txt and llms-full.txt
  const llms = await get('/llms.txt')
  check(llms.response.status === 200, 'llms.txt should return 200')
  check((llms.response.headers.get('content-type') || '').includes('text/plain'), 'llms.txt content-type should be text/plain')
  for (const needle of ['# JeuxScopes.com', '## Key facts', '## Official pages', '## Core topics', '## Frequently asked questions', '## Contact', EMAIL, `${ORIGIN}/guides/choosing-a-gaming-domain-name`, `${ORIGIN}/fr`]) {
    check(llms.text.includes(needle), `llms.txt missing: ${needle}`)
  }
  check(!llms.text.includes('undefined'), 'llms.txt contains "undefined"')

  const llmsFull = await get('/llms-full.txt')
  check(llmsFull.response.status === 200, 'llms-full.txt should return 200')
  for (const needle of ['## Guides', '## Gaming domain glossary', '## Frequently asked questions (English)', '## Questions fréquentes (français)']) {
    check(llmsFull.text.includes(needle), `llms-full.txt missing: ${needle}`)
  }
  console.log('  ✓ llms.txt and llms-full.txt')

  // 7. Monitoring workspace is present but not indexable.
  const monitoring = await get('/monitoring')
  check(monitoring.response.status === 200, `/monitoring returned ${monitoring.response.status}`)
  check(monitoring.text.includes('name="robots" content="noindex'), '/monitoring should be noindex')
  check(monitoring.text.includes('Not yet tested'), '/monitoring should show placeholder statuses')
  console.log('  ✓ /monitoring is noindex with placeholder-only data')

  // 8. Security headers on the HTML response.
  const home = await fetch(`${BASE}/`)
  check(home.headers.get('x-content-type-options') === 'nosniff', 'missing X-Content-Type-Options')
  check(home.headers.get('referrer-policy') === 'strict-origin-when-cross-origin', 'missing Referrer-Policy')
  check(Boolean(home.headers.get('strict-transport-security')), 'missing Strict-Transport-Security')
  console.log('  ✓ security headers')

  console.log('\nWarnings:')
  if (warnings.length === 0) console.log('  none')
  for (const item of warnings) console.log(`  ! ${item}`)

  if (failures.length > 0) {
    console.error('\nFailures:')
    for (const item of failures) console.error(`  ✗ ${item}`)
    process.exit(1)
  }
  console.log('\nAll checks passed.')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
