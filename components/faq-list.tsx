import type { FaqItem } from '@/lib/faqs'

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq-list">
      {items.map(({ id, question, answer }) => (
        <details key={id} id={id} className="faq-item">
          <summary>
            {question}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  )
}
