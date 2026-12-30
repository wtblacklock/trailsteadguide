import { describe, expect, it } from 'vitest'
import { PRINTABLES } from '@/lib/printables'
import { getNextPicks, PRINTABLE_NEXT_PICKS } from '@/lib/printables/next-picks'
import { getProductById } from '@/lib/affiliate-products'
import { getPrintableEmail } from '@/lib/email-templates'

describe('next picks', () => {
  it('covers exactly the printables that exist', () => {
    expect(Object.keys(PRINTABLE_NEXT_PICKS).sort()).toEqual(PRINTABLES.map((p) => p.slug).sort())
  })

  it.each(PRINTABLES.map((p) => p.slug))('%s has valid, tailored picks', (slug) => {
    const entry = PRINTABLE_NEXT_PICKS[slug]
    const picks = getNextPicks(slug)!
    const slugs = picks.printables.map((p) => p.slug)
    expect(slugs).toEqual(entry.printables.map((p) => p.slug))
    expect(new Set(slugs).size).toBe(3)
    expect(slugs).not.toContain(slug)
    expect(picks.guide, `unknown guide ${entry.guide.slug}`).not.toBeNull()
    expect(entry.gear.length).toBeLessThanOrEqual(2)
    for (const { id } of entry.gear) expect(getProductById(id).deprecated, id).not.toBe(true)
    expect(JSON.stringify(entry)).not.toMatch(/[–—]/)
  })

  it('emails the PDF and the picks, never affiliate links', () => {
    for (const { slug } of PRINTABLES) {
      const { html, text } = getPrintableEmail(slug)!
      for (const body of [html, text]) {
        expect(body).toContain(`/printables/${slug}.pdf`)
        for (const p of getNextPicks(slug)!.printables) expect(body).toContain(p.pdfHref)
        expect(body).not.toMatch(/amazon\.|amzn\.to/)
      }
    }
  })
})
