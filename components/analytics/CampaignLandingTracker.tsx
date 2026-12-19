'use client'

import { useEffect } from 'react'
import { track } from '@/lib/analytics'

const SESSION_KEY = 'ts_campaign_landing_tracked'

/**
 * Fires one `campaign_landing` event per browser session when the landing
 * URL carries UTM tags (Pinterest pins link with utm_source=pinterest).
 *
 * Why: the Pinterest app opens links in an in-app browser that sends no
 * referrer, so Pinterest visits show up as "direct" in Vercel Analytics, and
 * the built-in UTM reports need a paid add-on. A custom event with the UTM
 * values as event data is available on the current plan and lets the weekly
 * summary count Pinterest visits per batch and pin.
 */
export default function CampaignLandingTracker() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      const source = params.get('utm_source')
      if (!source) return
      if (window.sessionStorage.getItem(SESSION_KEY)) return
      window.sessionStorage.setItem(SESSION_KEY, '1')
      track('campaign_landing', {
        source: source.slice(0, 40),
        medium: (params.get('utm_medium') ?? '').slice(0, 40),
        campaign: (params.get('utm_campaign') ?? '').slice(0, 60),
        content: (params.get('utm_content') ?? '').slice(0, 60),
        path: window.location.pathname,
      })
    } catch {
      // sessionStorage can throw in private modes; analytics must never break the page.
    }
  }, [])

  return null
}
