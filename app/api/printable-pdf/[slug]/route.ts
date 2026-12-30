import { NextResponse } from 'next/server'
import type { Page } from 'puppeteer-core'
import { getPrintableBySlug } from '@/lib/printables'
import { launchBrowser } from '@/lib/pdf/render'
import { SITE_URL } from '@/lib/seo'

export const runtime = 'nodejs'
export const maxDuration = 60

/**
 * GET /printables/<slug>.pdf for a printable with no committed PDF.
 *
 * Most PDFs are static files made by scripts/generate-printable-pdfs.mjs.
 * This covers the rest: it prints the site's own print page and lets the CDN
 * keep the result. If rendering fails, the visitor gets the print view.
 */
export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!getPrintableBySlug(slug)) {
    return NextResponse.json({ error: 'Unknown printable' }, { status: 404 })
  }

  const origin = process.env.VERCEL ? SITE_URL : new URL(req.url).origin
  const printPath = `/printables/${slug}/print`

  try {
    const browser = await launchBrowser()
    try {
      const page = await browser.newPage()
      // Wikimedia throttles anonymous bots, so say who is asking.
      await page.setUserAgent({
        userAgent: `${await browser.userAgent()} TrailsteadGuidePDF/1.0 (+${SITE_URL})`,
      })
      const res = await page.goto(`${origin}${printPath}`, { waitUntil: 'load', timeout: 30_000 })
      if (!res?.ok()) throw new Error(`print page answered ${res?.status()}`)
      await addEmojiWebFont(page)
      const missing = await retryBrokenImages(page)
      if (missing.length > 0) throw new Error(`images did not load: ${missing.join(', ')}`)
      await page.evaluate(() => document.fonts.ready.then(() => undefined))
      const pdf = await page.pdf({ printBackground: true, preferCSSPageSize: true })
      return new NextResponse(new Uint8Array(pdf), {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="${slug}.pdf"`,
          'Cache-Control': 'public, max-age=3600, s-maxage=31536000',
          'X-Robots-Tag': 'noindex',
        },
      })
    } finally {
      await browser.close()
    }
  } catch (err) {
    console.error('[printable-pdf] failed', slug, err)
    return NextResponse.redirect(new URL(printPath, origin), {
      status: 307,
      headers: { 'Cache-Control': 'no-store' },
    })
  }
}

/** The serverless Chromium ships no emoji font, so emoji would print as empty boxes. */
async function addEmojiWebFont(page: Page) {
  await page.addStyleTag({ url: 'https://fonts.googleapis.com/css2?family=Noto+Color+Emoji&display=block' })
  await page.evaluate(async () => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    const loads: Promise<unknown>[] = []
    while (walker.nextNode()) {
      const text = walker.currentNode.nodeValue ?? ''
      const el = walker.currentNode.parentElement
      if (!el || !/\p{Extended_Pictographic}/u.test(text)) continue
      el.style.fontFamily = `${getComputedStyle(el).fontFamily}, "Noto Color Emoji"`
      loads.push(document.fonts.load('16px "Noto Color Emoji"', text))
    }
    await Promise.all(loads)
  })
}

/** Reloads images that failed, waiting longer each round. Returns the ones that never loaded. */
async function retryBrokenImages(page: Page): Promise<string[]> {
  return page.evaluate(async () => {
    const broken = () =>
      Array.from(document.querySelectorAll<HTMLImageElement>('.printable-print img')).filter(
        (img) => !(img.complete && img.naturalWidth > 0),
      )
    for (let round = 1; round <= 4 && broken().length > 0; round++) {
      await new Promise((r) => setTimeout(r, round * 1500))
      for (const img of broken()) {
        const src = img.src
        img.src = ''
        img.src = src
        await img.decode().catch(() => undefined)
      }
    }
    return broken().map((img) => img.src)
  })
}
