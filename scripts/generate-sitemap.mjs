// Writes public/sitemap.xml from the route registry. Run automatically before `vite build`.
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { getRoutes } from './routes.mjs'
import { absoluteUrl } from '../src/data/site.js'
import { DEFAULT_OG } from './og.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const xmlEsc = (v) => String(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

const urls = getRoutes()
  .map((r) => {
    const img = absoluteUrl(r.image ?? DEFAULT_OG)
    return `  <url>
    <loc>${xmlEsc(absoluteUrl(r.path))}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
    <image:image>
      <image:loc>${xmlEsc(img)}</image:loc>
    </image:image>
  </url>`
  })
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`
writeFileSync(join(__dirname, '..', 'public', 'sitemap.xml'), xml)
console.log(`Wrote public/sitemap.xml with ${getRoutes().length} URLs`)
