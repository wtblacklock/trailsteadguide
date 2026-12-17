# Gear rotation candidates

Products spotted during the weekly gear-rotation pass that look worth a slot but
were not wired in yet. Each entry says what still needs to happen before it can
ship. Trim this file as items are actioned or go stale.

Last reviewed: 2026-12-11

## Resolved since last review

- `fwc-trash-can-wakeman` and `eno-doublenest-hammock`, flagged not-buyable on
  2026-12-07 (#232), both came back with a real Add to Cart button this week.
  Likely temporary stock gaps. No action needed.
- The `images-na.ssl-images-amazon.com` egress allowlist gap noted since
  2026-11-20 (4 failing images) appears resolved: `check-affiliate-images.mjs`
  now passes 135/135 with no failures, including the 4 previously-failing ids
  (`lodge-cast-iron-skillet`, `celestron-outland-binoculars`,
  `sawyer-extractor-pump-kit`, `fwc-tent-sundome`).

## Still unresolved: the STOVE-slot crisis from #225 (now entering week 2)

`node scripts/validate-affiliate-links.mjs --quiet` ran clean of robot-check
noise this week (139 OK, 4 not buyable, 0 broken, 0 unverified - a genuine,
full-registry result, not network noise). Re-confirmed, one week after #225
escalated it, with no human action taken yet and no newer gear-catalog PR
superseding it:

| ASIN | Registry id | Result | Weeks dead |
| --- | --- | --- | --- |
| B09HN1YW6V | `coleman-triton-2-burner` | No featured offers available | 2nd+ |
| B0009PUR5E | `coleman-1-burner` | No featured offers available | 2nd+ |
| B000KBH20U | `esbit-fire-cubes` | Currently unavailable | 3rd+ |
| B001F5H4I0 | `monofilament-fishing-line-8lb` | Currently unavailable | 2nd |

`coleman-triton-2-burner` and `coleman-1-burner` are the registry's only two
active `STOVE`-slot products. Per #225: 57 of 122 guides reference one or both
of them, plus `/compare/best-beginner-stove`. Nothing was changed in the
registry or any slot/template mapping this run (that stays a human call per
the hard rules), but two things worth flagging:

1. **The registry already has a verified-buyable stove sitting unused.**
   `stove-2-burner` (Camp Chef Everest 2X, ASIN B09KNVRDNQ, ~$210) still has a
   real Add to Cart button today, confirmed with a direct fetch, and is
   already used as the premium pick on both stove compare pages
   (`/compare/best-beginner-stove` and
   `/compare/camp-chef-everest-vs-coleman-classic-1-burner`). It just has
   `templateSlugs: []`, so it never reaches the 57 affected guide shelves. This
   looks like the most natural fix for the dead `coleman-triton-2-burner`
   slot, but wiring it in means reconciling two different recommendation
   systems (the legacy `lib/gear-sets.ts` / `lib/plan-templates.ts` path this
   id already lives in, versus the newer `data/guide-gear.ts` / templateSlugs
   path the 57 guides use), across 17+ files, plus the premium price tier
   (~$210 vs. the dead product's ~$108) may not fit every guide's "budget"
   framing. That reconciliation is a human call, not a mechanical swap.
2. **A second, independently verified option**, in case the human would
   rather not reuse the Everest 2X: Camp Chef Explorer 2-Burner, ASIN
   B0006VORDY, confirmed Add to Cart today at $159.99, 4.7 stars on 9,523
   ratings. Not added to the registry (there is already a live option above;
   adding a third stove entry risked more noise than help), but verified and
   ready if wanted.
3. **No live single-burner replacement found.** The dead `coleman-1-burner`
   ASIN (B0009PUR5E) is also duplicated under the legacy id
   `fwc-stove-coleman-1burner` (marked `deprecated: true`, still used on
   `/compare/camp-chef-everest-vs-coleman-classic-1-burner`), so that compare
   page is currently showing a dead buy link on its budget side too. Checked
   Coleman's own site directly: its Bottle Top, Classic, and Triton propane
   stove lines are all listed "Out of Stock" there as well, which reads like a
   genuine manufacturer-side shortage rather than an Amazon-specific gap. No
   ASIN was invented or guessed.

Not merging #225, and not touching the registry's STOVE-slot wiring myself -
flagging it again, now a week overdue, since it is blocking real affiliate
revenue on over half the guide catalog.

## Closed this week

- `poison-ivy-oak-and-sumac-in-kids` had the thinnest shelf in the registry (one
  generic first-aid-kit entry) despite its own body copy recommending
  "Calamine lotion or hydrocortisone cream." Verified a real, well-reviewed
  match via a direct fetch - Caladryl Calamine Lotion, 6 fl oz (ASIN
  B00KM2P7DQ, $6.74, 4.6 stars on 7,809 ratings, Add to Cart confirmed) - added
  to the registry as `caladryl-calamine-lotion` and wired into that guide's
  `SAFETY` slot alongside the existing first aid kit. Low-risk, single-guide
  addition, not a multi-system slot change.

## Not yet verified

- NEMO Aurora Highrise 6P (family tent). Still not checked; this run's Amazon
  time went to the stove crisis and the poison-ivy gap instead. Before adding,
  verify a variant ASIN with Add to Cart and a price, and compare it against
  `kelty-wireless-6` and `core-6p-instant-cabin`.
- Reusable ice packs for `how-to-pack-a-cooler`. Its shelf is three coolers and
  nothing else, while the copy leans on block ice. Not sourced this week,
  same reason as above.

## Rotation note

This run used the full validator against the entire registry (clean of
robot-check noise - see table above), rather than a size-based slice, since
the escalated stove finding from #225 made a full re-check worth it. Next
run can go back to a rotating slice unless the stove situation is still
unresolved.
