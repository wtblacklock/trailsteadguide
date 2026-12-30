import Link from 'next/link'
import JsonLd from '@/components/seo/JsonLd'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { pageMetadata, collectionPageGraph, SITE_URL } from '@/lib/seo'
import { PRINTABLES } from '@/lib/printables'
import { getNextPicks } from '@/lib/printables/next-picks'
import PrintableDownloadButton from '@/components/printables/PrintableDownloadButton'

const TITLE = 'Printables'
const META_TITLE = 'Free Camping Printables - Star Charts'
const DESCRIPTION =
  'Free, printable camping reference cards - star charts, knot guides, fire-starting checklists. Single-page analog tools for the campsite.'

export const metadata = pageMetadata({
  title: META_TITLE,
  description: DESCRIPTION,
  path: '/printables',
})

const COLLECTION = collectionPageGraph({
  slug: '/printables',
  title: TITLE,
  description: DESCRIPTION,
  items: PRINTABLES.map((p) => ({
    name: p.title,
    url: `${SITE_URL}/printables/${p.slug}`,
  })),
})

export default function Page() {
  return (
    <main>
      <JsonLd data={COLLECTION} />
      <Breadcrumbs
        emitSchema
        items={[
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Printables', url: `${SITE_URL}/printables` },
        ]}
      />

      <header className="max-w-page mx-auto px-8 pt-16 md:pt-24 pb-12">
        <p className="text-xs font-semibold tracking-widest uppercase text-stone-500 mb-4">
          Printables
        </p>
        <h1 className="font-serif text-5xl md:text-7xl font-semibold text-stone-950 tracking-tight leading-tight max-w-4xl">
          Analog tools for the campsite.
        </h1>
        <p className="mt-6 text-lg md:text-xl text-stone-600 leading-relaxed max-w-2xl">
          One-page printables you can fold into a pack - star charts, knot cards, packing lists. Free PDFs, no email needed.
        </p>
        <p className="mt-4 text-base text-stone-500 leading-relaxed max-w-2xl">
          Each printable is a single-page reference card designed to be useful without a phone signal. Print before you leave, fold it into your pack, and use it at the campsite. Formats are sized for standard letter paper and optimized for black-and-white printing.
        </p>
      </header>

      <section className="max-w-page mx-auto px-8 pb-24">
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {PRINTABLES.map((p) => {
            const picks = getNextPicks(p.slug)
            return (
              <li
                key={p.slug}
                className="group relative flex flex-col h-full p-8 md:p-10 rounded-2xl ring-1 ring-stone-200 bg-white hover:ring-stone-900 transition-colors"
              >
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-stone-500 mb-4">
                  {p.formatNote}
                </p>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold text-stone-950 tracking-tight leading-tight mb-3">
                  {/* The link covers the card; the download button sits above it. */}
                  <Link href={`/printables/${p.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
                    {p.title}
                  </Link>
                </h2>
                <p className="text-stone-600 leading-relaxed mb-6">{p.description}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
                  {picks && (
                    <span className="relative z-10">
                      <PrintableDownloadButton picks={picks} source="hub" variant="compact" />
                    </span>
                  )}
                  <span aria-hidden="true" className="text-sm font-medium text-stone-600 group-hover:text-stone-900 transition-colors">
                    See what’s on it
                  </span>
                </div>
              </li>
            )
          })}
        </ul>
      </section>
    </main>
  )
}
