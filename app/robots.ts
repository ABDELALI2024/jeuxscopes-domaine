import type { MetadataRoute } from 'next'
import { brand, routes } from '@/lib/brand'

// Crawler-access preference for this site: legitimate search and AI discovery
// crawlers are welcome to read all public pages. Only the internal monitoring
// workspace is excluded. Adjust this list if the owner's preferences change.
const allowedCrawlers = [
  'Googlebot',
  'Google-Extended',
  'Bingbot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'Applebot',
  'Applebot-Extended',
  'Amazonbot',
  'DuckAssistBot',
  'meta-externalagent',
]

export default function robots(): MetadataRoute.Robots {
  const publicRules = { allow: '/', disallow: [routes.monitoring] }

  return {
    rules: [
      { userAgent: '*', ...publicRules },
      ...allowedCrawlers.map((userAgent) => ({ userAgent, ...publicRules })),
    ],
    sitemap: `${brand.url}/sitemap.xml`,
    host: brand.url,
  }
}
