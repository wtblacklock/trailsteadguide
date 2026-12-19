// @vitest-environment node
/**
 * Non-guide pages (compare, research, hubs, skills, activities) used to share
 * one hand-kept date in both the sitemap and Article schema. They now take
 * real dates from lib/route-dates.generated.ts (scripts/generate-route-dates.mjs).
 */

import { describe, expect, it } from 'vitest'
import { articleGraph, contentDates, organizationNode, SITE_URL } from '@/lib/seo'
import { DATA_DATES, ROUTE_DATES } from '@/lib/route-dates.generated'
import { GUIDE_DATES } from '@/lib/guides/guide-dates.generated'
import sitemap from '@/app/sitemap'

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

function articleNode(slug: string) {
  const graph = articleGraph({
    slug,
    title: 'Test',
    description: 'Test.',
    breadcrumbs: [{ name: 'Home', url: `${SITE_URL}/` }],
  })
  return graph['@graph'].find((n) => (n as { '@type'?: string })['@type'] === 'Article') as Record<string, unknown>
}

describe('route dates', () => {
  it('has well-formed entries with published on or before modified', () => {
    for (const [key, d] of [...Object.entries(ROUTE_DATES), ...Object.entries(DATA_DATES)]) {
      expect(d.datePublished, key).toMatch(ISO_DATE)
      expect(d.dateModified, key).toMatch(ISO_DATE)
      expect(d.datePublished <= d.dateModified, key).toBe(true)
    }
  })

  it('gives compare pages their own dates in Article schema', () => {
    const slug = Object.keys(ROUTE_DATES).find((k) => k.startsWith('/compare/'))!
    expect(articleNode(slug).dateModified).toBe(ROUTE_DATES[slug].dateModified)
  })

  it('maps dynamic skill and activity pages to their data file dates', () => {
    expect(contentDates('/skills/knots/bowline')).toEqual(DATA_DATES.skills)
    expect(contentDates('/activities/not-a-landing-page')).toEqual(DATA_DATES.activities)
  })

  it('keeps GUIDE_DATES as the source for guides', () => {
    const [slug, dates] = Object.entries(GUIDE_DATES)[0]
    expect(contentDates(`/guides/${slug}`)).toEqual(dates)
  })
})

describe('sitemap lastmod', () => {
  const entries = sitemap()
  const byPath = new Map(entries.map((e) => [e.url.slice(SITE_URL.length) || '/', e]))

  it('dates the home page and guides hub no earlier than the newest guide', () => {
    const newest = Object.values(GUIDE_DATES).map((d) => d.dateModified).sort().at(-1)!
    expect(String(byPath.get('/')!.lastModified) >= newest).toBe(true)
    expect(String(byPath.get('/guides')!.lastModified) >= newest).toBe(true)
  })

  it('uses recorded page history for compare pages', () => {
    for (const [path, e] of byPath) {
      if (!path.startsWith('/compare/') || !ROUTE_DATES[path]) continue
      expect(e.lastModified, path).toBe(ROUTE_DATES[path].dateModified)
    }
  })
})

describe('organization entity', () => {
  it('lists at least one official profile in sameAs', () => {
    expect((organizationNode.sameAs ?? []).length).toBeGreaterThan(0)
  })
})
