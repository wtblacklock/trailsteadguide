#!/usr/bin/env node
/**
 * Checks the JSON-LD on every built page. Run after `npx next build`:
 *
 *   node scripts/validate-jsonld.mjs
 *   node scripts/validate-jsonld.mjs --base http://localhost:3000
 *
 * The first form reads prerendered HTML. With --base it also fetches the
 * sitemap pages that render on demand (plans, trip packs) from a running
 * `next start`. Exits 1 when anything is wrong.
 */
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { checkPage, SITE_ORIGIN } from './lib/jsonld-rules.mjs'

const APP_DIR = '.next/server/app'
const baseIdx = process.argv.indexOf('--base')
const base = baseIdx > -1 ? process.argv[baseIdx + 1] : null

const pages = readdirSync(APP_DIR, { recursive: true })
  .filter((f) => f.endsWith('.html') && !f.startsWith('_'))
  .map((f) => ({
    path: f === 'index.html' ? '/' : `/${f.slice(0, -'.html'.length)}`,
    html: readFileSync(join(APP_DIR, f), 'utf8'),
  }))

const built = new Set(pages.map((p) => p.path))
const onDemand = [...readFileSync(join(APP_DIR, 'sitemap.xml.body'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)]
  .map((m) => m[1].slice(SITE_ORIGIN.length) || '/')
  .filter((p) => !built.has(p))

if (base) {
  for (const path of onDemand) {
    const res = await fetch(base + path)
    if (!res.ok) throw new Error(`${path} returned ${res.status}`)
    pages.push({ path, html: await res.text() })
  }
} else if (onDemand.length) {
  console.log(`Not checked without --base: ${onDemand.join(', ')}`)
}

let failed = 0
for (const page of pages) {
  const errors = checkPage(page)
  if (errors.length === 0) continue
  failed++
  console.log(`\n${page.path}`)
  for (const e of errors) console.log(`  - ${e}`)
}
console.log(`\n${pages.length} pages checked, ${failed} with problems`)
process.exit(failed ? 1 : 0)
