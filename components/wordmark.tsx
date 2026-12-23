import Link from 'next/link'
import { Compass } from 'lucide-react'

export function Wordmark({ href = '/', label = 'JeuxScopes.com home' }: { href?: string; label?: string }) {
  return (
    <Link className="wordmark" href={href} aria-label={label}>
      <span className="wordmark__mark">
        <Compass size={19} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span>
        JEUXSCOPES<span className="wordmark__dot">.COM</span>
      </span>
    </Link>
  )
}
