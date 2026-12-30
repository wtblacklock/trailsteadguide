#!/usr/bin/env node
/**
 * Renders every /printables/<slug>/print page to public/printables/<slug>.pdf
 * so visitors can download a finished PDF instead of printing a web page.
 *
 * Run it after adding a printable or changing its artwork, title or format
 * note, then commit the PDFs and the manifest:
 *
 *   npm run printables:pdf              # all printables
 *   npm run printables:pdf -- <slug>    # just the ones named
 *
 * It builds the site and starts it on a spare port by itself. Set BASE_URL to
 * use a server that is already running. Set PUPPETEER_EXECUTABLE_PATH if
 * Chrome isn't in a standard place.
 *
 * lib/printables/__tests__/pdfs.test.ts fails when a PDF is older than its
 * artwork, based on the hashes this script saves. A printable whose images
 * can't be loaded from here (some networks block upload.wikimedia.org) is
 * skipped, and the site renders its PDF on request instead.
 */
import { spawn, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'
import { listPrintableSlugs, printableSourceHash } from './printable-source-hash.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT_DIR = path.join(ROOT, 'public/printables')
const MANIFEST = path.join(ROOT, 'lib/printables/pdf-manifest.json')
const PORT = 4179
const CONCURRENCY = 4

function chromePath() {
  const candidates = [
    process.env.PUPPETEER_EXECUTABLE_PATH,
    process.env.PLAYWRIGHT_BROWSERS_PATH && path.join(process.env.PLAYWRIGHT_BROWSERS_PATH, 'chromium'),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
  ]
  const found = candidates.find((p) => p && existsSync(p))
  if (!found) throw new Error('No Chrome found. Set PUPPETEER_EXECUTABLE_PATH.')
  return found
}

async function waitFor(url) {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(url)).ok) return
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 500))
  }
  throw new Error(`Server did not answer at ${url}`)
}

const all = listPrintableSlugs()
const wanted = process.argv.slice(2)
const unknown = wanted.filter((s) => !all.includes(s))
if (unknown.length) throw new Error(`Unknown printable: ${unknown.join(', ')}`)
const slugs = wanted.length ? wanted : all

let server
let base = process.env.BASE_URL
if (!base) {
  const next = path.join(ROOT, 'node_modules/next/dist/bin/next')
  const build = spawnSync(process.execPath, [next, 'build', '--turbopack'], { cwd: ROOT, stdio: 'inherit' })
  if (build.status !== 0) process.exit(build.status ?? 1)
  server = spawn(process.execPath, [next, 'start', '-p', String(PORT)], { cwd: ROOT, stdio: 'ignore' })
  base = `http://localhost:${PORT}`
}

let browser
try {
  await waitFor(`${base}/printables`)
  browser = await puppeteer.launch({ executablePath: chromePath(), headless: true, args: ['--no-sandbox'] })
  mkdirSync(OUT_DIR, { recursive: true })
  const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {}

  const queue = [...slugs]
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      for (let slug = queue.shift(); slug; slug = queue.shift()) {
        const page = await browser.newPage()
        const res = await page.goto(`${base}/printables/${slug}/print`, { waitUntil: 'load' })
        if (!res?.ok()) throw new Error(`${slug}: print page answered ${res?.status()}`)
        await page.evaluate(() => document.fonts.ready.then(() => undefined))
        const broken = await page.evaluate(() =>
          Array.from(document.querySelectorAll('.printable-print img'))
            .filter((img) => !(img.complete && img.naturalWidth > 0))
            .map((img) => img.src),
        )
        if (broken.length) {
          // Never commit a PDF with holes in it. Without a file here, the site
          // renders this one on request (app/api/printable-pdf).
          console.warn(`${slug}: SKIPPED, ${broken.length} image(s) did not load, e.g. ${broken[0]}`)
          await page.close()
          continue
        }
        const pdf = await page.pdf({ printBackground: true, preferCSSPageSize: true })
        writeFileSync(path.join(OUT_DIR, `${slug}.pdf`), pdf)
        manifest[slug] = printableSourceHash(slug)
        await page.close()
        console.log(`${slug}.pdf  ${Math.round(pdf.length / 1024)} KB`)
      }
    }),
  )

  const sorted = Object.fromEntries(all.filter((s) => manifest[s]).map((s) => [s, manifest[s]]))
  writeFileSync(MANIFEST, JSON.stringify(sorted, null, 2) + '\n')
} finally {
  await browser?.close()
  server?.kill()
}
