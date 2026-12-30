import { PRINTABLE_NEXT_PICKS } from '@/data/printable-next-picks'
import { getProductById } from '@/lib/affiliate-products'
import { getProductUrl } from '@/lib/amazon'
import { getGuideBySlug } from '@/lib/guides'
import { getPrintableBySlug } from './data'

export { PRINTABLE_NEXT_PICKS }

export function printablePdfHref(slug: string): string {
  return `/printables/${slug}.pdf`
}

/** Plain data, resolved on the server, so client components never load the product registry. */
export type NextPicks = {
  slug: string
  title: string
  pdfHref: string
  printHref: string
  printables: { slug: string; title: string; why: string; pdfHref: string }[]
  gear: { id: string; name: string; why: string; url: string; imageUrl: string; priceRange: string }[]
  guide: { title: string; why: string; href: string } | null
}

export function getNextPicks(slug: string): NextPicks | null {
  const printable = getPrintableBySlug(slug)
  if (!printable) return null
  const entry = PRINTABLE_NEXT_PICKS[slug]
  const guide = entry ? getGuideBySlug(entry.guide.slug) : null
  return {
    slug,
    title: printable.title,
    pdfHref: printablePdfHref(slug),
    printHref: `/printables/${slug}/print`,
    printables: (entry?.printables ?? []).flatMap(({ slug: s, why }) => {
      const p = getPrintableBySlug(s)
      return p ? [{ slug: s, title: p.title, why, pdfHref: printablePdfHref(s) }] : []
    }),
    gear: (entry?.gear ?? []).map(({ id, why }) => {
      const p = getProductById(id)
      return { id, name: p.name, why, url: getProductUrl(p), imageUrl: p.imageUrl, priceRange: p.priceRange }
    }),
    guide: guide && entry ? { title: guide.title, why: entry.guide.why, href: `/guides/${guide.slug}` } : null,
  }
}
