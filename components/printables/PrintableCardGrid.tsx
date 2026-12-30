import Link from 'next/link'
import { getNextPicks } from '@/lib/printables/next-picks'
import PrintableDownloadButton from './PrintableDownloadButton'

type Props = {
  items: { slug: string; title: string; eyebrow?: string; text: string }[]
  source: string
  className?: string
}

/**
 * Compact printable cards: the title opens the landing page (the link covers
 * the card), the button gets the PDF directly.
 */
export default function PrintableCardGrid({ items, source, className = 'grid grid-cols-1 md:grid-cols-2 gap-5' }: Props) {
  return (
    <ul className={className}>
      {items.map((item) => {
        const picks = getNextPicks(item.slug)
        return (
          <li
            key={item.slug}
            className="group relative flex flex-col gap-1 rounded-lg ring-1 ring-stone-200 bg-white px-5 py-4 hover:ring-stone-900 transition-colors"
          >
            {item.eyebrow && (
              <span className="text-[11px] tracking-[0.14em] uppercase text-stone-500">{item.eyebrow}</span>
            )}
            <Link
              href={`/printables/${item.slug}`}
              className="text-sm font-semibold text-stone-900 group-hover:text-stone-600 transition-colors after:absolute after:inset-0 after:rounded-lg"
            >
              {item.title}
            </Link>
            <span className="text-sm text-stone-600 leading-relaxed line-clamp-2">{item.text}</span>
            {picks && (
              <span className="relative z-10 mt-auto pt-3 self-start">
                <PrintableDownloadButton picks={picks} source={source} variant="compact" />
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
