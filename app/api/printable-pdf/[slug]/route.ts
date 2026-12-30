import { NextResponse } from 'next/server'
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
      const res = await page.goto(`${origin}${printPath}`, { waitUntil: 'load', timeout: 30_000 })
      if (!res?.ok()) throw new Error(`print page answered ${res?.status()}`)
      await page.evaluate(() => document.fonts.ready.then(() => undefined))
      const missing = await page.evaluate(
        () =>
          Array.from(document.querySelectorAll<HTMLImageElement>('.printable-print img')).filter(
            (img) => !(img.complete && img.naturalWidth > 0),
          ).length,
      )
      if (missing > 0) throw new Error(`${missing} image(s) did not load`)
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
