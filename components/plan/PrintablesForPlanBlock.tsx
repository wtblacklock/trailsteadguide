import Link from 'next/link'
import PrintableCardGrid from '@/components/printables/PrintableCardGrid'
import type { Printable } from '@/lib/printables'

interface Props {
  printables: Printable[]
}

export default function PrintablesForPlanBlock({ printables }: Props) {
  if (printables.length === 0) return null

  return (
    <section className="py-12 max-w-content mx-auto px-6">
      <h2 className="text-2xl font-serif font-medium text-stone-900 mb-2">Free printables for this trip</h2>
      <p className="text-stone-500 text-sm mb-8">
        Analog reference cards for this plan - no phone, no signal needed at the campsite.
      </p>
      <PrintableCardGrid
        source="plan"
        items={printables.map((p) => ({
          slug: p.slug,
          title: p.title,
          eyebrow: p.formatNote.split(' · ')[0],
          text: p.description,
        }))}
      />
      <div className="mt-8">
        <Link
          href="/printables"
          className="inline-flex items-center gap-1 text-sm font-medium text-stone-700 hover:text-stone-900"
        >
          Browse all printables
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </section>
  )
}
