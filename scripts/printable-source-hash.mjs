/**
 * Fingerprint of what ends up on a printable's PDF: its artwork component,
 * the print page around it, and the title and format note printed around it. Shared by the PDF generator and
 * the test that catches a PDF left behind after its artwork changed.
 */
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const read = (p) => readFileSync(path.join(ROOT, p), 'utf8')

/** Slug -> artwork component name, read from the print page's renderer map. */
function rendererMap() {
  const src = read('lib/printables/artwork-renderers.ts')
  return Object.fromEntries([...src.matchAll(/'([a-z0-9-]+)':\s*(\w+),/g)].map((m) => [m[1], m[2]]))
}

export function listPrintableSlugs() {
  return Object.keys(rendererMap())
}

export function printableSourceHash(slug) {
  const component = rendererMap()[slug]
  const data = read('lib/printables/data.ts')
  const start = data.indexOf(`slug: '${slug}'`)
  if (!component || start < 0) throw new Error(`Unknown printable: ${slug}`)
  const entry = data.slice(start)
  const title = entry.match(/title: (.*),\n/)?.[1]
  const formatNote = entry.match(/formatNote: (.*),\n/)?.[1]
  return createHash('sha256')
    .update([read(`components/printables/${component}.tsx`), read('app/printables/[slug]/print/page.tsx'), title, formatNote].join('\n---\n'))
    .digest('hex')
    .slice(0, 16)
}
