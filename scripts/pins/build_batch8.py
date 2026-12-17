"""Trailstead Pinterest batch 8 (2026-12-10 to 2026-12-16), v3a / v3c alternating.
Picked from Search Console (28 days): camping in 40 degree weather, kids sleeping bags, recreation.gov strategy (re-pins with
new images and titles), plus seasonal pages: national forest Christmas tree permits, New Year trip planning, staying warm in a
tent, and waterproofing a tent before spring. Numbers come from the linked guide. Usage: /usr/bin/python3 scripts/pins/build_batch8.py"""
import csv, os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from build_pins import pin_v3a, pin_v3c, photo, contact_sheet, REPO

BATCH = "batch8"
OUT = os.path.join(REPO, "public", "pins", BATCH)
P = lambda n: os.path.join(OUT, f"{n}.jpg")
SITE = "https://www.trailsteadguide.com"
TIME = "14:00:00"
pins = []

BLUE_HOUR = photo("photo-1513781419235-2988ecacab83")
HERO40 = photo("photo-1476041800959-2f6bb412c8ce")
KIDBAG = photo("photo-1674230316788-d9c8b92f0d63")
RECGOV = photo("photo-1469474968028-56623f02e42e")
TREE = photo("photo-1439871846984-851e435a999b")
TENT_DOOR = photo("photo-1504280390367-361c6d9f38f4")
WARM = photo("photo-1537565266759-34bbc16be345")
LANTERN_TENT = photo("photo-1603738397297-a374b78e9626")
TENT_BLUFF = photo("photo-1578645510447-e20b4311e3ce")
CAMPFIRE = photo("photo-1587547131116-a0655a526190")
RAIN = photo("photo-1571687949921-1306bfb24b72")
STORE = photo("photo-1476041800959-2f6bb412c8ce")
FAN = lambda a, b, c: [(a, 20, 110, 460, 520, -8, "50% 50%"), (b, 520, 120, 450, 520, 7, "50% 50%"), (c, 190, 170, 620, 600, -2, "50% 50%")]

# 1. Dec 10  40 degree weather (re-pin, new image and title)
pin_v3a(P("40-degree-v3a"), "10", "Degrees Under\nthe Forecast:\n[[40 Degree]] Camping",
        "Pick a bag rated 10 degrees below the low, and a pad of R 4 or more.",
        FAN(TENT_BLUFF, CAMPFIRE, HERO40), "4", "R-value<br>pad", sticker_side="right", head_px=64)
pins.append(("40-degree-v3a", "v3a", "/guides/camping-in-40-degree-weather",
             "Camping in 40 Degree Weather: The Bag, Pad and Layers You Need", "Camping Skills",
             "Is 40 degrees too cold to camp? Not if you stay dry, sleep on a pad of R 4 or more and pick a bag rated 10 degrees below "
             "the forecast low. See what to wear to bed, how to handle a night in the 30s and when to head home.",
             "2026-12-10", "camping in 40 degree weather, cold weather camping, camping in the 30s, sleeping bag temperature, fall camping tips"))

# 2. Dec 11  kids sleeping bags (re-pin)
pin_v3c(P("kids-bags-v3c"), KIDBAG, "50% 50%",
        "Match the bag to the night", "Best Kids\n[[Sleeping]] Bags", 112,
        "Rated 10 to 15 degrees below the coldest forecast",
        [("20", "degree<br>bag"), ("10", "degrees<br>below low"), ("30", "dollar<br>summer bag")],
        sticker_side="left", sticker_dy=-470)
pins.append(("kids-bags-v3c", "v3c", "/guides/best-camping-sleeping-bag-for-kids",
             "Best Kids Sleeping Bags for Camping: Which Temperature Rating to Buy", "Camping Gear Guides",
             "Not sure which sleeping bag your child needs? Buy a kid-sized bag rated 10 to 15 degrees below the coldest night. See top "
             "picks from a $30 summer bag to a 20 degree bag, plus what to buy for toddlers and growing kids.",
             "2026-12-11", "best kids sleeping bag, kids sleeping bag for camping, toddler sleeping bag, sleeping bag temperature rating, family camping gear"))

# 3. Dec 12  recreation.gov (re-pin)
pin_v3a(P("recgov-v3a"), "6", "Months Out:\nBook Your\n[[Summer]] Campsite",
        "Sites drop on a rolling window. Be logged in and ready before the drop.",
        FAN(RECGOV, BLUE_HOUR, TENT_BLUFF), "7", "a.m. Pacific<br>drop", sticker_side="left", head_px=70)
pins.append(("recgov-v3a", "v3a", "/guides/recreation-gov-reservation-strategy",
             "Recreation.gov Booking Strategy: Get a Campsite When Everything Is Full", "Campsite Reservations & Trip Planning",
             "Learn how the 6-month rolling window works, what time sites drop at 7 a.m. Pacific, how to build a backup list and what to "
             "do when nothing is open. A beginner playbook to book summer campsites at popular parks.",
             "2026-12-12", "recreation.gov reservations, how to book a campsite, campsite booking window, national park campground reservations, camping trip planning"))

# 4. Dec 13  national forest Christmas tree permit
pin_v3c(P("christmas-tree-v3c"), TREE, "50% 50%",
        "Family tree outing", "Cut Your Own\n[[Christmas]] Tree", 104,
        "A national forest permit and a day outside",
        [("6", "permit<br>rules"), ("7", "things<br>to bring"), ("5", "pm<br>sunset")],
        sticker_side="right", sticker_dy=-470)
pins.append(("christmas-tree-v3c", "v3c", "/guides/national-forest-christmas-tree-permit",
             "How to Cut a Christmas Tree on National Forest Land With Kids", "Camping Skills",
             "Want to cut your own tree this year? Learn how a national forest Christmas tree permit works, the rules that come with it, "
             "how to plan the winter drive and what to pack for a family tree outing, from a saw to a thermos.",
             "2026-12-13", "national forest christmas tree permit, cut your own christmas tree, christmas tree with kids, family christmas tradition, winter outdoor activities"))

# 5. Dec 14  plan a camping trip (New Year planning)
pin_v3a(P("plan-trip-v3a"), "3", "Weeks Out:\nPlan a Family\n[[Camping]] Trip",
        "Book the site first, test gear two weeks ahead and leave by 9am.",
        FAN(LANTERN_TENT, TENT_DOOR, BLUE_HOUR), "90", "minute<br>drive max", sticker_side="right", head_px=66)
pins.append(("plan-trip-v3a", "v3a", "/guides/how-to-plan-a-camping-trip",
             "How to Plan a Family Camping Trip: A 3-Week Step-by-Step Guide", "Family Camping for Beginners",
             "Planning a family camping trip for the new year? Follow a three-week runway: book a site close to home, test gear two weeks "
             "out, plan every meal and leave by 9am. Includes how far ahead to book popular parks.",
             "2026-12-14", "how to plan a camping trip, family camping planning, camping trip checklist, first camping trip, camping for beginners"))

# 6. Dec 15  stay warm in a tent
pin_v3c(P("stay-warm-v3c"), WARM, "50% 50%",
        "Fix the cold night", "Stay [[Warm]]\nin a Tent", 124,
        "Pad first, then bag, then bedtime routine",
        [("4", "R-value<br>pad"), ("10", "degrees<br>below low"), ("2", "a.m.<br>snack")],
        sticker_side="left", sticker_dy=-470)
pins.append(("stay-warm-v3c", "v3c", "/guides/how-to-stay-warm-in-a-tent-at-night",
             "How to Stay Warm in a Tent at Night: Pad, Bag, Layers and a Hot Bottle", "Camping Skills",
             "Cold nights in a tent are about the pad under you, the layers you wear and your bedtime routine. Learn the pad-first sleeping "
             "system, the hot bottle trick and the mistakes that cause cold nights, plus what to do at 2 a.m.",
             "2026-12-15", "how to stay warm in a tent, cold weather camping, tent camping in winter, sleeping pad r value, winter camping tips"))

# 7. Dec 16  waterproof a tent
pin_v3a(P("waterproof-v3a"), "3", "Steps to\nWaterproof\na [[Tent]]",
        "Hose-test the fly, seal leaking seams and re-apply the water-repellent coating.",
        FAN(TENT_DOOR, LANTERN_TENT, RAIN), "1", "hose<br>test", sticker_side="right", head_px=76)
pins.append(("waterproof-v3a", "v3a", "/guides/how-to-waterproof-a-tent",
             "How to Waterproof a Tent at Home: Clean, Seal Seams and Re-Proof", "Camping Skills",
             "Is your tent leaking? Learn how to waterproof a tent at home: test the rainfly with a hose, clean it, seal the seams, "
             "re-apply the water-repellent coating and know when the tent is past saving. Do it before spring trips.",
             "2026-12-16", "how to waterproof a tent, tent seam sealing, tent water repellent, tent maintenance, camping gear care"))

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
              "Trailstead Pinterest batch 8 (Dec 10 to Dec 16)", cols=4)
