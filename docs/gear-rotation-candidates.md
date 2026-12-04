# Gear rotation candidates

Products spotted during the weekly gear-rotation pass that look worth a slot but
were not wired in yet. Each entry says what still needs to happen before it can
ship. Trim this file as items are actioned or go stale.

Last reviewed: 2026-12-04

## Resolved since last review

- Four of the eleven products flagged not-buyable on 2026-12-02 came back clean
  this run: `drytote-desiccant-packs`, `first-alert-ez-fire-spray`,
  `sawyer-squeeze-water-filter`, `sabre-frontiersman-max-bear-spray`. All four now
  show a real Add to Cart button. No action needed - likely temporary stock gaps,
  as the 2026-12-02 note guessed.
- `kelty-cosmic-20-down` no longer shows up in the validator's not-buyable list.
  Not a restock - it carries `deprecated: true` in the registry (replaced by
  `teton-celsius-xxl-0` back on 2026-10-30) and the validator skips deprecated
  entries, so this is just the script correctly ignoring a listing nobody links to
  anymore.
- Both dead products carried in this file since 2026-11-06/09 were replaced by
  human-driven PRs before the 2026-12-02 run: `reliance-aqua-tainer-7gal-2pack` got
  a new ASIN in #202, `heavy-duty-aluminum-foil` in #198. No action needed.
- The stale #189 ("2026-11-13 audit blocked") was closed - the full network block
  it described (egress proxy rejecting amazon.com entirely) is fixed. Direct
  requests to `www.amazon.com` now succeed.

## Known environment limitation: bulk Amazon checks still get robot-checked

Connectivity is no longer fully blocked, but this container's egress IP still gets
Amazon's robot-check page on most automated requests, especially after a burst of
sequential ones (`validate-affiliate-links.mjs` and `check-affiliate-images.mjs`
both make >100 rapid requests). This week: a single isolated request succeeds
reliably; a run of 10+ requests even with 4-12s spacing between them gets
robot-checked on ~90-95% of them, worse after an earlier burst. This is Amazon's
bot defense, not a dead listing - a `[503]` or `unverified` result from either
script is not evidence anything is broken. Only a confirmed `not-buyable` (no buy
box) or a genuine 404 is actionable, and neither script found any this week.

Update 2026-12-04: the bulk validator run itself was clean again (0 unverified,
same as 2026-12-02), so the not-buyable table above is solid. The block is
specifically on *sourcing new candidates* afterward - both an Amazon search-results
page and direct lookups of specific candidate-ASIN product pages (an attempt to
verify a guessed ASIN before ever writing it into the registry, not to invent one)
got "Access restricted" / robot-check / `503` on every try this run, same as every
week since 2026-11-13. Bulk re-verification of already-known ASINs keeps working;
discovering replacement ASINs from this container does not.

Separately, `check-affiliate-images.mjs` fails 4 images every run, all on the
legacy `images-na.ssl-images-amazon.com` domain: the egress proxy itself rejects
that host (`connect_rejected`, HTTP 403), confirmed with a direct `curl`. This is
an allowed-hosts gap, not a broken image - `m.media-amazon.com` (used by nearly
everything else in the registry) works fine. A human with environment access
should add `images-na.ssl-images-amazon.com` to the allowed hosts, or the 4
affected entries (`lodge-cast-iron-skillet`, `celestron-outland-binoculars`,
`sawyer-extractor-pump-kit`, `fwc-tent-sundome`) can be migrated to the modern
domain next time someone is verifying them anyway.

## This week's audited slice (2026-11-20)

Rather than a size-based slice of the ~127 active products, this week targeted the
21 active entries with no recorded `affiliateUrl` (they fall back to a bare
`/dp/<ASIN>` link via `getProductUrl()` and have likely never been individually
re-verified): `eurmax-galvanized-tent-stakes`, `fwc-trash-can-wakeman`,
`opinel-no7-folding-knife`, `reflective-guyline-50ft`, `suunto-a10-compass`,
`eno-doublenest-hammock`, `lodge-cast-iron-skillet`, `pull-through-knife-sharpener`,
`mineral-oil-food-safe`, `celestron-outland-binoculars`,
`leukotape-blister-prevention`, `tackle-box-lure-assortment`, `lodge-dutch-oven`,
`fishing-forceps-hemostat`, `gsi-backpack-bocce`, `team-scrimmage-vests-12pack`,
`lawn-bowling-skittles-set`, `stove-2-burner`, `cooler-basic`,
`fwc-lantern-consciot`, `fwc-sleeping-bag-mallome`.

Result: `lodge-cast-iron-skillet` (B00006JSUA) came back with a genuine Add to Cart
page - title "Lodge Pre-Seasoned Cast Iron Skillet, PFAS-Free, 10.25 Inches", price
$23 (recorded `~$20`, close enough, no change needed). The other 20 hit the
robot-check wall above on every attempt (several retried with 4-15s spacing) and
could not be positively verified either way. None showed "Currently unavailable" or
a 404, so there is no evidence any of them are dead - just unconfirmed. Next
reviewer: try these 20 again, ideally from a normal browser session
(`--browser-audit` snippet) rather than this container.

## Needs a replacement (validator, 2026-12-04)

`node scripts/validate-affiliate-links.mjs --quiet` ran clean of robot checks again
this week (134 OK, 8 not buyable, 0 broken, 0 unverified) - a full-registry run, not
a slice, same as 2026-12-02. These are real product-page results:

| ASIN | Registry id | Result |
| --- | --- | --- |
| B09HN1YW6V | `coleman-triton-2-burner` | No featured offers available (2nd week running) |
| B0009PUR5E | `coleman-1-burner`, `fwc-stove-coleman-1burner`\* | Currently unavailable (2nd week running) |
| B00VFGKUIK | `core-6p-instant-cabin` (both the ASIN and its `amzn.to/4hYGaE3` link) | Currently unavailable (**new this week**) |
| B09MWHG3ZT | `graco-pack-n-play-on-the-go` | Currently unavailable (2nd week running) |
| B000KBH20U | `esbit-fire-cubes` | Currently unavailable (2nd week running) |
| B0G98MMGL9 | `kelty-space-cadet-40` | Currently unavailable (2nd week running) |
| B01GTP417C | `eno-doublenest-hammock` | Currently unavailable (2nd week running) |

\* `fwc-stove-coleman-1burner` is already `deprecated: true` (same ASIN as
`coleman-1-burner`); only the active `coleman-1-burner` entry needs a human to act
on it.

**Flagging this one loudly:** the registry has exactly two `STOVE`-slot products -
`coleman-triton-2-burner` and `coleman-1-burner` - and both are now dead at the same
time. Counting `data/guide-gear.ts`: 57 of 122 guides reference one or both
(34 only the Triton, 5 only the 1-burner, 18 both), so a working stove
recommendation has quietly dropped off every one of those 57 gear shelves, plus
`/compare/best-beginner-stove`, with no live fallback product in the registry to
swap to automatically. This needs a human's attention this week, not just a
routine rotation note.

`core-6p-instant-cabin` is also higher-stakes than a typical single-guide swap: it's
wired into all four base templates (`backyard-test`, `easy-family-basecamp`,
`first-night-camp`, `first-weekend-camp`) via `templateSlugs`, and it's itself a
prior replacement (its own description says it replaced "the discontinued Fanttik
Zeta C6 Pro") - so this would be its second death.

No replacement was sourced for any of these this run. Both the Amazon search page
and direct lookups of specific candidate-ASIN pages (to avoid guessing - a real fetch
would have confirmed or rejected each candidate before anything was written into the
registry) returned "Access restricted" / robot-check / `503` from this container on
every attempt after the clean validator pass, the same persistent limitation noted
in this file since 2026-11-13. A human with a normal browser should source
replacements for the stove category first, then `core-6p-instant-cabin`.

## Needs a human decision

Optional: `kidde-portable-co-alarm` now points at `B0G1CR88J9` ($24.97, 4.6 stars
on 408 ratings). The older, much more reviewed listing of the same AA battery Kidde
alarm, `B004Y6V5CI`, was verified 2026-10-26: In Stock, Add to Cart, $27.97, 4.7
stars on 19,945 ratings, image
`https://m.media-amazon.com/images/I/71Q2PU+ZWVL._AC_SL1500_.jpg`. Switching would
push it just over the "Stocking stuffers under $25" band on `/guides/gifts-for-campers`,
so it is left as-is.

## Not yet verified

- NEMO Aurora Highrise 6P (family tent). Outdoor Life's family-tent roundup lists it
  as a strong pick for smaller families, alongside picks the registry already covers.
  Not checked this week either - this run's Amazon time went to re-verifying the
  21-item slice above, not sourcing new candidates (see hard rule: at most 1-2 new
  products per run, and only once verified). Before adding it, verify a variant ASIN
  with Add to Cart and a price, and compare it against `kelty-wireless-6` and
  `core-6p-instant-cabin`.

- Reusable ice packs for `how-to-pack-a-cooler`. Its shelf is three coolers and
  nothing else, while the copy leans on block ice. A long-lasting, well-reviewed
  cooler ice pack set would round it out. Not sourced this week, same reason as above.

- `poison-ivy-oak-and-sumac-in-kids` has the thinnest gear shelf in the registry -
  one generic first-aid-kit entry (`thriad-first-aid-430`) - while its own body copy
  explicitly names "Calamine lotion or hydrocortisone cream" as the first treatment
  and nothing in the registry covers either. A real, well-reviewed calamine lotion
  or hydrocortisone anti-itch cream would directly match the guide's own advice.
  Not sourced this week - same Amazon-search block as above, and this run's limited
  working fetches went to the higher-impact stove/tent findings instead. Good
  candidate for next week once search access is working again.

## Video candidates skipped

`setup-order`, `constellations-by-season` and `using-red-light-at-camp` still have
no video. The only credible hit this week was a Cerritos Library "Constellations"
session with NASA's Universe of Learning (`lNY4QeYa4XE`, oEmbed valid), but it is
a craft-focused library program, not a seasonal sky guide, so it was not wired in.

## Closed this week

- `how-to-start-a-campfire` was missing a fire extinguisher. On 2026-11-02
  `first-alert-ez-fire-spray` (B001229JCU, 4.8 stars on 12,703 ratings, $11.98,
  Add to Cart verified) was added to the registry and to that guide's shelf.
- `easy-family-camping-meals` and `camping-meal-plan-family` had 3-product shelves
  while their copy tells readers to cook in "one large skillet". On 2026-11-06 the
  existing `lodge-cast-iron-skillet` was added to both shelves (no new ASIN).
