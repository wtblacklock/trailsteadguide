// @vitest-environment node
/**
 * Enforces the `CLAUDE.md` style rule: no em dashes (U+2014) or en dashes
 * (U+2013) anywhere in site content.
 *
 * Why this is a test rather than a grep in the weekly audit. Six consecutive
 * site audits reported "0 dash violations" from `grep -P '\x{2014}'`, which in
 * a shell with `LANG` and `LC_ALL` unset runs PCRE without UTF-8 mode and
 * therefore matches *nothing at all* - the number was unverified, not clean.
 * The 2026-11-02 audit found the bug and recommended moving the check here,
 * next to the metadata budgets in `lib/guides/__tests__/seo-meta-limits.test.ts`,
 * where it cannot be defeated by the ambient locale.
 *
 * Scope is the three directories that produce rendered output. Deliberately
 * excluded:
 *   - `data/*.csv`     internal working spreadsheets; nothing reads them, and
 *                      `data/affiliate-coverage.csv` is operator-owned.
 *   - `scripts/`       build tooling, never shipped to a reader.
 * `types/` is included because its JSDoc describes plan fields that get
 * paraphrased into copy.
 */

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const EM_DASH = String.fromCharCode(0x2014)
const EN_DASH = String.fromCharCode(0x2013)
const SCANNED_DIRS = ['app', 'components', 'lib', 'types']

/** Vitest runs with the repo root as cwd (see `vitest.config.ts`). */
const REPO_ROOT = `${process.cwd()}/`

function sourceFiles(dir: string): string[] {
  const out: string[] = []
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry === '.next') continue
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) {
      out.push(...sourceFiles(full))
    } else if (entry.endsWith('.ts') || entry.endsWith('.tsx')) {
      out.push(full)
    }
  }
  return out
}

describe('CLAUDE.md style rule: no em or en dashes', () => {
  it('finds no em dash or en dash in app/, components/, lib/ or types/', () => {
    const files = SCANNED_DIRS.flatMap((d) => sourceFiles(join(REPO_ROOT, d)))

    // Guard the walker itself: a refactor that moves source out of these
    // directories should fail loudly here rather than silently scanning nothing.
    expect(files.length, 'expected to find source files to scan').toBeGreaterThan(200)

    const violations: string[] = []
    for (const file of files) {
      const lines = readFileSync(file, 'utf8').split('\n')
      lines.forEach((line, i) => {
        if (!line.includes(EM_DASH) && !line.includes(EN_DASH)) return
        const which = line.includes(EM_DASH) ? 'em dash' : 'en dash'
        violations.push(`${file.slice(REPO_ROOT.length)}:${i + 1} ${which}: ${line.trim().slice(0, 120)}`)
      })
    }

    expect(
      violations,
      `Use a plain hyphen (-) or restructure with a comma, colon or period:\n${violations.join('\n')}`,
    ).toEqual([])
  })
})
