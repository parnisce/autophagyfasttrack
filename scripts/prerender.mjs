import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE, absoluteUrl } from '../src/data/site.js'
import { NAV_LINKS, getRoutes } from './routes.mjs'
import { esc } from '../src/utils/inlineHtml.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const distDir = join(__dirname, '..', 'dist')
const DEFAULT_OG_IMAGE = absoluteUrl('/images/og-image.jpg')

function escapeAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function replaceMetaByAttr(html, attr, key, content) {
  const pattern = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*\\/?>`, 'i')
  const tag = `<meta ${attr}="${key}" content="${escapeAttr(content)}" />`
  if (pattern.test(html)) {
    return html.replace(pattern, tag)
  }
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function replaceCanonical(html, url) {
  const pattern = /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i
  const tag = `<link rel="canonical" href="${escapeAttr(url)}" />`
  if (pattern.test(html)) {
    return html.replace(pattern, tag)
  }
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

function replaceTitle(html, title) {
  return html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeAttr(title)}</title>`)
}

function injectJsonLd(html, data) {
  const json = JSON.stringify(data).replaceAll('<', '\\u003c')
  const tag = `<script type="application/ld+json">${json}</script>`
  // Remove any prior build-injected ld+json to keep one graph per page.
  const cleaned = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi,
    '',
  )
  return cleaned.replace('</head>', `    ${tag}\n  </head>`)
}

// Static HTML shell inside #root so crawlers that do not run JavaScript (and AI assistants)
// still receive the page text and internal links. React replaces it on mount.
function injectBody(html, body) {
  const nav = NAV_LINKS.map(([href, label]) => `<li><a href="${esc(href)}">${esc(label)}</a></li>`).join('')
  const shell =
    `<div class="prerender-shell"><header><nav aria-label="Main"><ul>${nav}</ul></nav></header>` +
    `<main>${body}</main>` +
    `<footer><p>&copy; Autophagy FastTrack. <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a></p></footer></div>`
  return html.replace('<div id="root"></div>', `<div id="root">${shell}</div>`)
}

function applyHead(html, { title, description, path, image, type = 'website', jsonLd, publishedTime, body }) {
  const url = absoluteUrl(path)
  const imageUrl = image ? absoluteUrl(image) : DEFAULT_OG_IMAGE

  let next = html
  next = replaceTitle(next, title)
  next = replaceMetaByAttr(next, 'name', 'description', description)
  next = replaceCanonical(next, url)

  next = replaceMetaByAttr(next, 'property', 'og:type', type)
  next = replaceMetaByAttr(next, 'property', 'og:site_name', SITE.name)
  next = replaceMetaByAttr(next, 'property', 'og:title', title)
  next = replaceMetaByAttr(next, 'property', 'og:description', description)
  next = replaceMetaByAttr(next, 'property', 'og:url', url)
  next = replaceMetaByAttr(next, 'property', 'og:image', imageUrl)
  next = replaceMetaByAttr(
    next,
    'property',
    'og:image:type',
    imageUrl.endsWith('.jpg') ? 'image/jpeg' : 'image/png',
  )
  next = replaceMetaByAttr(next, 'property', 'og:image:width', '1200')
  next = replaceMetaByAttr(next, 'property', 'og:image:height', '630')
  next = replaceMetaByAttr(next, 'property', 'og:locale', 'en_US')
  next = replaceMetaByAttr(next, 'property', 'og:image:alt', title)
  if (publishedTime) {
    next = replaceMetaByAttr(next, 'property', 'article:published_time', publishedTime)
    next = replaceMetaByAttr(next, 'property', 'article:modified_time', publishedTime)
    next = replaceMetaByAttr(next, 'property', 'article:author', SITE.name)
  }

  next = replaceMetaByAttr(next, 'name', 'twitter:card', 'summary_large_image')
  next = replaceMetaByAttr(next, 'name', 'twitter:title', title)
  next = replaceMetaByAttr(next, 'name', 'twitter:description', description)
  next = replaceMetaByAttr(next, 'name', 'twitter:image', imageUrl)
  next = replaceMetaByAttr(next, 'name', 'twitter:image:alt', title)

  if (jsonLd) {
    next = injectJsonLd(next, jsonLd)
  }

  if (body) {
    next = injectBody(next, body)
  }

  return next
}

// Pages are written as <path>.html (not <path>/index.html). Cloudflare Pages and Vercel
// (cleanUrls) then serve /features directly with a 200, matching the canonical URL and the
// sitemap, instead of 308-redirecting to /features/.
function writeRoute(path, html) {
  if (path === '/') {
    writeFileSync(join(distDir, 'index.html'), html)
    return join(distDir, 'index.html')
  }

  const outFile = join(distDir, `${path.replace(/^\//, '')}.html`)
  mkdirSync(dirname(outFile), { recursive: true })
  writeFileSync(outFile, html)
  return outFile
}

const routes = getRoutes()

const template = readFileSync(join(distDir, 'index.html'), 'utf8')

for (const route of routes) {
  const html = applyHead(template, route)
  const outFile = writeRoute(route.path, html)
  console.log(`prerendered ${route.path} -> ${outFile}`)
}

// 404.html: served with a real 404 status for unknown URLs (hosts use it automatically),
// so old or mistyped URLs are not treated as soft 404s of the homepage.
{
  let html = template
  html = replaceTitle(html, 'Page not found | Autophagy FastTrack')
  html = replaceMetaByAttr(html, 'name', 'description', 'This page could not be found.')
  html = replaceMetaByAttr(html, 'name', 'robots', 'noindex, nofollow')
  html = html.replace(/<link\s+rel="canonical"[^>]*>\s*/i, '')
  html = injectBody(html, '<h1>Page not found</h1><p>Sorry, we could not find that page. Redirecting to the <a href="/">homepage</a>.</p>')
  // Visitors are sent to the homepage; the HTTP status stays 404 for crawlers.
  html = html.replace(
    '</head>',
    '    <meta http-equiv="refresh" content="0;url=/" />\n    <script>location.replace("/")</script>\n  </head>',
  )
  writeFileSync(join(distDir, '404.html'), html)
  console.log('wrote 404.html')
}

console.log(`Prerendered ${routes.length} routes with page-specific meta + JSON-LD.`)
