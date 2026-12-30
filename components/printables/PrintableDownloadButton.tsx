'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { track } from '@/lib/analytics'
import type { NextPicks } from '@/lib/printables/next-picks'
import { useBodyScrollLock } from '@/lib/hooks/useBodyScrollLock'
import PrintableNextPicks from './PrintableNextPicks'

type Props = {
  picks: NextPicks
  /** Where the button sits, for analytics: `landing`, `hub`, `skill`... */
  source: string
  variant?: 'dark' | 'light' | 'compact'
  className?: string
}

const VARIANTS = {
  dark: 'bg-stone-900 text-white hover:bg-stone-700 text-base px-6 py-3.5',
  light: 'bg-white text-[#1f3622] hover:bg-stone-100 text-base px-5 py-3',
  compact: 'ring-1 ring-stone-300 bg-white text-stone-900 hover:ring-stone-900 text-sm px-4 py-2.5',
}

export function DownloadIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="M7 10l5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  )
}

/**
 * One click gets the PDF. The link itself does the download (the file is
 * served as an attachment, so the page stays put) and works without
 * JavaScript. The click also opens a dialog with what goes well with it.
 */
export default function PrintableDownloadButton({ picks, source, variant = 'dark', className = '' }: Props) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  return (
    <>
      <a
        href={picks.pdfHref}
        aria-label={`Download the ${picks.title} PDF`}
        onClick={(e) => {
          track('pdf_download_clicked', { source: `printable_${source}`, printable: picks.slug })
          // Leave "open in a new tab" clicks alone.
          if (!e.metaKey && !e.ctrlKey && !e.shiftKey) setOpen(true)
        }}
        className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-stone-900 ${VARIANTS[variant]} ${className}`}
      >
        <DownloadIcon />
        Download PDF
      </a>
      {open && <NextPicksDialog picks={picks} onClose={close} />}
    </>
  )
}

function NextPicksDialog({ picks, onClose }: { picks: NextPicks; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useBodyScrollLock(true)

  // The native dialog brings the focus trap, Escape and focus return.
  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return createPortal(
    <dialog
      ref={ref}
      aria-labelledby="next-picks-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close()
      }}
      className="m-auto w-[calc(100%-1.5rem)] max-w-xl max-h-[88dvh] overflow-y-auto overscroll-contain rounded-2xl bg-[#F5F3EE] p-0 text-stone-900 shadow-2xl backdrop:bg-stone-950/70"
    >
      <PrintableNextPicks picks={picks} onClose={() => ref.current?.close()} />
    </dialog>,
    document.body,
  )
}
