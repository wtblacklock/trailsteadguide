/**
 * Printable schema for the analog-guides system. Each printable is a
 * free PDF at /printables/<slug>.pdf, no email needed. The same artwork is
 * also available as a print-optimized HTML view.
 */

export type PrintableCategoryId = 'stargazing' | 'cooking' | 'knots' | 'fire' | 'planning' | 'kids' | 'safety'

export type Printable = {
  slug: string
  category: PrintableCategoryId
  /** Public-facing title used in metadata + headings. */
  title: string
  /** Short SERP description (140-155 chars). Also shown on cards and the printable page. */
  description: string
  /** Meta description override when `description` runs past 155 chars. */
  metaDescription?: string
  /** One-sentence hook shown at the top of the landing page. */
  tagline: string
  /** What you get - bullet list shown on the landing page. */
  whatYouGet: string[]
  /** Suggested use cases - bullet list. */
  useCases: string[]
  /** Format string for the schema/file note ("Single-page PDF · Letter / A4"). */
  formatNote: string
  /** OG image used on the landing page; should match the print preview. */
  ogImage?: string
  /** When the asset was first published (ISO date). */
  datePublished: string
  /** Optional related skill slug (category/skill) to cross-link. */
  relatedSkillPath?: string
  /** Optional related guide slug to cross-link. */
  relatedGuideSlug?: string
}
