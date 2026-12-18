import type { Printable } from './types'

/**
 * The full printable catalogue. Each entry corresponds to a free,
 * email-gated, one-page reference card downloadable from
 * /printables/<slug>. New entries appear in the index page, the sitemap,
 * and llms.txt automatically.
 */
export const PRINTABLES: Printable[] = [
  {
    slug: 'northern-hemisphere-constellation-wheel',
    category: 'stargazing',
    title: 'Northern Hemisphere Constellation Wheel',
    description:
      'A free printable star chart showing major constellations by season - spring, summer, fall, winter - for backyard and campsite stargazing.',
    tagline:
      'A two-page printable, front and back. Four seasonal sky maps. Polaris in the center of every view, with the major constellations placed where you’ll actually see them.',
    whatYouGet: [
      'Four quadrant sky maps - spring, summer, fall, winter - sized to fold flat in a pack',
      'The Big Dipper, Cassiopeia, Orion, the Summer Triangle, and 8+ more major constellations',
      'A short "how to read this" sidebar so it works the first time out',
      'Letter / A4 sized, front & back, printed in a single ink-friendly color pass',
    ],
    useCases: [
      'A camp activity for kids that doesn’t need a phone',
      'Something to clip to the fridge so you actually go outside on the next clear night',
      'A reference card for a first stargazing trip',
    ],
    formatNote: 'Single-sheet printable · front & back · Letter / A4 · Free with email signup',
    datePublished: '2026-04-27',
    relatedSkillPath: 'stargazing/reading-a-star-chart',
    relatedGuideSlug: 'first-night-camping-guide',
    relatedProductIds: ['planisphere', 'celestron-outland-binoculars'],
  },
  {
    slug: 'camp-cooking-conversion-card',
    category: 'cooking',
    title: 'Camp Cooking Conversion Card',
    description:
      'A free printable cooking reference card - water-to-grain ratios, foil-pack times, kitchen conversions, and altitude boil-time notes for camp meals.',
    tagline:
      'One page. Every conversion and ratio camp cooks reach for, plus foil-pack times that actually work over coals.',
    whatYouGet: [
      'Cup, oz, tablespoon, teaspoon, and milliliter conversions',
      'Water-to-grain ratios for rice, pasta, oatmeal, couscous, and quinoa',
      'Foil-pack cook times for coals, embers, and a hot grate',
      'Boil-time adjustments for altitude (every 1,000 ft of elevation matters)',
      'Daily calorie targets for an active camper by activity level',
      'Letter / A4 sized, one-color print',
    ],
    useCases: [
      'Clip to the cooler lid before the trip',
      'Hand to a cooking partner who hasn’t camped before',
      'Reference at altitude when home boil times stop matching',
    ],
    formatNote: 'Single-page printable · Letter / A4 · Free with email signup',
    datePublished: '2026-04-27',
    relatedSkillPath: 'cooking/two-burner-stove-basics',
    relatedGuideSlug: 'first-camping-trip-checklist',
    relatedProductIds: ['lodge-cast-iron-skillet'],
  },
  {
    slug: 'backyard-test-checklist',
    category: 'planning',
    title: 'Backyard Test Pre-Flight Checklist',
    description:
      'A free one-page checklist for the night-before backyard tent test - what to set up, what to test, and what to learn before the real trip.',
    tagline:
      'The checklist that turns "we have all the gear" into "we know all the gear works." Run it the weekend before any real trip.',
    whatYouGet: [
      'Pre-trip gear test list - tent, stove, headlamps, sleeping pads, lanterns',
      'A sunset-to-sunrise schedule for a real overnight in the yard',
      'A skip-this-test rubric for when you genuinely don’t need it',
      'Three things you’ll only learn by sleeping outside one night',
      'Letter / A4 sized, fits on a fridge clip',
    ],
    useCases: [
      'The week before a first family camping trip',
      'After buying any new shelter or sleep gear',
      'A low-stakes way to ease nervous kids into camping',
    ],
    formatNote: 'Single-page printable · Letter / A4 · Free with email signup',
    datePublished: '2026-04-27',
    relatedSkillPath: 'shelter/pitching-a-tent',
    relatedGuideSlug: 'first-camping-trip-checklist',
  },
  {
    slug: 'knot-reference-card',
    category: 'knots',
    title: 'Camp Knots Reference Card',
    description:
      'A free printable knot card with four essential camping knots - square knot, bowline, taut-line hitch, and clove hitch - with steps and use cases.',
    tagline:
      'The four camp knots a kid can master in an afternoon. Diagram, steps, and use case for each - all on one page.',
    whatYouGet: [
      'Square knot - for joining two equal-diameter ropes',
      'Bowline - the rescue loop that never slips',
      'Taut-line hitch - adjustable tension for tent guy lines',
      'Clove hitch - the quick anchor for a tarp ridgeline',
      'Letter / A4 sized, with attributed diagrams sourced from Wikimedia Commons',
    ],
    useCases: [
      'Teach a kid the four most-useful camp knots in one sitting',
      'Carry in a pack as the rope-work cheat sheet',
      'Hand to a Scout working on basic knots',
    ],
    formatNote: 'Single-page printable · Letter / A4 · Free with email signup',
    datePublished: '2026-04-27',
    relatedSkillPath: 'knots/square-knot',
    relatedGuideSlug: 'first-camping-trip-checklist',
    relatedProductIds: ['paracord-550-50ft'],
  },
  {
    slug: 'fire-starting-checklist',
    category: 'fire',
    title: 'Fire-Starting Checklist',
    description:
      'A free printable fire-starting checklist with the tinder-kindling-fuelwood stack, lighting steps, and the drown-stir-drown extinguish protocol.',
    tagline:
      'Build, light, maintain, extinguish. The four-stage fire process every camper should know, printed front and back.',
    whatYouGet: [
      'The three-tier wood stack: tinder, kindling, fuelwood - sizes and quantities',
      'Teepee vs log cabin build comparison',
      'The light sequence - under the tinder bundle, not above',
      'The drown-stir-drown extinguish protocol with safety call-outs',
      'Letter / A4 sized, front & back, one-color print',
    ],
    useCases: [
      'Hand to a kid old enough to build their first fire',
      'Carry in a glove-box first-aid kit as a quick reference',
      'Brief a co-camper before a trip',
    ],
    formatNote: 'Single-sheet printable · front & back · Letter / A4 · Free with email signup',
    datePublished: '2026-04-27',
    relatedSkillPath: 'fire/starting-a-fire',
    relatedGuideSlug: 'first-camping-trip-checklist',
    relatedProductIds: ['coghlans-solid-fuel-tablets'],
  },
  // ── New printables ────────────────────────────────────────────────────────
  {
    slug: 'animal-track-id-card',
    category: 'kids',
    title: 'Animal Track ID Card',
    description:
      'A free printable animal track identification card for 8 common North American animals - deer, raccoon, rabbit, squirrel, fox, coyote, black bear, and skunk - with track sizes and field notes.',
    metaDescription:
      'A free printable track ID card for 8 common North American animals, from deer and raccoon to black bear and skunk, with track sizes and field notes.',
    tagline:
      'Eight animals. Eight tracks. Fold it into a pocket and know what walked through camp last night.',
    whatYouGet: [
      'Track patterns for 8 common North American animals with size in inches',
      'Front and hind foot differences where they matter for ID',
      'Key field markers: gait pattern, claw visibility, toe count',
      '"What to do" notes for bear and coyote sightings',
      'Letter / A4 sized, front & back, one-color print',
    ],
    useCases: [
      'Morning nature walk around the campsite - pairs with the Animal Track Hunt activity',
      'Field reference near water, mud, or soft trail edges where tracks appear',
      'A structured nature lesson for kids who need something to look for',
    ],
    formatNote: 'Single-sheet printable · front & back · Letter / A4 · Free with email signup',
    datePublished: '2026-05-01',
    relatedSkillPath: 'hiking/day-hike-essentials',
    relatedGuideSlug: 'camping-with-kids-first-time',
    relatedProductIds: ['field-guide-animal-tracks', 'nature-journal-art-kit'],
  },
  {
    slug: 'nature-scavenger-hunt-card',
    category: 'kids',
    title: 'Nature Scavenger Hunt Card',
    description:
      'A free printable nature scavenger hunt checklist - 24 things to find at any campsite or trail, sorted into easy, medium, tricky, and bonus tiers for kids of all ages.',
    metaDescription:
      'A free printable nature scavenger hunt: 24 things to find at any campsite or trail, sorted into easy, medium, tricky and bonus tiers for kids of all ages.',
    tagline:
      '24 things to find. Works on any trail, in any forest. The first kid done has to help the youngest find theirs.',
    whatYouGet: [
      '24 items across four difficulty tiers: easy, medium, tricky, and bonus',
      'Checkbox format - print, fold, tuck in a pocket',
      'Works anywhere in North America - no region-specific items',
      'A short scoring guide and tie-breaker rule',
      'Letter / A4 sized',
    ],
    useCases: [
      'The Nature Scavenger Hunt activity - this is the card it uses',
      'Any slow afternoon at camp when energy is low',
      'A structured first hike for kids who need something to look for',
    ],
    formatNote: 'Single-page printable · Letter / A4 · Free with email signup',
    datePublished: '2026-05-01',
    relatedSkillPath: 'hiking/day-hike-essentials',
    relatedGuideSlug: 'camping-with-kids-first-time',
    relatedProductIds: ['nature-journal-art-kit'],
  },
  {
    slug: 'night-sky-bingo',
    category: 'kids',
    title: 'Night Sky Bingo Card',
    description:
      'A free printable night sky bingo card - a 5×5 grid of 25 sky objects and events to spot, from the Big Dipper and shooting stars to satellites and the Milky Way core.',
    metaDescription:
      'A free printable night sky bingo card: a 5×5 grid of 25 things to spot, from the Big Dipper and shooting stars to satellites and the Milky Way core.',
    tagline:
      'A bingo card for the sky. Takes one clear night. Works best far from city lights - or in a backyard on a dark night.',
    whatYouGet: [
      'A 5×5 bingo grid with 25 sky objects sorted easy to hard',
      'Short descriptions so you know exactly what you\'re looking for',
      'A FREE center square: name any constellation you can see',
      'Tips for spotting the hardest squares: Milky Way, ISS, meteor',
      'Letter / A4 sized',
    ],
    useCases: [
      'Pair with the Night Sound Bingo activity for a full dark-hours session',
      'Pair with the Finding Constellations skill for a guided first look',
      'Keep kids engaged around the fire while adults stargaze',
    ],
    formatNote: 'Single-page printable · Letter / A4 · Free with email signup',
    datePublished: '2026-05-01',
    relatedSkillPath: 'stargazing/finding-constellations',
    relatedGuideSlug: 'first-night-camping-guide',
    relatedProductIds: ['planisphere', 'celestron-outland-binoculars'],
  },
  {
    slug: 'shadow-puppet-hand-guide',
    category: 'kids',
    title: 'Shadow Puppet Hand Guide',
    description:
      'A free printable shadow puppet guide with hand-position diagrams for 8 animals - dog, rabbit, bird, butterfly, fox, bear, deer, and snake - for campfire and lantern storytelling.',
    metaDescription:
      'A free printable shadow puppet guide with hand diagrams for 8 animals, including dog, rabbit, bird and bear, for campfire and lantern storytelling.',
    tagline:
      'Eight animals. One lantern. No props. The diagrams are clear enough for a 6-year-old to follow in the dark.',
    whatYouGet: [
      'Hand position diagrams for 8 classic shadow puppets',
      'Animation tips for each animal - ears, beak, mouth, tail',
      'Setup note: distance from light source, screen angle, best light types',
      'A three-scene starter story that uses all eight animals',
      'Letter / A4 sized',
    ],
    useCases: [
      'The Shadow Puppet Theatre activity - this is its companion card',
      'Post-dinner entertainment before the campfire dies down',
      'A screen-free tent activity on a rainy night',
    ],
    formatNote: 'Single-page printable · Letter / A4 · Free with email signup',
    datePublished: '2026-05-01',
    relatedSkillPath: 'fire/starting-a-fire',
    relatedGuideSlug: 'camping-with-kids-first-time',
    relatedProductIds: ['luminaid-packlite-max'],
  },
  {
    slug: 'kids-camping-packing-list',
    category: 'kids',
    title: 'Kids Camping Packing List',
    description:
      'A free printable kids camping packing list - age-segmented additions for toddlers (2-4), early elementary (5-8), and older kids (9-12) layered on top of the family base kit.',
    metaDescription:
      'A free printable kids camping packing list with age-based additions for toddlers (2-4), kids 5-8 and older kids (9-12) on top of the family base kit.',
    tagline:
      'The base family list plus everything that changes when a kid is in the group. Three age tiers, one page, checkboxes.',
    whatYouGet: [
      'Universal kids\' layer - items every child needs regardless of age',
      'Toddler tier (ages 2-4): sleep, feeding, safety, and comfort extras',
      'Elementary tier (ages 5-8): clothing, footwear, and activity gear',
      'Older kids tier (ages 9-12): independence gear - headlamp, pocket knife, journal',
      'Letter / A4 sized, checkbox format',
    ],
    useCases: [
      'Pack the car before a first family camping trip',
      'Brief a co-parent who\'s handling packing for the first time',
      'Let older kids check off their own tier independently',
    ],
    formatNote: 'Single-page printable · Letter / A4 · Free with email signup',
    datePublished: '2026-05-01',
    relatedSkillPath: 'camp-setup/setup-order',
    relatedGuideSlug: 'camping-with-kids-first-time',
  },
  {
    slug: 'weather-signs-field-card',
    category: 'planning',
    title: 'Weather Signs Field Card',
    description:
      'A free printable weather reference card for campers - five cloud types, wind shift signals, red-sky rules, and a 6-hour forecast decision tree for car campers and day hikers.',
    metaDescription:
      'A free printable weather card for campers: five cloud types, wind shift signals, red-sky rules and a 6-hour forecast decision tree.',
    tagline:
      'Read the sky before the sky reads you. Five cloud types, four wind signs, and the red-sky rules - on one page.',
    whatYouGet: [
      'Five key cloud types with what each signals in the next 6 hours',
      'The red-sky rules: morning and evening sky colors interpreted correctly',
      'Wind shift and backing wind explained in plain terms',
      'A decision tree: pack up now, set a rain fly, or wait it out',
      'Letter / A4 sized',
    ],
    useCases: [
      'Pair with the Weather Reading skill - the field version of that guide',
      'Morning sky check before a day hike',
      'Brief a co-camper who hasn\'t read weather signs before',
    ],
    formatNote: 'Single-page printable · Letter / A4 · Free with email signup',
    datePublished: '2026-05-01',
    relatedSkillPath: 'safety/weather-reading',
    relatedGuideSlug: 'camping-when-the-weather-turns',
    relatedProductIds: ['geertop-17x10-tarp'],
  },
  {
    slug: 'bear-bag-food-storage-card',
    category: 'planning',
    title: 'Bear Bag & Food Storage Card',
    description:
      'A free printable food storage reference card - what goes in the bear bag, the PCT hang method step-by-step, bear canister sizing, and the campsite food rules that apply across most US public land.',
    metaDescription:
      'A free printable food storage card: what goes in the bear bag, the PCT hang method step by step, bear canister sizing and campsite food rules.',
    tagline:
      'What goes in. How to hang it. What to do if the bag comes down. Print it front and back and keep your food - and the bear - safe.',
    whatYouGet: [
      'Complete "goes in the bag" checklist: food, wrappers, toiletries, lip balm, dog food',
      'PCT counter-balance hang method with rope length and branch-height specs',
      'Bear canister volume guide by trip length and party size',
      'What to do if a bear gets your food - the actual steps',
      'Letter / A4 sized, front & back',
    ],
    useCases: [
      'Pair with the Food Storage & Bear Bags skill - the field-carry version',
      'Brief a first-timer co-camper before a backcountry or dispersed trip',
      'Keep in a bear canister lid as a nightly reminder',
    ],
    formatNote: 'Single-sheet printable · front & back · Letter / A4 · Free with email signup',
    datePublished: '2026-05-01',
    relatedSkillPath: 'safety/food-storage-and-bear-bags',
    relatedGuideSlug: 'first-camping-trip-checklist',
    relatedProductIds: ['paracord-550-50ft'],
  },
  {
    slug: 'camp-first-aid-quick-reference',
    category: 'planning',
    title: 'Camp First Aid Quick Reference',
    description:
      'A free printable camp first aid reference card covering the 8 most common campsite injuries - blisters, sprains, cuts, insect stings, sunburn, dehydration, hypothermia signs, and minor burns.',
    metaDescription:
      'A free printable camp first aid card for the 8 most common campsite injuries, from blisters, sprains and cuts to stings, sunburn and hypothermia signs.',
    tagline:
      'Eight injuries. What to look for, what to do, when to leave. Laminate it and keep it inside the first aid kit.',
    whatYouGet: [
      'Treatment steps for 8 common camp injuries in plain language',
      '"Evacuate now" flags - the specific signs that mean leave, not wait',
      'The baseline kit checklist: what a camp first aid kit must include',
      'An emergency contact fill-in section for nearest ranger station and hospital',
      'Letter / A4 sized, front & back',
    ],
    useCases: [
      'Laminate and keep inside the first aid kit so they always travel together',
      'Pair with the Building a Camp First Aid Kit skill',
      'Brief any co-camper who might be alone with kids on the trail',
    ],
    formatNote: 'Single-sheet printable · front & back · Letter / A4 · Free with email signup',
    datePublished: '2026-05-01',
    relatedSkillPath: 'safety/building-a-camp-first-aid-kit',
    relatedGuideSlug: 'first-camping-trip-checklist',
    relatedProductIds: ['thriad-first-aid-430', 'tickcheck-tick-remover-kit'],
  },
  {
    slug: 'leave-no-trace-quick-reference',
    category: 'planning',
    title: 'Leave No Trace Quick Reference',
    description:
      'A free printable Leave No Trace reference card - the 7 LNT principles with specific, actionable rules for each, written for car campers and day hikers, not just backcountry users.',
    metaDescription:
      'A free printable Leave No Trace card: the 7 LNT principles with specific, actionable rules for each, written for car campers and day hikers.',
    tagline:
      'The 7 principles. Specific rules, not slogans. Written for families on their first trip.',
    whatYouGet: [
      'All 7 Leave No Trace principles with 2-3 specific actions per principle',
      'Car camping and day-hiking versions of each rule - no backcountry-only language',
      'The most-broken LNT rules flagged: soap in waterways, cutting switchbacks, feeding wildlife',
      'A "before you leave camp" final check at the bottom',
      'Letter / A4 sized',
    ],
    useCases: [
      'Hand to a first-time camper before their first trip',
      'Pin inside a camp kitchen box lid',
      'A conversation starter for teaching kids LNT habits at the site',
    ],
    formatNote: 'Single-page printable · Letter / A4 · Free with email signup',
    datePublished: '2026-05-01',
    relatedSkillPath: 'camp-setup/setup-order',
    relatedGuideSlug: 'camping-for-beginners',
    relatedProductIds: ['fwc-trash-can-wakeman'],
  },
  {
    slug: '3-day-camp-meal-planner',
    category: 'cooking',
    title: '3-Day Camp Meal Planner',
    description:
      'A free printable camping meal planner - a 3-day breakfast, lunch, dinner, and snacks grid with a cook-method column, fill-in shopping list, and meal ideas for each slot.',
    metaDescription:
      'A free printable 3-day camping meal planner: a breakfast, lunch, dinner and snacks grid with a cook-method column, fill-in shopping list and meal ideas.',
    tagline:
      'Plan 3 days of camp food in 20 minutes. Fill the grid, transfer to the shopping list, done.',
    whatYouGet: [
      'A 3-day meal grid: Breakfast · Lunch · Dinner · Snacks × Day 1, 2, 3',
      'A cook-method column: campfire, 2-burner stove, cast iron, or no-cook',
      'A fill-in shopping list organized by category',
      'Suggested meals per slot with prep time and difficulty',
      'Party-size scaling note - default portions for 4 people',
      'Letter / A4 sized, front & back',
    ],
    useCases: [
      'Meal planning the week before any multi-day camping trip',
      'Pair with the Camp Coffee and Cast Iron Cooking skills',
      'Brief a co-parent handling food so nothing gets doubled or missed',
    ],
    formatNote: 'Single-sheet printable · front & back · Letter / A4 · Free with email signup',
    datePublished: '2026-05-01',
    relatedSkillPath: 'cooking/cast-iron-cooking',
    relatedGuideSlug: 'first-camping-trip-checklist',
    relatedProductIds: ['lodge-cast-iron-skillet'],
  },
  {
    slug: 'campsite-setup-diagram',
    category: 'planning',
    title: 'Campsite Setup Diagram',
    description:
      'A free printable top-down campsite layout card - where to put the tent, kitchen, fire ring, food storage, and car relative to each other, with spacing guidance for each zone.',
    metaDescription:
      'A free printable top-down campsite layout card showing where the tent, kitchen, fire ring, food storage and car go, with spacing guidance for each zone.',
    tagline:
      'A labeled site plan for the five things every campsite needs placed well: tent, kitchen, fire, food, and the car.',
    whatYouGet: [
      'A labeled top-down diagram: tent zone, kitchen zone, fire ring, food storage, and parking',
      'Spacing guidance for each zone, including the fire-ring clearance distance campgrounds and the National Park Service recommend',
      'A wind-direction note so smoke and cooking smells blow away from the tent',
      'A reminder on where food storage actually belongs and when to defer to bear-country rules instead',
      'Letter / A4 sized, one-color print',
    ],
    useCases: [
      'Walk the site once before unloading the car, then set up in the right order',
      'Settle the "where does the tent go" debate before anyone starts pitching it',
      'Brief a co-camper or older kid who is helping set up camp for the first time',
    ],
    formatNote: 'Single-page printable · Letter / A4 · Free with email signup',
    datePublished: '2026-09-23',
    relatedGuideSlug: 'how-to-choose-a-family-campsite',
    relatedProductIds: ['coleman-sundome-4p', 'crown-shades-10x10-canopy', 'camp-chairs'],
  },
  {
    slug: 'junior-ranger-activity-sheet',
    category: 'kids',
    title: 'Junior Ranger Activity Sheet',
    description:
      'A free printable Junior Ranger-style activity sheet for camping trips - fill-in-the-blank nature notes, a sky check, and a sketch box for kids.',
    tagline:
      'One page, one pencil. Fill in what you noticed, sketch what you found, and sign your own ranger pledge - inspired by the booklets parks hand out at the visitor center.',
    whatYouGet: [
      'A fill-in-the-blank campsite report: park name, date, weather, and a temperature guess',
      'Four open-ended observation prompts for animals, tracks, sounds, and questions',
      'A sky check box for one cloud shape and one thing spotted after dark',
      'A blank sketch box for a leaf, rock, or bug found on the trail',
      'A simple ranger pledge kids sign themselves',
      'Letter / A4 sized, one page',
    ],
    useCases: [
      'A quiet-time activity while the official park Junior Ranger booklet is picked up at the visitor center',
      'Something to fill out at the picnic table before or after a hike',
      'A keepsake page for a trip journal or scrapbook',
    ],
    formatNote: 'Single-page printable · Letter / A4 · Free with email signup',
    datePublished: '2026-09-16',
    relatedSkillPath: 'hiking/day-hike-essentials',
    relatedGuideSlug: 'camping-with-kids-first-time',
    relatedProductIds: ['kidco-gopod'],
  },
  {
    slug: 'fishing-quick-reference-card',
    category: 'planning',
    title: 'Camp Fishing Quick Reference Card',
    description:
      'A free printable camp fishing reference card - the basic bobber rig, the improved clinch knot, bait picks by species, and the catch-and-release steps that keep fish healthy.',
    metaDescription:
      'A free printable camp fishing card: the basic bobber rig, the improved clinch knot, bait picks by species and catch-and-release steps for healthy fish.',
    tagline:
      'One rig. One knot. Four species. Everything a first-time camp angler needs on one card, front and back.',
    whatYouGet: [
      'The basic rig: line, swivel, split shot, bobber, and hook, in order',
      'The improved clinch knot - the one knot that attaches almost anything to the line',
      'Hook, bait, and setup picks for panfish, stream trout, bass, and catfish',
      'The catch-and-release steps that keep a fish healthy if you are letting it go',
      'Letter / A4 sized, front & back, one-color print',
    ],
    useCases: [
      'Rig a rod for a first-time angler before the lake or pond is even in sight',
      'A pocket reference for which bait to tie on when nothing is biting',
      'Teach a kid to release a fish without hurting it',
    ],
    formatNote: 'Single-sheet printable · front & back · Letter / A4 · Free with email signup',
    datePublished: '2026-10-14',
    relatedSkillPath: 'fishing/rod-setup-and-casting',
    relatedGuideSlug: 'fishing-with-kids-at-camp',
    relatedProductIds: ['zebco-33-spincast-combo', 'tackle-box-lure-assortment', 'fishing-forceps-hemostat'],
  },
  {
    slug: 'camping-with-dogs-field-card',
    category: 'safety',
    title: 'Camping With Dogs Field Card',
    description:
      'A free printable field card for camping with a dog - tie-out and leash setup, a campsite dog-proofing checklist, and heat and paw-safety rules for the trail.',
    tagline:
      'Leash rules, a dog-proofing checklist, and the heat test that keeps paws safe. One page, made for the dog kit.',
    whatYouGet: [
      'Leash and tie-out setup: walking leash length, campsite tie-out range, and where to anchor it',
      'Leave No Trace rules applied to dogs - waste, water sources, and quiet hours',
      'An 8-item campsite dog-proofing checklist',
      'A heat and paw-safety reference: the back-of-hand pavement test, hiking times, and heatstroke signs',
      'Letter / A4 sized, one-color print',
    ],
    useCases: [
      'Pack alongside the leash and tie-out before a first dog-camping trip',
      'Brief a co-camper who is handling the dog for the first time',
      'Keep clipped inside the dog-gear bin as a standing reference',
    ],
    formatNote: 'Single-page printable · Letter / A4 · Free with email signup',
    datePublished: '2026-09-09',
    relatedGuideSlug: 'camping-with-dogs-first-time',
    relatedProductIds: ['katolk-tie-out'],
  },
]

const PRINTABLE_BY_SLUG: Record<string, Printable> = Object.fromEntries(
  PRINTABLES.map((p) => [p.slug, p]),
)

export function getPrintableBySlug(slug: string): Printable | null {
  return PRINTABLE_BY_SLUG[slug] ?? null
}
