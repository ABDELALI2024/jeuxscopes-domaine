import Link from 'next/link'
import type { ReactNode } from 'react'

// Renders plain text containing Markdown-style links: [label](/internal-path) or [label](mailto:...).
const LINK_TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)/g

export function RichText({ text }: { text: string }) {
  const nodes: ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null

  LINK_TOKEN.lastIndex = 0
  while ((match = LINK_TOKEN.exec(text)) !== null) {
    const [fullMatch, label, href] = match
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }
    const key = `${match.index}-${label}`
    if (href.startsWith('/')) {
      nodes.push(
        <Link key={key} href={href}>
          {label}
        </Link>,
      )
    } else if (href.startsWith('mailto:')) {
      nodes.push(
        <a key={key} href={href}>
          {label}
        </a>,
      )
    } else if (href.startsWith('https://')) {
      nodes.push(
        <a key={key} href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>,
      )
    } else {
      nodes.push(label)
    }
    lastIndex = match.index + fullMatch.length
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }
  return <>{nodes}</>
}
