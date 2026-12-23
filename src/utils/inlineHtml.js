// Plain-string (no React) renderers used by scripts/prerender.mjs so crawlers that do
// not run JavaScript still receive the page content in the initial HTML.
const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g

export function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

export function inlineToHtml(text) {
  let out = ''
  let last = 0
  let match
  LINK_RE.lastIndex = 0
  while ((match = LINK_RE.exec(text)) !== null) {
    out += esc(text.slice(last, match.index))
    const [, label, href] = match
    const external = /^https?:/.test(href)
    out += `<a href="${esc(href)}"${external ? ' rel="noopener noreferrer"' : ''}>${esc(label)}</a>`
    last = match.index + match[0].length
  }
  return out + esc(text.slice(last))
}

export function sectionsToHtml(sections, headingTag = 'h2') {
  return sections
    .map((s) => {
      let html = `<section id="${esc(s.id ?? '')}"><${headingTag}>${esc(s.heading)}</${headingTag}>`
      for (const p of s.paragraphs ?? []) {
        if (p) html += `<p>${inlineToHtml(p)}</p>`
      }
      if (s.steps) {
        html += '<ol>' + s.steps.map((st) => `<li><strong>${esc(st.name)}.</strong> ${inlineToHtml(st.text)}</li>`).join('') + '</ol>'
      }
      if (s.list) {
        const tag = s.ordered ? 'ol' : 'ul'
        html += `<${tag}>` + s.list.map((i) => `<li>${inlineToHtml(i)}</li>`).join('') + `</${tag}>`
      }
      if (s.table) {
        html += '<table><thead><tr>' + s.table.head.map((h) => `<th>${esc(h)}</th>`).join('') + '</tr></thead><tbody>'
        html += s.table.rows.map((r) => '<tr>' + r.map((c) => `<td>${inlineToHtml(c)}</td>`).join('') + '</tr>').join('')
        html += '</tbody></table>'
      }
      return html + '</section>'
    })
    .join('')
}
