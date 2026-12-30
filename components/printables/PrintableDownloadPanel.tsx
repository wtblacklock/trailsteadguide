import type { NextPicks } from '@/lib/printables/next-picks'
import PrintableDownloadButton from './PrintableDownloadButton'
import PrintableEmailForm from './PrintableEmailForm'
import PrintableThumbnail from './PrintableThumbnail'

type Props = {
  picks: NextPicks
  source: string
  headline: string
  description: string
  /** Small preview of the artwork, for pages that don't show it elsewhere. */
  showThumbnail?: boolean
}

/**
 * Forest-green download panel, same family as the other download surfaces.
 * The button comes first; the email form below it is optional.
 */
export default function PrintableDownloadPanel({ picks, source, headline, description, showThumbnail = false }: Props) {
  return (
    <div className="rounded-2xl bg-[#1f3622] text-white border border-[#2a4a30] px-5 py-5 sm:px-7 sm:py-6">
      {showThumbnail && (
        <div className="w-24 h-24 mb-4">
          <PrintableThumbnail slug={picks.slug} scale={0.22} heightClass="h-24" />
        </div>
      )}
      <p className="text-lg font-semibold leading-tight">{headline}</p>
      <p className="text-sm text-stone-300 leading-snug mt-1 mb-4">{description}</p>
      <PrintableDownloadButton picks={picks} source={source} variant="light" className="w-full" />
      <div className="mt-5 pt-4 border-t border-[#3a5a3e]">
        <PrintableEmailForm printableSlug={picks.slug} />
      </div>
    </div>
  )
}
