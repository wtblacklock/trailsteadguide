'use client'

import { useId, useState } from 'react'
import { track } from '@/lib/analytics'

type Props = {
  printableSlug: string
  /** `dark` sits on the forest-green panel, `light` on paper. */
  tone?: 'dark' | 'light'
}

/**
 * Optional "email me a copy" form. The PDF never depends on it. Posts to
 * /api/subscribe with `source: 'printable'`, which adds the visitor to the
 * Kit list and sends the PDF link through Resend.
 */
export default function PrintableEmailForm({ printableSlug, tone = 'dark' }: Props) {
  const id = useId()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const dark = tone === 'dark'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'printable', printableSlug }),
      })
      if (!res.ok) throw new Error('send failed')
      setStatus('success')
      track('email_gate_submitted', { source: 'printable', printable: printableSlug })
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <p role="status" className={`text-sm font-medium ${dark ? 'text-[#c9d4b5]' : 'text-[#1f3622]'}`}>
        ✓ On its way to your inbox.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <label
        htmlFor={id}
        className={`block text-xs leading-snug mb-2 ${dark ? 'text-stone-300' : 'text-stone-600'}`}
      >
        Want a copy in your inbox too? This also adds you to our email list. One-click unsubscribe.
      </label>
      <div className="flex items-stretch gap-2">
        <input
          id={id}
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className={`flex-1 min-w-0 rounded-lg px-3.5 py-2.5 text-base sm:text-sm border focus:outline-none focus:ring-2 ${
            dark
              ? 'bg-[#2a4a30] text-white placeholder:text-stone-400 border-[#3a5a3e] focus:ring-[#c9d4b5]'
              : 'bg-white text-stone-900 placeholder:text-stone-500 border-stone-300 focus:ring-stone-900'
          }`}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className={`rounded-lg border text-sm font-semibold px-4 py-2.5 transition-colors disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap ${
            dark
              ? 'border-[#c9d4b5]/50 text-white hover:bg-[#2a4a30]'
              : 'border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white'
          }`}
        >
          {status === 'loading' ? 'Sending…' : 'Email it'}
        </button>
      </div>
      {status === 'error' && (
        <p role="alert" className={`mt-2 text-xs ${dark ? 'text-red-300' : 'text-red-700'}`}>
          That didn’t send. Please try again.
        </p>
      )}
    </form>
  )
}
