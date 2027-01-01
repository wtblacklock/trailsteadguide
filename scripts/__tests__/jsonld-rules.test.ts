// @vitest-environment node
import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { checkPage } from '../lib/jsonld-rules.mjs'
import { articleGraph, faqPageGraph, onPageProductListGraph, planProductGraph, siteGraph, SITE_URL } from '@/lib/seo'

const page = (blocks: object[], body = '') =>
  blocks.map((b) => `<script type="application/ld+json">${JSON.stringify(b)}</script>`).join('') + body
const check = (blocks: object[], body = '') =>
  checkPage({ path: '/compare/x', html: page([siteGraph(), ...blocks], body), today: '2027-01-01' })

const article = articleGraph({
  slug: '/compare/x',
  title: 'X',
  description: 'X',
  breadcrumbs: [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'X', url: `${SITE_URL}/compare/x` },
  ],
})
const list = onPageProductListGraph({ name: 'X', path: '/compare/x', products: [{ id: 'tent-a', name: 'Tent A' }] })

describe('checkPage', () => {
  it('passes the graphs our builders emit', () => {
    expect(check([article, list, faqPageGraph([{ q: 'Q?', a: 'A.' }])], '<tr id="tent-a">')).toEqual([])
  })

  it('accepts a plan page with one breadcrumb trail', () => {
    const plan = planProductGraph({ planSlug: 'p', name: 'P', description: 'P', image: `${SITE_URL}/a.jpg`, priceUsd: 14 })
    expect(check([article, plan])).toEqual([])
  })

  it('catches the defects it exists for', () => {
    expect(check([list])).toContain('ItemList: no element with id="tent-a"')
    expect(check([article, article])).toContain('BreadcrumbList: emitted more than once')
    expect(check([faqPageGraph([{ q: 'Q?', a: '' }])])).toContain('FAQPage: no answer for "Q?"')
    const offsite = { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: [{ position: 1, url: 'https://www.amazon.com/dp/X' }] }
    expect(check([offsite])).toContain('ItemList: URL is on another domain: https://www.amazon.com/dp/X')
    const bare = { '@context': 'https://schema.org', '@type': 'Product', name: 'P' }
    expect(check([bare])).toContain('Product: "P" needs offers, review or aggregateRating')
  })
})

describe('comparison pages', () => {
  // These two weigh a choice, not a set of products or plans.
  const NO_LIST = ['family-camping-vs-cabin-rental', 'trailstead-guide-vs-winging-it']
  const slugs = readdirSync('app/compare', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)

  it.each(slugs.filter((s) => !NO_LIST.includes(s)))('%s lists what it compares', (slug) => {
    expect(readFileSync(`app/compare/${slug}/page.tsx`, 'utf8')).toMatch(/(onPageProductListGraph|itemListGraph)\(\{/)
  })
})
