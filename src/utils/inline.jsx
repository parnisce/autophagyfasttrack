import { Link } from 'react-router-dom'

const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g

// Turns "text [label](/path) more" into React nodes. Internal paths use <Link>.
export function renderInline(text) {
  const nodes = []
  let last = 0
  let match
  LINK_RE.lastIndex = 0
  while ((match = LINK_RE.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index))
    const [, label, href] = match
    const key = `${match.index}-${href}`
    if (href.startsWith('/')) {
      nodes.push(
        <Link key={key} to={href}>
          {label}
        </Link>,
      )
    } else if (href.startsWith('mailto:')) {
      nodes.push(
        <a key={key} href={href}>
          {label}
        </a>,
      )
    } else {
      nodes.push(
        <a key={key} href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>,
      )
    }
    last = match.index + match[0].length
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}
