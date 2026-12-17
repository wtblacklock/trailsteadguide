"""Trailstead Pinterest batch 7 (2026-12-03 to 2026-12-09), v3a / v3c alternating.
Picked from Search Console (28 days) and the season: holiday gift guides (stocking stuffers, under $50, campers who have
everything), no-cook meals, rainy-camping tents, plus the two newest off-season guides (gear storage, washing a sleeping bag).
Numbers come from the linked guide. Usage: /usr/bin/python3 scripts/pins/build_batch7.py"""
import csv, os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from build_pins import pin_v3a, pin_v3c, photo, contact_sheet, REPO

BATCH = "batch7"
OUT = os.path.join(REPO, "public", "pins", BATCH)
P = lambda n: os.path.join(OUT, f"{n}.jpg")
SITE = "https://www.trailsteadguide.com"
TIME = "14:00:00"
pins = []

BLUE_HOUR = photo("photo-1513781419235-2988ecacab83")
TARP_DUSK = photo("photo-1749008078593-418ca225b82b")
GIFT_HERO = photo("photo-1485809052957-5113b0ff51af")
NOCOOK = photo("photo-1692881552711-63ae590ce780")
RAIN = photo("photo-1571687949921-1306bfb24b72")
STORE = photo("photo-1476041800959-2f6bb412c8ce")
WASH = photo("photo-1558477280-1bfed08ea5db")
CAMPFIRE = photo("photo-1587547131116-a0655a526190")
LANTERN_TENT = photo("photo-1603738397297-a374b78e9626")
TENT_BLUFF = photo("photo-1578645510447-e20b4311e3ce")
TENT_DOOR = photo("photo-1504280390367-361c6d9f38f4")
GIRLS_TENT = photo("photo-1674230316788-d9c8b92f0d63")

# 1. Dec 3  stocking stuffers
pin_v3a(P("stocking-stuffers-v3a"), "25", "Dollar Camping\n[[Stocking]]\nStuffers",
        "Hand warmers, stormproof matches, a headlamp and a tick remover, all under $25.",
        [(CAMPFIRE, 20, 110, 460, 520, -8, "50% 50%"),
         (LANTERN_TENT, 520, 120, 450, 520, 7, "50% 50%"),
         (BLUE_HOUR, 190, 170, 620, 600, -2, "50% 50%")],
        "40", "hand warmer<br>pairs per box", sticker_side="right", head_px=70)
pins.append(("stocking-stuffers-v3a", "v3a", "/guides/camping-stocking-stuffers",
             "Camping Stocking Stuffers Under $25 That Campers Actually Use", "Gift Ideas for Campers",
             "Fill the stocking with small camping gifts that get used up: hand warmers, stormproof matches, fire starter cubes, a "
             "headlamp, a tick remover and a star finder, plus picks for kids. Every idea is under $25 at typical prices.",
             "2026-12-03", "camping stocking stuffers, camping gifts under 25, gifts for campers, camping gift ideas, stocking stuffers for outdoorsy"))

# 2. Dec 4  gifts under $50
pin_v3c(P("gifts-under-50-v3c"), TARP_DUSK, "50% 50%",
        "Real gear, not gimmicks", "Camping Gifts\nUnder [[$50]]", 104,
        "A vacuum bottle, power bank, water filter and more",
        [("50", "dollar<br>cap"), ("40", "oz vacuum<br>bottle"), ("20K", "mAh power<br>bank")],
        sticker_side="left", sticker_dy=-470)
pins.append(("gifts-under-50-v3c", "v3c", "/guides/camping-gifts-under-50",
             "Camping Gifts Under $50: Real Gear Campers Will Use", "Gift Ideas for Campers",
             "Shopping for a camper on a budget? These camping gifts under $50 are real gear: a vacuum bottle, power bank, first aid "
             "kit, water filter, camp stove and games for the whole family, with ideas for kids by age.",
             "2026-12-04", "camping gifts under 50, gifts for campers, camping gift guide, budget camping gifts, gifts for hikers"))

# 3. Dec 5  gifts for campers who have everything
pin_v3a(P("gifts-for-campers-v3a"), "80", "Dollar Park\nPass and More\nGifts for [[Campers]]",
        "The 2026 America the Beautiful pass is $80. Add small extras under $25 and bigger upgrades.",
        [(TENT_BLUFF, 20, 110, 460, 520, -8, "50% 50%"),
         (GIRLS_TENT, 520, 120, 450, 520, 7, "50% 50%"),
         (GIFT_HERO, 190, 170, 620, 600, -2, "50% 50%")],
        "25", "dollar add-ons<br>for stockings", sticker_side="left", head_px=62, number_px=300, head_left=470)
pins.append(("gifts-for-campers-v3a", "v3a", "/guides/gifts-for-campers",
             "Gifts for Campers Who Already Have the Gear: Upgrades and a Park Pass", "Gift Ideas for Campers",
             "What do you buy a camper who already owns a tent? Find the upgrades they never buy themselves, small add-ons under $25, "
             "bigger gifts, a national parks annual pass and gifts that are not gear, plus what to skip.",
             "2026-12-05", "gifts for campers, gifts for campers who have everything, camping gift ideas, national park pass gift, gifts for outdoorsy people"))

# 4. Dec 6  no-cook meals
pin_v3c(P("no-cook-meals-v3c"), NOCOOK, "50% 50%",
        "Rain day rescue", "No-Cook\n[[Camping]] Meals", 108,
        "Only a cooler and a picnic table",
        [("20", "meal and<br>snack ideas"), ("5", "min setup,<br>zero cooking"), ("3", "min<br>cleanup")],
        sticker_side="right", sticker_dy=-470)
pins.append(("no-cook-meals-v3c", "v3c", "/guides/no-cook-camping-meals-kids",
             "No-Cook Camping Meals for Kids: 20 Easy Ideas for Pack-Out Mornings and Rain Days", "Camp Meals & Snacks",
             "Too tired or too wet to cook at camp? Here are 20 no-cook camping meals and snacks that kids will actually eat, from "
             "breakfasts to dinners, with a packing plan that needs only a cooler and a picnic table.",
             "2026-12-06", "no cook camping meals, camping meals for kids, easy camping food, camping breakfast ideas, camping lunch ideas"))

# 5. Dec 7  store camping gear
pin_v3a(P("store-gear-v3a"), "20", "Minute Fix\nfor Off-Season\nGear [[Storage]]",
        "Dry the tent, loosen the sleeping bags and pull the batteries before winter.",
        [(BLUE_HOUR, 20, 110, 460, 520, -8, "50% 50%"),
         (TENT_DOOR, 520, 120, 450, 520, 7, "50% 50%"),
         (STORE, 190, 170, 620, 600, -2, "50% 50%")],
        "48", "hours damp and<br>mildew sets in", sticker_side="right", head_px=64, number_px=310)
pins.append(("store-gear-v3a", "v3a", "/guides/how-to-store-camping-gear",
             "How to Store Camping Gear for the Off-Season: Tent, Bags, Batteries and Fuel", "Camping Skills",
             "Put your camping gear away right this winter. Dry the tent before it grows mildew, store sleeping bags uncompressed, pull "
             "batteries before they corrode, follow the propane rules and use a bin system that survives the garage.",
             "2026-12-07", "how to store camping gear, off season camping gear storage, store a tent for winter, camping gear organization, camping tips"))

# 6. Dec 8  rainy tent
pin_v3c(P("rainy-tent-v3c"), RAIN, "50% 50%",
        "Stay dry in the rain", "Best Tent for\n[[Rainy]] Camping", 98,
        "Fly coverage matters more than the number",
        [("1.5K", "mm is enough<br>for most trips"), ("2K", "mm and up<br>for wet climates"), ("1K", "mm bare<br>minimum")],
        sticker_side="left", sticker_dy=-470)
pins.append(("rainy-tent-v3c", "v3c", "/guides/best-tent-for-rainy-camping",
             "Best Tent for Rainy Camping: Waterproof Rating Explained and Top Picks", "Camping Gear Guides",
             "What does a tent's hydrostatic head rating really mean? Learn why fly coverage and a bathtub floor matter more than the "
             "number, when 1500mm is enough, and which family tents keep you dry on a rainy camping trip.",
             "2026-12-08", "best tent for rain, rainy camping tent, waterproof tent rating, hydrostatic head explained, family camping tent"))

# 7. Dec 9  wash a sleeping bag
pin_v3a(P("wash-bag-v3a"), "1", "Wash Before\nWinter\n[[Storage]]",
        "Front-loader, gentle cycle, extra rinse, low heat. Never fabric softener.",
        [(TENT_BLUFF, 20, 110, 460, 520, -8, "50% 50%"),
         (CAMPFIRE, 520, 120, 450, 520, 7, "50% 50%"),
         (WASH, 190, 170, 620, 600, -2, "50% 50%")],
        "2", "hours to dry a<br>synthetic bag", sticker_side="right", head_px=80)
pins.append(("wash-bag-v3a", "v3a", "/guides/how-to-wash-a-sleeping-bag",
             "How to Wash a Sleeping Bag at Home Before Winter Storage", "Camping Skills",
             "Learn how to wash a sleeping bag at home without ruining the loft: pick the right washer, use a gentle technical wash, "
             "add an extra rinse, dry on low heat with tennis balls, and handle kid spills before you store it.",
             "2026-12-09", "how to wash a sleeping bag, clean sleeping bag, sleeping bag care, camping gear care, kids sleeping bag"))

HEADER = ["Title", "Media URL", "Pinterest board", "Thumbnail", "Description", "Link", "Publish date", "Keywords"]
rows = []
for f, style, path, title, board, desc, date, kw in pins:
    assert len(title) <= 100 and 150 <= len(desc) <= 400, (f, len(title), len(desc))
    utm = f"?utm_source=pinterest&utm_medium=social&utm_campaign={BATCH}&utm_content={f}"
    rows.append({"Title": title, "Media URL": f"{SITE}/pins/{BATCH}/{f}.jpg", "Pinterest board": board, "Thumbnail": "",
                 "Description": desc, "Link": f"{SITE}{path}{utm}", "Publish date": f"{date}T{TIME}", "Keywords": kw})
assert len({r["Link"] for r in rows}) == len(rows), "duplicate Link"
assert len({r["Publish date"] for r in rows}) == len(rows), "two pins on one date"
for r in rows:
    for v in r.values():
        assert "—" not in v and "–" not in v, "dash in CSV"
out_csv = os.path.join(REPO, "pinterest", BATCH, "pinterest-bulk-upload.csv")
os.makedirs(os.path.dirname(out_csv), exist_ok=True)
with open(out_csv, "w", newline="") as fh:
    w = csv.DictWriter(fh, fieldnames=HEADER)
    w.writeheader()
    w.writerows(rows)
print("wrote", out_csv)
contact_sheet([(P(f), f"{d[5:]}  {s}", f[:30]) for f, s, p, _, _, _, d, _ in pins],
              os.path.join(REPO, "pinterest", BATCH, "contact.jpg"),
              "Trailstead Pinterest batch 7 (Dec 3 to Dec 9)", cols=4)
