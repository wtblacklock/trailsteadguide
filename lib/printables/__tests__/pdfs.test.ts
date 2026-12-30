import { existsSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { PRINTABLES } from '@/lib/printables'
import manifest from '@/lib/printables/pdf-manifest.json'
import { listPrintableSlugs, printableSourceHash } from '../../../scripts/printable-source-hash.mjs'

const hashes: Record<string, string> = manifest
const pdfPath = (slug: string) => path.join(process.cwd(), 'public/printables', `${slug}.pdf`)

describe('committed printable PDFs', () => {
  it('the generator sees every printable', () => {
    expect(listPrintableSlugs().sort()).toEqual(PRINTABLES.map((p) => p.slug).sort())
  })

  it.each(PRINTABLES.map((p) => p.slug))('%s has no stale PDF', (slug) => {
    // No file is fine: app/api/printable-pdf renders it on request.
    expect(existsSync(pdfPath(slug))).toBe(slug in hashes)
    if (!(slug in hashes)) return
    expect(
      hashes[slug],
      `${slug}.pdf is older than its artwork. Run "npm run printables:pdf -- ${slug}". If its images can't load where you are, delete the PDF and its line in pdf-manifest.json.`,
    ).toBe(printableSourceHash(slug))
  })
})
