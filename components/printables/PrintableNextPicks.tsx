'use client'

import { useState } from 'react'
import Link from 'next/link'
import { track } from '@/lib/analytics'
import type { NextPicks } from '@/lib/printables/next-picks'
import { DownloadIcon } from './PrintableDownloadButton'
import PrintableEmailForm from './PrintableEmailForm'

type Props = { picks: NextPicks; onClose: () => void }

/** Contents of the after-download dialog: "you got this, these go well with it". */
export default function PrintableNextPicks({ picks, onClose }: Props) {
  const [got, setGot] = useState<string[]>([])

  return (
    <div>
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-[#1f3622] text-white px-5 py-4 sm:px-7 sm:py-5">
        <div>
          <p role="status" className="text-xs font-semibold text-[#c9d4b5] mb-1">
            Your PDF is downloading
          </p>
          <h2 id="next-picks-title" className="font-serif text-xl sm:text-2xl font-semibold leading-tight">
            {picks.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="-mr-2 -mt-1 shrink-0 w-11 h-11 inline-flex items-center justify-center rounded-lg text-stone-200 hover:text-white hover:bg-[#2a4a30] transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="px-5 py-5 sm:px-7 sm:py-6 space-y-7">
        <p className="text-sm text-stone-600">
          Didn’t start?{' '}
          <a href={picks.printHref} target="_blank" rel="noopener" className="underline decoration-stone-400 underline-offset-4 hover:text-stone-900">
            Open the print view
          </a>{' '}
          instead.
        </p>

        {picks.printables.length > 0 && (
          <section>
            <h3 className="font-serif text-xl font-semibold text-stone-950 mb-1">You’ll probably want these too</h3>
            <ul className="divide-y divide-stone-200">
              {picks.printables.map((p) => (
                <li key={p.slug} className="flex items-center gap-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-stone-900">{p.title}</p>
                    <p className="text-sm text-stone-600 leading-snug">{p.why}</p>
                  </div>
                  <a
                    href={p.pdfHref}
                    aria-label={`Download the ${p.title} PDF`}
                    onClick={() => {
                      track('pdf_download_clicked', { source: 'printable_next_picks', printable: p.slug, from: picks.slug })
                      setGot((prev) => (prev.includes(p.slug) ? prev : [...prev, p.slug]))
                    }}
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-stone-900 text-white text-sm font-semibold px-3.5 py-2.5 hover:bg-stone-700 transition-colors"
                  >
                    {got.includes(p.slug) ? '✓ Got it' : <><DownloadIcon size={14} />PDF</>}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {picks.guide && (
          <section>
            <h3 className="font-serif text-xl font-semibold text-stone-950 mb-2">Read next</h3>
            <Link
              href={picks.guide.href}
              onClick={onClose}
              className="text-sm font-semibold text-stone-900 underline decoration-stone-400 underline-offset-4 hover:decoration-stone-900"
            >
              {picks.guide.title}
            </Link>
            <p className="text-sm text-stone-600 leading-snug mt-1">{picks.guide.why}</p>
          </section>
        )}

        {picks.gear.length > 0 && (
          <section>
            <h3 className="font-serif text-xl font-semibold text-stone-950 mb-1">Gear that goes with it</h3>
            <GearList gear={picks.gear} />
          </section>
        )}

        <div className="border-t border-stone-200 pt-5">
          <PrintableEmailForm printableSlug={picks.slug} tone="light" />
        </div>
      </div>
    </div>
  )
}

export function GearList({ gear }: { gear: NextPicks['gear'] }) {
  return (
    <>
      <ul>
        {gear.map((g) => (
          <li key={g.id}>
            <a
              href={g.url}
              target="_blank"
              rel="nofollow sponsored noopener noreferrer"
              className="group flex items-center gap-3 py-2.5"
            >
              <span className="shrink-0 w-14 h-14 rounded-lg bg-white overflow-hidden ring-1 ring-stone-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.imageUrl} alt="" loading="lazy" className="w-full h-full object-contain" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-stone-900 group-hover:underline leading-snug">
                  {g.name} <span className="font-normal text-stone-500 tabular-nums">{g.priceRange}</span>
                </span>
                <span className="block text-sm text-stone-600 leading-snug">{g.why}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-stone-500">
        Affiliate links: we may earn a small commission at no extra cost to you.
      </p>
    </>
  )
}
