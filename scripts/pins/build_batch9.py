"""Trailstead Pinterest batch 9 (2026-12-17 to 2026-12-23), v3a / v3c alternating.
Picked from Search Console (28 days): gifts for campers, best tent for hot weather, how to break camp, best beginner cooler,
best family tents (re-pin, new image and title), plus new/seasonal pages: keeping feet warm, Presidents Day weekend camping.
Numbers come from the linked pages. Usage: /usr/bin/python3 scripts/pins/build_batch9.py"""
import csv, os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from build_pins import pin_v3a, pin_v3c, photo, contact_sheet, REPO

BATCH = "batch9"
OUT = os.path.join(REPO, "public", "pins", BATCH)
P = lambda n: os.path.join(OUT, f"{n}.jpg")
SITE = "https://www.trailsteadguide.com"
TIME = "14:00:00"
pins = []

GIFT = photo("photo-1485809052957-5113b0ff51af")
FEET = photo("photo-1687308115876-bbe40bb95ee6")
PRES = photo("photo-1742138373799-97b0bb524a41")
HOT = photo("photo-1584645530522-5de8caab591c")
BREAK = photo("photo-1526491109672-74740652b963")
TENT_BLUFF = photo("photo-1578645510447-e20b4311e3ce")
CAMPFIRE = photo("photo-1587547131116-a0655a526190")
BLUE_HOUR = photo("photo-1513781419235-2988ecacab83")
LANTERN = photo("photo-1603738397297-a374b78e9626")
TENT_DOOR = photo("photo-1504280390367-361c6d9f38f4")
RECGOV = photo("photo-1469474968028-56623f02e42e")
WARM = photo("photo-1537565266759-34bbc16be345")
FAN = lambda a, b, c: [(a, 20, 110, 460, 520, -8, "50% 50%"), (b, 520, 120, 450, 520, 7, "50% 50%"), (c, 190, 170, 620, 600, -2, "50% 50%")]

# 1. Dec 17  gifts for campers (re-pin, new image and title)
pin_v3a(P("gifts-v3a"), "25", "Dollar Gifts\nfor Campers Who\n[[Have It All]]",
        "Small add-ons, upgrades to $75 and bigger gifts they never buy themselves.",
        FAN(GIFT, CAMPFIRE, LANTERN), "3", "price<br>tiers", sticker_side="right", head_px=62)
pins.append(("gifts-v3a", "v3a", "/guides/gifts-for-campers",
             "Gifts for Campers Who Already Have the Gear: Under $25 to $75+", "Camping Gear Guides",
             "Shopping for a camper who owns everything? Skip the tent and pick the upgrades they never buy themselves: small add-ons under "
             "$25, useful upgrades from $25 to $75, bigger gifts and a park pass. Includes what to skip.",
             "2026-12-17", "gifts for campers, camping gifts, gifts for outdoorsy people, camping gift ideas, christmas gifts for campers"))

# 2. Dec 18  keep feet warm
pin_v3c(P("warm-feet-v3c"), FEET, "50% 50%",
        "Fix cold feet at camp", "Keep Your\n[[Feet]] Warm", 124,
        "Dry wool socks, loose boots and a hot bottle",
        [("1", "sleep-only<br>sock pair"), ("1", "hot water<br>bottle"), ("1", "dry wool<br>pair")],
        sticker_side="left", sticker_dy=-470)
pins.append(("warm-feet-v3c", "v3c", "/guides/how-to-keep-feet-warm-camping",
             "How to Keep Feet Warm Camping: Socks, Boots and a Hot Bottle", "Camping Skills",
             "Cold feet ruin a night in the tent. Learn why feet get cold first, which socks to pick, why loose boots keep you warmer, how "
             "to use warmers and a hot bottle safely and the evening routine that works for adults and kids.",
             "2026-12-18", "how to keep feet warm camping, cold feet camping, winter camping socks, cold weather camping tips, camping with kids in winter"))

# 3. Dec 19  Presidents Day weekend
pin_v3a(P("presidents-day-v3a"), "30", "Degrees Apart:\nPick Your Long\n[[Weekend Camp]]",
        "Warm regions book first and northern parks may be closed. Have a fallback.",
        FAN(PRES, RECGOV, BLUE_HOUR), "3", "day<br>weekend", sticker_side="left", head_px=60)
pins.append(("presidents-day-v3a", "v3a", "/guides/presidents-day-weekend-camping",
             "Presidents Day Weekend Camping With Kids: Where to Go and What to Pack", "Campsite Reservations & Trip Planning",
             "Planning a February long weekend? Warm-region campgrounds book first, parks up north may be closed and overnight lows can differ "
             "by 30 degrees. Pick a destination by the forecast low, pack for a short winter day and keep a fallback plan.",
             "2026-12-19", "presidents day weekend camping, winter camping with kids, long weekend camping trip, february camping, family camping planning"))

# 4. Dec 20  tent for hot weather
pin_v3c(P("hot-tent-v3c"), HOT, "50% 50%",
        "Beat the heat at camp", "Best Tent for\n[[Hot]] Weather", 100,
        "Mesh, vents, a fly-off setup and light fabric",
        [("10-15", "°F hotter<br>if dark"), ("1", "fly-off<br>setup"), ("1", "rule:<br>shade first")],
        sticker_side="left", sticker_dy=-470)
pins.append(("hot-tent-v3c", "v3c", "/guides/best-tent-for-hot-weather",
             "Best Tent for Hot Weather: Mesh, Vents and a Fly-Off Setup", "Camping Gear Guides",
             "Planning summer trips? See what keeps a tent cool: mesh percentage and placement, ceiling vents, the fly-off setup and why "
             "dark fabric can run 10 to 15 degrees hotter inside in peak sun. Plus top picks for heat and what to avoid.",
             "2026-12-20", "best tent for hot weather, cool camping tent, tent ventilation, summer camping tent, family tent with mesh"))

# 5. Dec 21  break camp
pin_v3a(P("break-camp-v3a"), "30", "Minutes Early:\nStart With\nthe [[Fire]]",
        "Then food, trash, a dry tent, a site sweep and a smart car load.",
        FAN(BREAK, TENT_DOOR, WARM), None, "", head_px=70)
pins.append(("break-camp-v3a", "v3a", "/guides/how-to-break-camp",
             "How to Break Camp: The Order That Keeps You Out of the Mess", "Camping Skills",
             "Leaving the campsite should not take all morning. Learn the order that works: put the fire out cold, pack the cooler and trash, "
             "break down a dry tent, sweep the site for Leave No Trace and load the car so you never unpack twice.",
             "2026-12-21", "how to break camp, camping checklist, leave no trace, packing up camp, camping tips for beginners"))

# 6. Dec 22  beginner cooler
pin_v3c(P("cooler-v3c"), CAMPFIRE, "50% 50%",
        "Compare ice retention and price", "Best Beginner\n[[Cooler]]", 112,
        "Three picks for your first family trip",
        [("7-10", "days of ice,<br>premium"), ("4-5", "days of ice,<br>Coleman"), ("3", "first-trip<br>picks")],
        sticker_side="left", sticker_dy=-470)
pins.append(("cooler-v3c", "v3c", "/compare/best-beginner-cooler",
             "Best Beginner Cooler for Camping: 3 First-Trip Picks Compared", "Camp Meals & Snacks",
             "Which cooler should you buy for your first family camping trip? Compare a compact classic, a full-size rolling cooler and a "
             "premium upgrade path on ice retention, capacity, weight and price, from 4 to 5 days of ice up to 7 to 10.",
             "2026-12-22", "best cooler for camping, beginner cooler, camping cooler comparison, cooler ice retention, family camping gear"))

# 7. Dec 23  best family tents (re-pin, new image and title)
pin_v3a(P("family-tents-v3a"), "5", "Best Family\nTents for\n[[2026]]",
        "From a $115 dome that pitches in 10 minutes to a pop-up cabin tent.",
        FAN(TENT_BLUFF, CAMPFIRE, BLUE_HOUR), "2", "min pop-up<br>setup", sticker_side="right", head_px=76)
pins.append(("family-tents-v3a", "v3a", "/guides/best-family-tent-for-beginners",
             "Best Family Tents for 2026: 5 Picks by Size, Setup Time and Price", "Family Camping for Beginners",
             "Buying your first family tent? Compare 5 picks for 2026, from a budget Coleman dome that sets up in about 10 minutes to a "
             "pop-up cabin tent for big families, with sizes, setup time and weather protection side by side.",
             "2026-12-23", "best family tent, family camping tent, 6 person tent, tent for beginners, camping gear for families"))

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
              "Trailstead Pinterest batch 9 (Dec 17 to Dec 23)", cols=4)
