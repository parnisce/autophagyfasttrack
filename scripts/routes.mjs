// Single source of truth for every indexable route: used by prerender.mjs (head, JSON-LD,
// static body HTML) and generate-sitemap.mjs. Add new pages here.
import { blogPosts, getPostMeta } from '../src/data/blogPosts.js'
import { pageMeta } from '../src/data/pageMeta.js'
import { faqs } from '../src/data/faqs.js'
import {
  aboutSections,
  aiInfoSections,
  featureItems,
  featuresExtraSections,
  howItWorksSections,
} from '../src/data/pagesContent.js'
import {
  aboutSchema,
  aiInfoSchema,
  blogListingSchema,
  blogPostSchema,
  calculatorSchema,
  contactSchema,
  faqPageSchema,
  featuresSchema,
  homeSchema,
  howItWorksSchema,
  privacySchema,
  scheduleSchema,
  termsSchema,
} from '../src/data/schema.js'
import { esc, inlineToHtml, sectionsToHtml } from '../src/utils/inlineHtml.js'

// Bump when page content changes materially.
export const SITE_UPDATED = '2026-12-23'

const isoDate = (label) => new Date(label).toISOString().slice(0, 10)

function faqHtml(items, headingTag = 'h3') {
  const cats = [...new Set(items.map((f) => f.category))]
  return cats
    .map(
      (c) =>
        `<section><${headingTag}>${esc(c)}</${headingTag}>` +
        items
          .filter((f) => f.category === c)
          .map((f) => `<h4>${esc(f.q)}</h4><p>${inlineToHtml(f.a)}</p>`)
          .join('') +
        '</section>',
    )
    .join('')
}

function postHtml(post) {
  const body = post.sections
    .map((s) => {
      let html = `<section><h2>${esc(s.heading)}</h2>`
      for (const p of s.paragraphs.filter(Boolean)) html += `<p>${inlineToHtml(p)}</p>`
      if (s.list) html += '<ul>' + s.list.map((i) => `<li>${inlineToHtml(i)}</li>`).join('') + '</ul>'
      return html + '</section>'
    })
    .join('')
  return (
    `<article><h1>${esc(post.title)}</h1><p>${esc(post.date)} · ${esc(post.readTime)} · ${esc(post.tag)}</p>` +
    `<img src="${esc(post.image)}" alt="${esc(post.imageAlt)}" width="1600" height="1000" />${body}</article>`
  )
}

function simplePage(title, description) {
  return `<h1>${esc(title)}</h1><p>${esc(description)}</p>`
}

export function getRoutes() {
  const routes = []
  const add = (r) => routes.push({ changefreq: 'monthly', priority: '0.7', lastmod: SITE_UPDATED, ...r })

  add({
    ...pageMeta.home,
    jsonLd: homeSchema(),
    changefreq: 'weekly',
    priority: '1.0',
    body:
      `<h1>Know When Autophagy Starts. Not When You Guess.</h1><p>${esc(pageMeta.home.description)}</p>` +
      `<h2>Features</h2><ul>${featureItems.map((f) => `<li><strong>${esc(f.title)}</strong>: ${esc(f.description)}</li>`).join('')}</ul>` +
      `<h2>Getting started</h2>${faqHtml(faqs.filter((f) => f.category === 'Getting started'))}`,
  })
  add({ ...pageMeta.about, jsonLd: aboutSchema(), priority: '0.8', body: `<h1>About Autophagy FastTrack</h1>${sectionsToHtml(aboutSections)}` })
  add({
    ...pageMeta.features,
    jsonLd: featuresSchema(),
    priority: '0.9',
    body:
      `<h1>Autophagy FastTrack Features</h1><ul>${featureItems.map((f) => `<li><strong>${esc(f.title)}</strong>: ${esc(f.description)}</li>`).join('')}</ul>` +
      sectionsToHtml(featuresExtraSections),
  })
  add({ ...pageMeta.howItWorks, jsonLd: howItWorksSchema(), priority: '0.9', body: `<h1>How Autophagy FastTrack Works</h1>${sectionsToHtml(howItWorksSections)}` })
  add({ ...pageMeta.faq, jsonLd: faqPageSchema(), priority: '0.9', body: `<h1>Frequently Asked Questions</h1>${faqHtml(faqs, 'h2')}` })
  add({
    ...pageMeta.aiInfo,
    jsonLd: aiInfoSchema(),
    priority: '0.9',
    body:
      `<h1>Autophagy FastTrack: Complete Information</h1>${sectionsToHtml(aiInfoSections)}` +
      `<section id="faq"><h2>Frequently asked questions</h2>${faqHtml(faqs, 'h3')}</section>`,
  })
  add({ ...pageMeta.calculator, jsonLd: calculatorSchema(), priority: '0.9', body: simplePage('Autophagy Calculator', pageMeta.calculator.description) })
  add({ ...pageMeta.schedule, jsonLd: scheduleSchema(), priority: '0.9', body: simplePage('Fasting Schedule Generator', pageMeta.schedule.description) })
  add({
    ...pageMeta.blog,
    jsonLd: blogListingSchema(blogPosts),
    changefreq: 'weekly',
    priority: '0.8',
    lastmod: isoDate(blogPosts[0].date),
    body:
      `<h1>Fasting & Autophagy Blog</h1><p>${esc(pageMeta.blog.description)}</p><ul>` +
      blogPosts.map((p) => `<li><a href="/blog/${esc(p.slug)}">${esc(p.title)}</a>: ${esc(p.excerpt)}</li>`).join('') +
      '</ul>',
  })
  for (const post of blogPosts) {
    const meta = getPostMeta(post)
    add({
      ...meta,
      image: post.ogImage ?? post.image,
      type: 'article',
      publishedTime: isoDate(post.date),
      lastmod: isoDate(post.date),
      jsonLd: blogPostSchema(post, meta),
      body: postHtml(post),
    })
  }
  add({ ...pageMeta.contact, jsonLd: contactSchema(), priority: '0.6', changefreq: 'yearly', body: simplePage('Contact Us', pageMeta.contact.description) })
  add({ ...pageMeta.privacy, jsonLd: privacySchema(), priority: '0.3', changefreq: 'yearly', body: simplePage('Privacy Policy', pageMeta.privacy.description) })
  add({ ...pageMeta.terms, jsonLd: termsSchema(), priority: '0.3', changefreq: 'yearly', body: simplePage('Terms & Conditions', pageMeta.terms.description) })
  return routes
}

export const NAV_LINKS = [
  ['/', 'Home'],
  ['/about-us', 'About Us'],
  ['/features', 'Features'],
  ['/how-it-works', 'How It Works'],
  ['/faq', 'FAQ'],
  ['/autophagy-calculator', 'Autophagy Calculator'],
  ['/fasting-schedule-generator', 'Fasting Schedule Generator'],
  ['/blog', 'Blog'],
  ['/autophagy-fasttrack-info', 'Complete App Information'],
  ['/contact-us', 'Contact Us'],
  ['/privacy-policy', 'Privacy Policy'],
  ['/terms-and-conditions', 'Terms & Conditions'],
]
