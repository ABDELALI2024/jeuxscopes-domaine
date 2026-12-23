import type { ContentBlock } from '@/lib/guides'
import { RichText } from './rich-text'

export function ArticleBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2 key={index} id={block.id}>
                {block.text}
              </h2>
            )
          case 'h3':
            return (
              <h3 key={index} id={block.id}>
                {block.text}
              </h3>
            )
          case 'p':
            return (
              <p key={index}>
                <RichText text={block.text} />
              </p>
            )
          case 'ul':
            return (
              <ul key={index}>
                {block.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol key={index}>
                {block.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ol>
            )
          case 'table':
            return (
              <figure key={index} className="prose-figure">
                <div className="prose-table-scroll">
                  <table>
                    <thead>
                      <tr>
                        {block.head.map((heading) => (
                          <th key={heading} scope="col">
                            {heading}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                          {row.map((cell, cellIndex) =>
                            cellIndex === 0 ? (
                              <th key={cellIndex} scope="row">
                                {cell}
                              </th>
                            ) : (
                              <td key={cellIndex}>{cell}</td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {block.caption ? <figcaption>{block.caption}</figcaption> : null}
              </figure>
            )
          case 'callout':
            return (
              <aside key={index} className="prose-callout">
                <p className="prose-callout__title">{block.title}</p>
                <p>
                  <RichText text={block.text} />
                </p>
              </aside>
            )
        }
      })}
    </>
  )
}
