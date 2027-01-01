/**
 * Offline structured-data rules. Google's Rich Results Test can't be reached
 * from CI or the scheduled-task sandbox, so this checks the same documented
 * required fields against the JSON-LD we actually emit.
 *
 * Sources: developers.google.com/search/docs/appearance/structured-data/
 * (article, breadcrumb, carousel, faqpage, product-snippet).
 */

export const SITE_ORIGIN = 'https://www.trailsteadguide.com'

const SCRIPT_RE = /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g

/** Every top-level JSON-LD node in a page, with `@graph` flattened. */
export function extractNodes(html) {
  const nodes = []
  const errors = []
  for (const [, raw] of html.matchAll(SCRIPT_RE)) {
    try {
      const data = JSON.parse(raw)
      for (const block of Array.isArray(data) ? data : [data]) {
        if (block['@context'] !== 'https://schema.org') errors.push('JSON-LD block has no schema.org @context')
        nodes.push(...(block['@graph'] ?? [block]))
      }
    } catch (e) {
      errors.push(`unparseable JSON-LD: ${e.message}`)
    }
  }
  return { nodes, errors }
}

const isAbsolute = (u) => typeof u === 'string' && /^https:\/\/[^\s]+$/.test(u)
const isText = (v) => typeof v === 'string' && v.trim().length > 0
const asArray = (v) => (v === undefined ? [] : Array.isArray(v) ? v : [v])

function checkPositions(type, items, errors) {
  items.forEach((it, i) => {
    if (it.position !== i + 1) errors.push(`${type}: item ${i + 1} has position ${it.position}`)
  })
}

function checkOffer(offer, today, errors) {
  if (offer['@type'] === 'AggregateOffer') {
    if (!(Number(offer.lowPrice) >= 0)) errors.push('AggregateOffer: missing lowPrice')
    if (!isText(offer.priceCurrency)) errors.push('AggregateOffer: missing priceCurrency')
    for (const o of asArray(offer.offers)) checkOffer(o, today, errors)
    return
  }
  if (offer.price === undefined || !(Number(offer.price) >= 0)) errors.push('Offer: missing price')
  if (!isText(offer.priceCurrency)) errors.push('Offer: missing priceCurrency')
  if (offer.priceValidUntil && offer.priceValidUntil < today) errors.push(`Offer: priceValidUntil ${offer.priceValidUntil} is past`)
}

const RULES = {
  Article(n, _ctx, errors) {
    if (!isText(n.headline)) errors.push('Article: missing headline')
    for (const f of ['datePublished', 'dateModified']) {
      if (Number.isNaN(Date.parse(n[f]))) errors.push(`Article: bad ${f}`)
    }
    if (n.dateModified < n.datePublished) errors.push('Article: dateModified is before datePublished')
    for (const f of ['author', 'publisher']) if (!n[f]) errors.push(`Article: missing ${f}`)
    for (const img of asArray(n.image)) if (!isAbsolute(img)) errors.push(`Article: image is not absolute: ${img}`)
  },
  BreadcrumbList(n, _ctx, errors) {
    const items = asArray(n.itemListElement)
    if (items.length < 2) errors.push('BreadcrumbList: fewer than 2 items')
    checkPositions('BreadcrumbList', items, errors)
    for (const it of items) {
      if (!isText(it.name)) errors.push('BreadcrumbList: item missing name')
      if (!isAbsolute(it.item)) errors.push(`BreadcrumbList: item URL is not absolute: ${it.item}`)
    }
  },
  FAQPage(n, _ctx, errors) {
    const qs = asArray(n.mainEntity)
    if (qs.length === 0) errors.push('FAQPage: no questions')
    for (const q of qs) {
      if (!isText(q.name)) errors.push('FAQPage: question missing name')
      if (!isText(q.acceptedAnswer?.text)) errors.push(`FAQPage: no answer for "${q.name}"`)
    }
    if (new Set(qs.map((q) => q.name)).size !== qs.length) errors.push('FAQPage: duplicate question')
  },
  HowTo(n, _ctx, errors) {
    if (!isText(n.name)) errors.push('HowTo: missing name')
    if (asArray(n.step).length === 0) errors.push('HowTo: no steps')
    for (const s of asArray(n.step)) if (!isText(s.text)) errors.push(`HowTo: step "${s.name}" has no text`)
    if (n.totalTime && !/^P(?=\d|T\d)(\d+D)?(T(\d+H)?(\d+M)?)?$/.test(n.totalTime)) errors.push(`HowTo: bad totalTime ${n.totalTime}`)
  },
  ItemList(n, ctx, errors) {
    const items = asArray(n.itemListElement)
    if (items.length === 0) errors.push('ItemList: empty')
    checkPositions('ItemList', items, errors)
    const urls = items.map((it) => it.url).filter(Boolean)
    if (new Set(urls).size !== urls.length) errors.push('ItemList: duplicate URL')
    for (const u of urls) {
      if (!u.startsWith(`${SITE_ORIGIN}/`)) errors.push(`ItemList: URL is on another domain: ${u}`)
      const [page, hash] = u.split('#')
      if (hash && page === `${SITE_ORIGIN}${ctx.path}` && !ctx.html.includes(`id="${hash}"`)) {
        errors.push(`ItemList: no element with id="${hash}"`)
      }
    }
  },
  CollectionPage(n, ctx, errors) {
    if (n.mainEntity) RULES.ItemList(n.mainEntity, ctx, errors)
  },
  Product(n, ctx, errors) {
    if (!isText(n.name)) errors.push('Product: missing name')
    if (!n.offers && !n.review && !n.aggregateRating) errors.push(`Product: "${n.name}" needs offers, review or aggregateRating`)
    for (const o of asArray(n.offers)) {
      const own = []
      checkOffer(o, ctx.today, own)
      errors.push(...own.map((e) => `${e} ("${n.name}")`))
    }
  },
}

/** Only-once types: a second copy makes Google drop or flag the rich result. */
const SINGLETONS = ['FAQPage', 'Article', 'BreadcrumbList', 'HowTo']

function collectRefs(value, refs) {
  if (Array.isArray(value)) value.forEach((v) => collectRefs(v, refs))
  else if (value && typeof value === 'object') {
    const keys = Object.keys(value)
    if (keys.length === 1 && keys[0] === '@id') refs.add(value['@id'])
    else keys.forEach((k) => collectRefs(value[k], refs))
  }
}

/** Returns a list of problems for one page; empty means clean. */
export function checkPage({ path, html, today = new Date().toISOString().slice(0, 10) }) {
  const { nodes, errors } = extractNodes(html)
  const ctx = { path, html, today }
  for (const n of nodes) RULES[n['@type']]?.(n, ctx, errors)
  for (const t of SINGLETONS) {
    if (nodes.filter((n) => n['@type'] === t).length > 1) errors.push(`${t}: emitted more than once`)
  }
  const refs = new Set()
  collectRefs(nodes, refs)
  const ids = new Set(nodes.map((n) => n['@id']).filter(Boolean))
  for (const r of refs) if (!ids.has(r)) errors.push(`reference to undefined @id ${r}`)
  return [...new Set(errors)]
}
