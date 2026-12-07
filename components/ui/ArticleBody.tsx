import Link from 'next/link'
import type { ReactNode } from 'react'

/**
 * Renders the lightweight markdown used in article bodies.
 * Blocks are separated by a blank line. Supported:
 *   ## Heading          -> h2
 *   - item / • item     -> bulleted list (one item per line)
 *   ![alt](src)         -> image
 *   _caption_           -> image caption / italic note
 *   **bold** text       -> a paragraph that is only bold renders as a sub-heading (legacy behaviour)
 * Inline: **bold**, [text](url). Single line breaks inside a paragraph are kept.
 */

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = []
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g
  let last = 0
  let match: RegExpExecArray | null
  let i = 0
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index))
    const token = match[0]
    const key = `${keyPrefix}-${i++}`
    if (token.startsWith('**')) {
      nodes.push(<strong key={key} className="font-bold text-misf-blue-dark">{token.slice(2, -2)}</strong>)
    } else {
      const [, label, href] = token.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/) || []
      const className = 'text-misf-blue underline underline-offset-2 hover:text-misf-blue-dark'
      nodes.push(
        href.startsWith('/') ? (
          <Link key={key} href={href} className={className}>{label}</Link>
        ) : (
          <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={className}>{label}</a>
        ),
      )
    }
    last = match.index + token.length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

export default function ArticleBody({ body }: { body: string }) {
  const blocks = body.split(/\n\s*\n/).map((block) => block.trim()).filter(Boolean)

  return (
    <div>
      {blocks.map((block, i) => {
        const key = `b${i}`

        if (block.startsWith('## ')) {
          return (
            <h2 key={key} className="font-display font-black text-xl sm:text-2xl uppercase text-misf-blue-dark mt-10 mb-4">
              {block.slice(3)}
            </h2>
          )
        }

        const image = block.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/)
        if (image) {
          return (
            <figure key={key} className="my-8">
              <img src={image[2]} alt={image[1]} loading="lazy" className="w-full h-auto rounded-lg" />
            </figure>
          )
        }

        if (/^_[^_].*_$/.test(block) && !block.includes('\n')) {
          return (
            <p key={key} className="-mt-5 mb-8 text-sm text-gray-500 italic">{renderInline(block.slice(1, -1), key)}</p>
          )
        }

        const lines = block.split('\n')
        if (lines.every((line) => /^\s*(-|•|●)\s+/.test(line))) {
          return (
            <ul key={key} className="mb-6 space-y-2 list-disc pl-6 text-gray-700 leading-relaxed text-base sm:text-lg">
              {lines.map((line, j) => (
                <li key={j}>{renderInline(line.replace(/^\s*(-|•|●)\s+/, ''), `${key}-${j}`)}</li>
              ))}
            </ul>
          )
        }

        if (/^\*\*[^*]+\*\*$/.test(block)) {
          return (
            <p key={key} className="font-display font-bold text-lg uppercase text-misf-blue-dark mb-3">
              {block.slice(2, -2)}
            </p>
          )
        }

        return (
          <p key={key} className="mb-5 text-gray-700 leading-relaxed text-base sm:text-lg whitespace-pre-line">
            {renderInline(block, key)}
          </p>
        )
      })}
    </div>
  )
}
