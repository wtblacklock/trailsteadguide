import type { Skill } from './types'

/**
 * Camp Skills dataset.
 *
 * Depth on the four spec-emphasized categories (knots, fire, knife-skills,
 * woodcarving) - each gets the full set the spec calls out. Breadth on
 * the rest, with one or two well-built skills per category to ship
 * something useful without thin-content sprawl.
 *
 * Slug uniqueness is enforced inside each category (the URL is
 * /skills/[category]/[skill]).
 */
export const SKILLS: Skill[] = [
  // ── KNOTS ─────────────────────────────────────────────────────────────────
  {
    slug: 'square-knot',
    category: 'knots',
    title: 'Square Knot',
    tagline: 'The classic two-rope joiner - fast, symmetrical, easy to untie.',
    metaDescription:
      'The classic two-rope joiner: fast, symmetrical, easy to untie. Learn right over left, left over right so you never tie a slipping granny knot.',
    difficulty: 'Beginner',
    useCases: ['Joining two ropes of equal thickness', 'Tying off a bandage', 'Bundling firewood'],
    whenToUse: 'Use when joining two ropes of similar size. Avoid for heavy loads or life safety.',
    materials: ['Two pieces of rope or paracord, similar diameter'],
    steps: [
      'Hold one rope in each hand. Cross the right rope over the left.',
      'Tuck the right rope under the left and pull both ends snug - that’s your first half.',
      'Now cross the left rope over the right.',
      'Tuck the left rope under the right and pull both ends snug.',
      'Check the shape: both loops should mirror each other. Pull on both standing ends to seat the knot.',
    ],
    proTips: [
      'Say it out loud: "right over left, left over right." That rhythm prevents the granny-knot mistake.',
      'A square knot lies flat. If yours twists, you tied a granny - undo it and start again.',
    ],
    commonMistakes: [
      'Tying right-over-left twice (granny knot - slips under load).',
      'Using ropes of very different thickness - the knot will roll.',
    ],
    safetyNotes: ['Never use a square knot for climbing, rescue, or any load that puts a person at risk.'],
    relatedGear: [{ name: 'Paracord (50 ft)', productId: 'paracord-550-50ft' }],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/0Y_iorha2k4',
      title: 'How to Tie a Square Knot (Reef Knot) - Animated Knots by Grog',
    },
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/8/84/Reef_knot.svg',
      alt: 'Step-by-step diagram of a reef (square) knot showing two interlocking half-knots',
      attribution: 'Reef knot diagram by Lucasbosch - Wikimedia Commons (CC BY-SA 3.0)',
    },
    relatedPrintableSlug: 'knot-reference-card',
  },
  {
    slug: 'bowline',
    category: 'knots',
    title: 'Bowline',
    tagline: 'A fixed loop that holds under load and unties easily.',
    metaDescription:
      'Tie a fixed loop that holds under load and unties easily. Use the rabbit-and-tree method to anchor a rope to a tree or secure a tarp ridgeline.',
    difficulty: 'Intermediate',
    useCases: [
      'Tying a rope around a tree or post',
      'Making a non-slip loop at the end of a line',
      'Securing a tarp ridgeline',
    ],
    whenToUse: 'Use when you need a loop that won’t slip or shrink under load.',
    materials: ['One length of rope or paracord'],
    steps: [
      'Lay the rope out and decide which end is the working end (short) and which is the standing line (long).',
      'About a foot from the working end, twist a small loop in the standing line. The working end should pass up through the loop.',
      'Bring the working end up through the loop from below - "the rabbit comes out of the hole."',
      'Pass the working end behind the standing line - "around the tree."',
      'Send the working end back down through the loop - "and back into the hole."',
      'Pull the standing line and the working end in opposite directions to seat the knot. The loop is fixed.',
    ],
    proTips: [
      'The "rabbit and tree" mnemonic works for kids: rabbit comes out of the hole, runs around the tree, goes back in the hole.',
      'Leave a 4-6 inch tail. A short tail can work loose.',
    ],
    commonMistakes: [
      'Wrapping the working end the wrong direction around the standing line - produces a knot that slips.',
      'Tying it too loose. Seat it firmly before trusting it.',
    ],
    safetyNotes: [
      'Bowlines can shake loose if cycled (loaded and unloaded repeatedly). Add a stopper knot in the tail for high-stakes use.',
    ],
    relatedGear: [{ name: 'Paracord (50 ft)', productId: 'paracord-550-50ft' }],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/YXRnPES0Qec',
      title: 'How to Tie a Bowline Knot - Animated Knots by Grog',
    },
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/7/77/Bowline.svg',
      alt: 'Diagram of a bowline knot with the working end forming a fixed loop',
      attribution: 'Bowline diagram by Lucasbosch - Wikimedia Commons (CC BY 3.0)',
    },
    relatedPrintableSlug: 'knot-reference-card',
  },
  {
    slug: 'taut-line-hitch',
    category: 'knots',
    title: 'Taut-Line Hitch',
    tagline: 'An adjustable knot for tent guy lines and tarp tie-outs.',
    metaDescription:
      "An adjustable knot for tent guy lines and tarp tie-outs. It slides to set tension and locks under load, and it won't break like plastic tensioners.",
    difficulty: 'Intermediate',
    useCases: ['Tensioning tent guy lines', 'Adjusting tarp ridgelines', 'Any line you need to tighten or loosen quickly'],
    whenToUse: 'Use any time you need a loop that slides to adjust tension but locks under load.',
    materials: ['One length of rope or guy line', 'A stake, ring, or anchor point'],
    steps: [
      'Pass the working end around the anchor (stake or ring) and back toward the standing line.',
      'Wrap the working end around the standing line twice, working back toward the anchor.',
      'Make one more wrap around the standing line on the outside of the first two.',
      'Tuck the working end through that last wrap and pull snug.',
      'Slide the knot along the standing line to adjust tension. It locks when loaded.',
    ],
    proTips: [
      'If the knot slips, you didn’t make the inside wraps tight against each other before adding the outside wrap.',
      'Replace flat plastic line tensioners with a taut-line hitch - they break, this knot doesn’t.',
    ],
    commonMistakes: [
      'Reversing the wrap direction on the outer turn - the knot won’t grip.',
      'Loading the line before seating the knot - it can pop loose.',
    ],
    relatedGear: [{ name: 'Reflective guy line (50 ft)', productId: 'reflective-guyline-50ft' }],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/I5NTjUyubvE',
      title: 'How to Tie a Taut-Line Hitch - Eastmans’',
    },
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/TautlineHitch-ABOK-1800.jpg',
      alt: 'Step-by-step photographs showing a taut-line hitch being tied around a fixed object',
      attribution: 'Taut-line hitch (ABoK #1800) by David J. Fred - Wikimedia Commons (CC BY-SA 2.5)',
    },
    relatedPrintableSlug: 'knot-reference-card',
  },
  {
    slug: 'clove-hitch',
    category: 'knots',
    title: 'Clove Hitch',
    tagline: 'A fast hitch for starting a lashing or tying off to a pole.',
    metaDescription:
      "A fast hitch for tying a rope to a pole, tree, or carabiner. It's the standard starting knot for lashings, but it can loosen if the load reverses.",
    difficulty: 'Beginner',
    useCases: ['Tying a rope to a tree, post, or carabiner', 'Starting a lashing', 'Hanging a line between two trees'],
    whenToUse: 'Use to anchor a rope to a cylindrical object when the load won’t reverse direction.',
    materials: ['One length of rope', 'A pole, tree branch, or post'],
    steps: [
      'Pass the working end of the rope around the pole.',
      'Cross the working end over the standing line.',
      'Wrap the working end around the pole again, on the other side of the crossing.',
      'Tuck the working end under the second wrap, parallel to the standing line.',
      'Pull both ends snug. The two wraps should sit side by side with the crossing in between.',
    ],
    proTips: [
      'A clove hitch is the standard starting and finishing knot for square lashings - learn this before lashings.',
      'Add a half-hitch in the tail if you want extra security.',
    ],
    commonMistakes: [
      'Tucking the working end the wrong direction - produces a knot that slips when the load reverses.',
      'Relying on it when the load will pull back and forth - it can work loose.',
    ],
    safetyNotes: ['Don’t use a clove hitch alone for any load that swings or reverses direction.'],
    relatedGear: [{ name: 'Paracord (50 ft)', productId: 'paracord-550-50ft' }],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/pwdZTHu5rTI',
      title: 'How to Tie a Clove Hitch (Rope-End Method) - Animated Knots by Grog',
    },
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/Webeleinenstek3.svg',
      alt: 'Diagram of a clove hitch wrapped around a vertical pole',
      attribution: 'Clove hitch diagram - Wikimedia Commons (CC BY-SA 3.0)',
    },
    relatedPrintableSlug: 'knot-reference-card',
  },

  // ── COOKING ───────────────────────────────────────────────────────────────
  {
    slug: 'two-burner-stove-basics',
    category: 'cooking',
    title: 'Two-Burner Stove Basics',
    tagline: 'Light it, cook on it, shut it down - without singed eyebrows.',
    metaDescription:
      'Light a two-burner propane stove, cook on it, and shut it down safely. Covers leak-testing the canister with soapy water and why you never cook in a tent.',
    difficulty: 'Beginner',
    useCases: ['Boiling water for coffee', 'Frying eggs and bacon', 'Heating a pot of chili'],
    whenToUse: 'Any car-camp meal beyond a hot dog on a stick.',
    materials: ['Two-burner propane stove', '1 lb propane canister (or a 5 lb tank with adapter)', 'Pot or pan', 'Long lighter or match'],
    steps: [
      'Set the stove on a flat, stable surface, away from the tent and any low-hanging branches.',
      'Thread the propane canister onto the stove’s gas inlet hand-tight only - don’t use tools.',
      'Open the windscreens fully so the burners get airflow.',
      'Turn one burner knob to "Light." You should hear gas hissing.',
      'Hold a long lighter at the burner edge and ignite. The flame should be blue with light yellow tips.',
      'Adjust the knob for the heat you want. Cook normally.',
      'When done, turn the burner knob fully off. The flame should die immediately. Then close the propane canister valve.',
    ],
    proTips: [
      'Always test a canister connection by spreading a drop of dish soap on the joint with the gas on. Bubbles = leak.',
      'Yellow, smoky flame means dirty burner ports. Brush them clean before next trip.',
    ],
    commonMistakes: [
      'Leaving the canister attached and stored in a hot car - pressure builds.',
      'Cooking inside a tent. Carbon monoxide is silent and lethal.',
    ],
    safetyNotes: [
      'Never cook inside or near a tent - carbon monoxide poisoning kills.',
      'Keep a full water bottle within arm’s reach in case of flare-up.',
      'Let the stove cool fully before packing.',
    ],
    safetyTone: 'standard',
    relatedGear: [
      { name: 'Camp Chef Everest 2X 2-Burner Stove', productId: 'stove-2-burner' },
      { name: 'Gas One GS-3400P single-burner stove', productId: 'gas-one-gs-3400p' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/KL90304Qppw',
      title: 'How to Use a Coleman Propane Camp Stove',
    },
    relatedPrintableSlug: 'camp-cooking-conversion-card',
  },
  {
    slug: 'foil-pack-meals',
    category: 'cooking',
    title: 'Foil Pack Meals',
    tagline: 'One pack per person, cooked on coals - no dishes.',
    metaDescription:
      'One foil pack per person, cooked on coals with no dishes. Layer potatoes, veggies, and protein, then cook 20-25 minutes over coals, never open flames.',
    difficulty: 'Beginner',
    useCases: ['Family dinner with picky eaters', 'Cooking on coals while the fire dies down', 'Minimal-cleanup nights'],
    whenToUse: 'After dinner fire has burned down to a hot bed of coals (no flames).',
    timeRequired: '20-25 minutes on coals',
    materials: [
      'Heavy-duty aluminum foil (12-inch wide)',
      'Sliced potatoes, sliced onion, baby carrots',
      'Protein: chicken thigh, ground beef, or kielbasa',
      'Olive oil, salt, pepper, paprika',
      'Long tongs',
    ],
    steps: [
      'Tear off two squares of heavy-duty foil per person. Stack them, dull side up.',
      'In the center, layer thin-sliced potatoes, then onion, then carrots, then your protein.',
      'Drizzle a tablespoon of olive oil and season generously. Add a tablespoon of water for steam.',
      'Bring the foil corners up over the food and fold the top edge down twice to seal. Roll the side edges inward to seal the ends.',
      'Place packs on a hot bed of coals (not flames). Cook 20-25 minutes, flipping once at the halfway point.',
      'Pull packs off with long tongs. Open carefully - steam burns are no joke.',
    ],
    proTips: [
      'Cut potatoes thin (¼ inch) or they won’t cook through in the time it takes the meat to finish.',
      'Pre-assemble packs at home and freeze. They thaw in the cooler and go straight on the coals.',
    ],
    commonMistakes: [
      'Cooking over flames instead of coals - the outside burns, the inside is raw.',
      'Skipping the water - the meal dries out.',
    ],
    safetyNotes: [
      'Use long-handled tongs and welding-style gloves. Foil packs hold steam at scalding temperatures.',
      'Open packs away from your face.',
    ],
    relatedGear: [
      { name: 'Heavy-duty aluminum foil', productId: 'heavy-duty-aluminum-foil' },
      { name: 'Long-handled grill tongs', productId: 'camp-grill-tongs' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/VB_VaT-kZZ4',
      title: 'How to Make Foil Packets for Camping',
    },
    relatedPrintableSlug: 'camp-cooking-conversion-card',
  },

  // ── FIRE BASICS ───────────────────────────────────────────────────────────
  {
    slug: 'fire-safety-rules',
    category: 'fire',
    title: 'Fire Safety Rules',
    tagline: 'The non-negotiable rules every camp fire follows.',
    metaDescription:
      'The non-negotiable rules every campfire follows: check for fire bans, clear a 10-foot circle, keep water and a shovel close, and never leave it unattended.',
    difficulty: 'Beginner',
    useCases: ['Any time you’re responsible for a campfire', 'Briefing kids before a fire', 'New campsite arrival check'],
    whenToUse: 'Every fire, every time. Read this before you strike a match.',
    materials: ['A water bucket or large bottle', 'A shovel or trowel', 'A clear 10-foot perimeter'],
    steps: [
      'Check the campground for current fire restrictions. If there’s a ban, do not light a fire - period.',
      'Use only the established fire ring or pit. Never build a new one on the ground.',
      'Clear a 10-foot circle around the ring. Move chairs, tents, and anything flammable out.',
      'Have a full water bucket and a shovel within arm’s reach before you light.',
      'Brief everyone present: no running near the fire, no leaning over it, no throwing anything in.',
      'Never leave a fire unattended. Even a minute is too long.',
    ],
    proTips: [
      'Burn only locally sourced firewood - moving wood spreads invasive insects.',
      'A fire that crackles and pops is fine; one that sends embers flying needs a screen or to be dampened down.',
    ],
    commonMistakes: [
      'Trusting that the wind won’t shift. It will.',
      'Leaving the fire to "go grab one thing." That’s how fires escape.',
    ],
    safetyNotes: [
      'If your area is in a fire ban, no exception applies. Use a propane fire ring instead.',
      'Children under 6 stay seated; older kids stay an arm’s length from the ring.',
      'Never use gasoline, lighter fluid, or aerosols to boost a fire.',
    ],
    safetyTone: 'critical',
    relatedPrintableSlug: 'fire-starting-checklist',
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/XCX_eFOtXKU',
      title: 'Smokey Bear Campfire Safety Steps - USDA Forest Service',
    },
  },
  {
    slug: 'starting-a-fire',
    category: 'fire',
    title: 'Starting a Fire',
    tagline: 'Tinder, kindling, fuel - the order that always works.',
    metaDescription:
      'Tinder, kindling, fuel: the order that always works. Build a kindling teepee, light it from the upwind side, and add wrist-thick logs once it burns steady.',
    difficulty: 'Beginner',
    useCases: ['First fire of the trip', 'Re-lighting after rain', 'Teaching a kid to start one'],
    whenToUse: 'After the safety check is done and you have water and a tool ready.',
    materials: [
      'Tinder (dry leaves, birch bark, dryer lint, or a fire starter cube)',
      'Kindling (pencil-thin to thumb-thick dry twigs)',
      'Fuel wood (wrist-thick split logs)',
      'Long lighter or stormproof matches',
    ],
    steps: [
      'Place a loose handful of tinder in the center of the fire ring.',
      'Build a small teepee of pencil-thin kindling over the tinder, leaving a gap on the upwind side.',
      'Light the tinder through the upwind gap. Don’t blow yet - let it catch.',
      'When the kindling catches, gently blow at the base of the flames. Add slightly larger kindling as it grows.',
      'Once you have steady flames the size of your hand, add a wrist-thick split log across the kindling teepee.',
      'Wait until the log is fully burning before adding the next. Patience here saves you 20 minutes of frustration.',
    ],
    proTips: [
      'Wet weather: split kindling exposes dry wood inside even soaked sticks. The outside is wet; the inside is fine.',
      'Always lay tinder and kindling first, then strike a match. Trying to light tinder while the kindling sits unbuilt wastes matches.',
    ],
    commonMistakes: [
      'Skipping straight from tinder to fuel logs. Without kindling, the fire smothers.',
      'Packing the tinder too tight - fire needs air more than it needs material.',
    ],
    safetyNotes: ['No accelerants. No exceptions.'],
    relatedGear: [
      { name: 'Stormproof matches', productId: 'uco-stormproof-matches' },
      { name: "Solid fuel tablets (Coghlan's or Esbit)", productId: 'coghlans-solid-fuel-tablets' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/0O3Bj8JFcTc',
      title: 'How to Build a Fire - REI',
    },
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Camp_Teepee_Fire.svg',
      alt: 'Diagram of a teepee-style campfire - kindling leaned in a cone over a tinder bundle',
      attribution: 'Teepee fire diagram by Jazzmanian - Wikimedia Commons (Public domain)',
    },
    relatedPrintableSlug: 'fire-starting-checklist',
  },
  {
    slug: 'fire-structures',
    category: 'fire',
    title: 'Fire Structures: Teepee & Log Cabin',
    tagline: 'Two reliable shapes - one for fast heat, one for long burn.',
    metaDescription:
      'Two reliable fire shapes: a teepee for fast heat and boiling water, and a log cabin that builds a steady coal bed for cooking in about 30-45 minutes.',
    difficulty: 'Beginner',
    useCases: ['Cooking on coals (log cabin)', 'Fast warmth or boiling water (teepee)', 'Teaching kids the two basic shapes'],
    whenToUse: 'Pick teepee for quick heat or boiling; log cabin for steady coals to cook on.',
    materials: ['Tinder', 'Kindling (pencil to thumb-thick)', 'Fuel wood (split logs)'],
    steps: [
      'Teepee: place tinder in the center. Lean kindling sticks against each other in a cone shape over the tinder. Leave a small upwind opening to light through.',
      'Once the teepee is burning steadily, lean larger fuel sticks against the cone in the same shape.',
      'Log cabin: place two parallel split logs as the base, about a hand’s width apart.',
      'Lay two more logs across the first pair, perpendicular, forming a square frame.',
      'Fill the square center with tinder and a small teepee of kindling.',
      'Stack two more logs on top, perpendicular again. Light the tinder through a gap.',
    ],
    proTips: [
      'Teepees collapse as they burn - that’s normal. When the cone falls, rebuild it briefly with the next sticks.',
      'A log cabin produces a flat, steady coal bed in 30-45 minutes. That’s your foil-pack timing.',
    ],
    commonMistakes: [
      'Stacking logs touching each other in a log cabin - fire needs space between them to breathe.',
      'Building a teepee too tall before it’s burning - tall stacks tip over.',
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/OvRb04r-Sfw',
      title: 'How to Build a Campfire - Easy Campfire Building Techniques',
    },
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/Camp_Log_Cabin_Fire.svg',
      alt: 'Diagram of a log cabin-style campfire - split logs stacked in a square frame around tinder',
      attribution: 'Log cabin fire diagram by Jazzmanian - Wikimedia Commons (Public domain)',
    },
    relatedPrintableSlug: 'fire-starting-checklist',
  },
  {
    slug: 'extinguishing-a-fire',
    category: 'fire',
    title: 'Extinguishing a Fire',
    tagline: 'Drown, stir, drown again - until cold to the touch.',
    metaDescription:
      "Drown, stir, drown again until it's cold to the touch. Start 20-30 minutes before you leave, use two buckets minimum, and never bury coals with dirt.",
    difficulty: 'Beginner',
    useCases: ['End of the night', 'Breaking camp', 'Any time the fire isn’t actively supervised'],
    whenToUse: 'Every fire ends this way. Start 30 minutes before you actually want to leave the ring.',
    timeRequired: '20-30 minutes',
    materials: ['Full water bucket (or two)', 'A shovel or trowel', 'Long stick or fire poker'],
    steps: [
      'Stop adding fuel. Let what’s burning burn down to coals if time allows - full burn-down means less leftover wood.',
      'Pour water over the coals slowly. Don’t dump - slow pours cool more thoroughly.',
      'Stir the wet ash with a long stick or shovel. Buried embers stay hot for hours; you have to expose them.',
      'Pour more water. Stir again. Repeat until you stop hearing hisses.',
      'Hold the back of your hand 6 inches above the ash bed. If you feel any heat, keep going.',
      'Once the bed is cold to the touch, you’re done. Don’t leave until you can confirm this.',
    ],
    proTips: [
      'Smoke means heat. If it’s smoking, it isn’t out.',
      'In dry country, double the water and the stir time.',
    ],
    commonMistakes: [
      'Burying coals with dirt instead of drowning them. Buried coals can smolder and re-ignite hours later.',
      'Calling it done after one bucket. Two minimum.',
    ],
    safetyNotes: [
      'A "cold to the touch" test is the only acceptable end state. A fire that looks out can still ignite leaves later.',
      'Never leave a fire ring smoking, even briefly.',
    ],
    safetyTone: 'critical',
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/6CiMTNW2tr0',
      title: 'How to Safely Extinguish a Campfire & Prevent Wildfires',
    },
    relatedPrintableSlug: 'fire-starting-checklist',
  },

  // ── HIKING & NAVIGATION ───────────────────────────────────────────────────
  {
    slug: 'reading-trail-markers',
    category: 'hiking',
    title: 'Reading Trail Markers',
    tagline: 'Blazes, cairns, and confidence markers - what each one means.',
    metaDescription:
      'Blazes, cairns, and confidence markers explained. Learn what a turn blaze looks like, which cairns to trust, and when to backtrack to the last marker.',
    difficulty: 'Beginner',
    useCases: ['Following a marked trail', 'Knowing when you’ve missed a turn', 'Hiking with kids who like a job'],
    whenToUse: 'Every time you set foot on a trail. Markers are how the trail tells you it still exists.',
    materials: ['A marked trail', 'A current trail map'],
    steps: [
      'Before you start, check the trail map for the blaze color and shape. The map legend always tells you.',
      'Walk until you see the next blaze. A single blaze means "trail continues straight."',
      'Two stacked blazes mean a turn. The top blaze offset to the side tells you which direction to go.',
      'A pile of stacked rocks (a cairn) on bare rock above treeline does the same job as a blaze.',
      'If you walk more than 5 minutes without seeing a marker, stop. Backtrack to the last one and re-check.',
      'When you reach a junction, look for a sign or a blaze in each direction before choosing.',
    ],
    proTips: [
      'Make spotting the next marker a kid’s job. They get a high five for each one called out.',
      'Photograph the trail map at the trailhead board. You’ll have it offline if you lose phone signal.',
    ],
    commonMistakes: [
      'Walking and talking past markers. The trail can fork without obvious geography.',
      'Trusting any cairn smaller than knee-high - random stacks aren’t official.',
    ],
    safetyNotes: ['If you’re lost, stop. Don’t bushwhack. Backtrack to the last known marker - that’s the rule.'],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/QOJjyNpAplQ',
      title: 'Reading Trail Blazes And Handling Emergencies - Trails 101 Series - UConn Extension',
    },
  },
  {
    slug: 'day-hike-essentials',
    category: 'hiking',
    title: 'Day Hike Essentials',
    tagline: 'The 10 things that go in every day pack - and why.',
    metaDescription:
      'The 10 things that go in every day pack, from rain shell and headlamp to first-aid kit and whistle, plus how to pack them and why to share your route.',
    difficulty: 'Beginner',
    useCases: ['Any hike longer than a campground loop', 'A hike where weather might change', 'Family day hikes'],
    whenToUse: 'Pack these the night before. A pre-built pack is a pack you actually take.',
    materials: [
      'Day pack (15-25 L)',
      'Water (1 L per person minimum)',
      'Snacks (simple carbs + protein)',
      'Map and compass (or downloaded offline map)',
      'Headlamp with fresh batteries',
      'First-aid kit',
      'Rain shell (yes, even in summer)',
      'Extra layer (fleece or puffy)',
      'Sun protection (hat, sunscreen, sunglasses)',
      'Whistle and small fire starter',
    ],
    steps: [
      'Lay out all 10 items the night before the hike.',
      'Pack water at the bottom of the pack against your back - heavy items ride best low and close.',
      'Layers and rain shell go in next, accessible without unpacking everything.',
      'Top pocket gets the map, compass, headlamp, snacks, and first-aid kit - anything you may grab on the move.',
      'Before leaving the trailhead, do a head-to-toe check: water, snacks, layers, kid bottles, sunscreen on.',
      'Tell someone your route and expected return time. This is non-negotiable.',
    ],
    proTips: [
      'Snack early and often - most "I’m tired" complaints from kids are blood sugar, not fatigue.',
      'A whistle reaches farther than a voice and uses less energy. Three blasts is the universal distress signal.',
    ],
    commonMistakes: [
      'Carrying water you don’t drink. Water in the pack does nothing - drink steadily.',
      'Skipping the rain shell on a sunny morning. Mountain weather flips fast.',
    ],
    relatedGear: [
      { name: 'Black Diamond Spot 400 Headlamp', productId: 'black-diamond-spot-400' },
      { name: 'Lightweight day pack' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/J-Ae6OKjb6I',
      title: 'What are The Ten Essentials? - REI',
    },
  },

  // ── ORIENTEERING ──────────────────────────────────────────────────────────
  {
    slug: 'compass-basics',
    category: 'orienteering',
    title: 'Compass Basics',
    tagline: 'Read a bearing and walk it - without a phone.',
    metaDescription:
      'Read a bearing and walk it without a phone. Learn to set the bezel on a baseplate compass, aim at landmarks, and keep metal from deflecting the needle.',
    difficulty: 'Intermediate',
    useCases: ['Navigating off-trail', 'Backup when GPS fails', 'A practical skill kids can practice'],
    whenToUse: 'Every wilderness trip. Practice in the yard before you need it.',
    materials: ['Baseplate compass with rotating bezel', 'A landmark to aim at'],
    steps: [
      'Hold the compass flat in your palm at chest height, with the direction-of-travel arrow pointing forward.',
      'Wait for the magnetic needle to settle - usually 5-10 seconds.',
      'Rotate the bezel until the orienting arrow (the outline inside the housing) lines up under the magnetic needle. The red end of the needle should sit inside the red orienting arrow - "red in the shed."',
      'Read the bearing in degrees off the bezel where the direction-of-travel arrow points.',
      'To walk a bearing: pick a tree or rock in line with your direction-of-travel arrow, walk to it, then re-aim.',
      'Re-check the compass every few minutes. Small drifts add up over distance.',
    ],
    proTips: [
      'Steel watches, phones, knives, and car bodies all deflect a compass. Hold it well clear of metal.',
      'Practice this in a flat field with three landmarks before trying it in real woods.',
    ],
    commonMistakes: [
      'Reading the wrong end of the needle. The red end always points magnetic north.',
      'Forgetting to wait for the needle to settle - moving readings are wrong readings.',
    ],
    safetyNotes: ['A compass without a map can keep you on a bearing but won’t tell you where you are. Always carry both.'],
    relatedGear: [
      { name: 'Suunto A-10 baseplate compass', productId: 'suunto-a10-compass' },
      { name: 'Topo map for your area' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/0cF0ovA3FtY',
      title: 'How to Use a Compass - REI',
    },
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Baseplatecompass.jpg',
      alt: 'Photograph of a baseplate compass with rotating bezel, magnetic needle, and direction-of-travel arrow',
      attribution: 'Baseplate compass by Simon Shek - Wikimedia Commons (CC BY-SA 2.0)',
    },
  },
  {
    slug: 'orienting-a-map',
    category: 'orienteering',
    title: 'Orienting a Map',
    tagline: 'Make the map match the world in front of you.',
    metaDescription:
      'Make the map match the world in front of you. Align a topo map to magnetic north with a baseplate compass, check landmarks, and allow for declination.',
    difficulty: 'Intermediate',
    useCases: ['Confirming your location at a trail junction', 'Pre-hike planning at the trailhead', 'Teaching map reading to kids'],
    whenToUse: 'Any time you want the map to mean what your eyes see.',
    materials: ['Topo map', 'Baseplate compass'],
    steps: [
      'Spread the map flat on the ground or a table. Cars and metal benches will throw your compass off - pick a clear spot.',
      'Place the compass on the map with the direction-of-travel arrow pointing toward the top of the map.',
      'Rotate the entire map (with the compass on it) until the magnetic needle’s red end aligns with the orienting arrow on the bezel - "red in the shed."',
      'The map is now oriented to magnetic north. Trails, ridges, and rivers on the map run the same direction they do in the world.',
      'Check by looking at a known landmark in front of you: it should be in the same direction on the map.',
      'For high-precision work, adjust for magnetic declination. Most maps print the local declination in the legend.',
    ],
    proTips: [
      'Practice at the trailhead before you start hiking. The trailhead board is a free shape-recognition exercise.',
      'On rainy trips, slip the map in a gallon zip-lock. Wet topos shred.',
    ],
    commonMistakes: [
      'Orienting a map by guessing - you can be 90° off and not realize it for an hour.',
      'Forgetting declination on long off-trail traverses. Small angle errors compound to big distance errors.',
    ],
    relatedGear: [
      { name: 'Suunto A-10 Baseplate Compass', productId: 'suunto-a10-compass' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/0cF0ovA3FtY',
      title: 'How to Use a Compass - REI',
    },
  },

  // ── FISHING BASICS ────────────────────────────────────────────────────────
  {
    slug: 'rod-setup-and-casting',
    category: 'fishing',
    title: 'Rod Setup and Casting',
    tagline: 'Assemble a rod, tie on a hook, and cast cleanly.',
    metaDescription:
      "Assemble a spinning rod, tie on a hook, and cast cleanly. A beginner setup with bobber and split shot, plus the 10-to-2 o'clock casting motion.",
    difficulty: 'Beginner',
    useCases: ['First fishing trip with kids', 'Pond and lakeshore fishing', 'Anywhere you can stand and cast'],
    whenToUse: 'Before any fishing session. Five minutes of setup saves an hour of tangles.',
    materials: [
      'Spinning rod and reel combo',
      'Pre-spooled monofilament line (6-8 lb test)',
      'Small bobber, a few split shot, size 6 hooks',
      'Live bait (worms) or small spinners',
    ],
    steps: [
      'Lay the rod on a flat surface. Slide the rod sections together, lining up the line guides in a straight row.',
      'Mount the reel on the rod’s reel seat and tighten the locking ring until snug.',
      'Open the reel’s bail and pull line off the spool. Thread the line through every guide - bottom guides first, then up.',
      'Tie a small swivel or clip onto the line with an improved clinch knot (5 wraps, through the loop, snug).',
      'Pinch a split shot 12 inches up the line, attach a bobber 3 feet up from there. Clip on a hook and bait it.',
      'To cast: hold the rod at 10 o’clock, push the line against the rod with your index finger, flip the bail open.',
      'Sweep the rod forward to 2 o’clock and release the line off your finger. The bait flies forward; close the bail manually.',
    ],
    proTips: [
      'A short, gentle cast lands more bait in the water than a hard one. Power isn’t the goal - accuracy is.',
      'Watch the bobber, not the rod tip. The bobber tells you when to set the hook.',
    ],
    commonMistakes: [
      'Closing the bail by reeling - bends the bail spring. Always close it manually with your hand.',
      'Casting where there’s overhead branches. You will lose a hook on every other cast.',
    ],
    safetyNotes: [
      'Always look behind you before casting - hooks behind your ear are a common ER visit.',
      'Pinch barbs down with pliers for kids. Easier hook removal, easier release.',
    ],
    relatedGear: [
      { name: 'Zebco 33 spincast combo', productId: 'zebco-33-spincast-combo' },
      { name: 'Mono fishing line, 8 lb test', productId: 'monofilament-fishing-line-8lb' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/G2OsYbHPTOE',
      title: 'Spincast Rod and Reel Basics - Vermont Fish and Wildlife Department',
    },
    relatedPrintableSlug: 'fishing-quick-reference-card',
  },
  {
    slug: 'catch-and-release',
    category: 'fishing',
    title: 'Catch and Release',
    tagline: 'Land it, unhook it, and let it swim - without harm.',
    metaDescription:
      'Land it, unhook it, and let it swim without harm. Wet your hands, keep the fish in the water, back the hook out with pliers, and never squeeze it.',
    difficulty: 'Beginner',
    useCases: ['Lakes and ponds with size limits', 'Teaching ethics with kids', 'Trout streams'],
    whenToUse: 'Every fish you don’t intend to keep.',
    materials: ['Wet hands or a knotless rubber net', 'Needle-nose pliers or hemostats', 'Pinched-barb hooks (recommended)'],
    steps: [
      'Land the fish quickly. Long fights exhaust it.',
      'Wet your hands before touching the fish. Dry hands strip its protective slime coat.',
      'Keep the fish in the water if possible. Only lift it briefly for a quick photo.',
      'Hold the fish horizontally with one hand under the belly, the other near the tail. Never squeeze it.',
      'Use pliers to back the hook out the way it went in. If it’s deep, cut the line close - the hook will dissolve.',
      'Lower the fish into the water. Hold it gently facing into the current until it kicks free under its own power.',
    ],
    proTips: [
      'A photo on the water’s surface looks better than one in the air, and is far better for the fish.',
      'If you’re bringing a fish home for dinner, dispatch it immediately rather than letting it suffer on a stringer.',
    ],
    commonMistakes: [
      'Lifting fish by the gill plate or jaw. Both cause real injury.',
      'Squeezing the fish to hold it still. Hold gently - they calm down.',
    ],
    safetyNotes: ['Pinch hook barbs with pliers before fishing - kinder to fish, easier on fingers.'],
    relatedGear: [
      { name: 'Fishing Forceps / Hemostat', productId: 'fishing-forceps-hemostat' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/wJ3zz-UCKCo',
      title: 'How to Handle Fish for Safe Catch and Release - Pennsylvania Fish and Boat Commission',
    },
    relatedPrintableSlug: 'fishing-quick-reference-card',
  },

  // ── SHELTER SETUP ─────────────────────────────────────────────────────────
  {
    slug: 'pitching-a-tent',
    category: 'shelter',
    title: 'Pitching a Tent',
    tagline: 'A two-person, fifteen-minute job - done right.',
    metaDescription:
      'A two-person, fifteen-minute job, done right. Pick a flat, drained spot, stake corners at 45 degrees, and clip in the rainfly before sundown.',
    difficulty: 'Beginner',
    useCases: ['First night at a new site', 'Setting up before dark', 'Teaching kids the order'],
    whenToUse: 'Always before sundown. Tents are twice as hard in the dark.',
    timeRequired: '15-20 minutes for a 4-person dome',
    materials: ['Tent body and rainfly', 'Poles', 'Stakes (and a backup set)', 'Footprint or ground cloth'],
    steps: [
      'Pick a flat, well-drained spot. Walk it; lie down on it. If it’s lumpy now, it will be lumpy at 3 a.m.',
      'Lay the footprint or ground cloth where the tent goes. Tuck any edges of the ground cloth that stick past the tent floor - exposed edges funnel rain under you.',
      'Spread the tent body on the footprint. Identify door direction; door faces away from prevailing wind.',
      'Assemble poles. Most tents have shock-corded poles that snap together - let them, don’t force them.',
      'Slide poles through their sleeves or clip them to the tent. Raise the tent by inserting pole ends into the corner grommets one at a time.',
      'Stake out the four corners with stakes driven at a 45° angle, leaning away from the tent. Pull the tent floor taut as you go.',
      'Drape the rainfly over the tent. Match its corners to the tent corners and clip in. Stake out the fly’s vestibule guy lines.',
    ],
    proTips: [
      'Practice in the yard once before the trip. The first setup of any new tent always takes twice as long as the second.',
      'Mark "this end front" on the inside of the rainfly with a Sharpie after first setup. Saves a minute every trip.',
    ],
    commonMistakes: [
      'Pitching on a slope and hoping. Sleep with your head uphill or relocate.',
      'Skipping the rainfly because the sky is clear. Dew is wetter than people think.',
    ],
    safetyNotes: ['Never pitch under a dead tree limb. Look up before you stake down.'],
    relatedGear: [
      { name: 'Coleman Sundome 4-Person Tent', productId: 'fwc-tent-sundome' },
      { name: 'Coleman Sundome 6-Person Tent', productId: 'tent-sundome-6' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/ha43JNTtus4',
      title: 'How to Set Up a Tent',
    },
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/1/13/Dome_tent.svg',
      alt: 'Diagram of a dome tent with crossing pole structure',
      attribution: 'Dome tent diagram by Germo - Wikimedia Commons (Public domain)',
    },
    relatedPrintableSlug: 'backyard-test-checklist',
  },
  {
    slug: 'site-selection',
    category: 'shelter',
    title: 'Site Selection',
    tagline: 'Where you pitch matters more than what you pitch.',
    metaDescription:
      'Where you pitch matters more than what you pitch. Look up for dead branches, pick flat raised ground, face the door leeward, and stay 200 feet from water.',
    difficulty: 'Beginner',
    useCases: ['Arriving at a campground with multiple sites', 'Backcountry site choice', 'Re-pitching after weather forecast changes'],
    whenToUse: 'Before you unload the car. Five minutes here saves a wet night.',
    materials: ['Eyes, common sense', 'A weather check from earlier in the day'],
    steps: [
      'Look up. Reject any site under dead branches, leaning trees, or widow-makers.',
      'Look down. Pick flat, slightly elevated ground. Avoid depressions where rain pools.',
      'Check the wind. Place the tent so the door opens leeward (away from the wind).',
      'Note the sun. East-facing sites get morning sun and dry out fast. West-facing sites stay warmer at sunset.',
      'Listen. Avoid the site next to the camp road, the bathroom path, and the dumpster.',
      'Think about water. Tent at least 200 feet from any stream or lake - both for safety and to protect the shoreline.',
    ],
    proTips: [
      'Walk three sites before picking one. The first one that looks fine usually has a flaw the third doesn’t.',
      'Drag your foot through the grass - you’ll feel hidden roots and rocks faster than your eyes will see them.',
    ],
    commonMistakes: [
      'Pitching in the lowest, flattest spot. Lowest = wettest after a storm.',
      'Setting up directly under a "perfect" big tree. Branches break.',
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/JprjFmg07f8',
      title: 'REI Family Camping Tip: Choosing a Campsite',
    },
  },

  // ── CAMP SETUP ────────────────────────────────────────────────────────────
  {
    slug: 'campsite-layout',
    category: 'camp-setup',
    title: 'Campsite Layout',
    tagline: 'Three zones, in this order: sleep, kitchen, fire.',
    metaDescription:
      'Three zones, in this order: sleep, kitchen, fire. Keep the tent at least 15 feet from the fire ring and the cooler upwind of smoke. A beginner skill.',
    difficulty: 'Beginner',
    useCases: ['Arriving at a new site', 'Coaching kids on where things go', 'Multi-night basecamp'],
    whenToUse: 'Right after you pick the site, before unpacking everything.',
    materials: ['Your tent, kitchen kit, chairs, and gear bins'],
    steps: [
      'Stand in the middle of the site. Identify three zones: sleep, kitchen, fire.',
      'Sleep zone goes furthest from the fire ring - at least 15 feet away, in the flattest, driest spot.',
      'Kitchen zone goes between sleep and fire, on a flat surface (often the picnic table).',
      'Fire zone is the existing fire ring, with chairs in a half-circle facing the sleep zone.',
      'Place your cooler and food-bin "kitchen" upwind of the fire - smoke ruins food faster than people think.',
      'Run a clothesline between two trees on the sleep-zone side for wet towels, swimsuits, and headlamps.',
    ],
    proTips: [
      'Headlamps live in one place: a hook on a tent pole or a pocket on the gear bin. "Where’s my headlamp" is the most-asked camp question. End it.',
      'A 10x10 canopy over the kitchen zone changes everything if rain shows up.',
    ],
    commonMistakes: [
      'Tents downwind of the fire - your sleeping bags will smell like smoke for the rest of the trip.',
      'Kitchen on the ground next to the fire. Embers travel.',
    ],
    relatedGear: [
      { name: 'CROWN SHADES 10x10 Pop-Up Canopy', productId: 'crown-shades-10x10-canopy' },
      { name: 'TIMBER RIDGE Oversized High Back Camping Chair', productId: 'camp-chairs' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/dfpE0x6xTPU',
      title: 'How to Select a Campsite - REI',
    },
  },
  {
    slug: 'setup-order',
    category: 'camp-setup',
    title: 'The Setup Order',
    tagline: 'The order to unload and pitch, so nothing waits on something else.',
    metaDescription:
      'The order to unload and pitch so nothing waits on anything else: tent first, then sleep gear, kitchen, and fire stack. About 45-60 minutes for four.',
    difficulty: 'Beginner',
    useCases: ['First trip', 'Arriving close to dark', 'Splitting tasks between two adults'],
    whenToUse: 'Every arrival. Same order every time builds family muscle memory.',
    timeRequired: '45-60 minutes for a family of four',
    materials: ['Whatever you brought - that’s the point'],
    steps: [
      'Park, but don’t unload yet. Walk the site and pick zones first.',
      'Pitch the tent. Tent first means a place to throw bags out of the rain if weather turns.',
      'Inflate sleeping pads and lay sleeping bags. Sleep gear in the tent before dinner means you’re not setting up bedding by headlamp later.',
      'Set the kitchen: stove on the picnic table, cooler in the shade, water jug nearby.',
      'Build the fire-ready stack: tinder, kindling, fuel logs in three piles next to the ring. Don’t light yet.',
      'Set chairs in their half-circle. Hang the lantern. Run the clothesline.',
      'Now light dinner. Camp is set.',
    ],
    proTips: [
      'Assign zones to people, not tasks. Adult A: tent + sleep. Adult B: kitchen + fire. Kids: fetch firewood + collect kindling. Everyone busy, no one waiting.',
      'The "no headlamps before sunset" rule forces an honest setup pace. Beat the dark.',
    ],
    commonMistakes: [
      'Unloading the entire car onto the picnic table first. Now you have nowhere to cook.',
      'Lighting the fire before the tent is up. Fire pulls focus and the tent gets pitched in twilight.',
    ],
    relatedGear: [
      { name: 'Coleman Lantern Hanger', productId: 'fwc-lantern-hanger' },
      { name: 'Consciot LED Camping Lantern (2-pack)', productId: 'fwc-lantern-consciot' },
    ],
  },

  // ── SAFETY & FIRST AID ────────────────────────────────────────────────────
  {
    slug: 'building-a-camp-first-aid-kit',
    category: 'safety',
    title: 'Building a Camp First-Aid Kit',
    tagline: 'What actually goes in the bag - and what doesn’t.',
    metaDescription:
      "What actually goes in a camp first-aid kit, and what doesn't. A checklist from gauze and moleskin to antihistamine, plus how to store and refresh it.",
    difficulty: 'Beginner',
    useCases: ['First trip', 'Pre-trip kit refresh', 'Hand-me-down kit you’re not sure is complete'],
    whenToUse: 'Before every trip. A kit you didn’t check is a kit that’s missing things.',
    materials: [
      'Soft zip pouch or hard case',
      'Adhesive bandages (variety of sizes)',
      '4x4 gauze pads + medical tape',
      'Triangular bandage (for slings or pressure)',
      'Antiseptic wipes',
      'Tweezers, small scissors, safety pins',
      'Pain reliever (acetaminophen or ibuprofen)',
      'Antihistamine (Benadryl)',
      'Hydrocortisone cream + antibiotic ointment',
      'Moleskin or blister tape',
      'Nitrile gloves (2 pairs)',
      'Emergency blanket (Mylar)',
      'A short list of group medical info: meds, allergies, emergency contacts',
    ],
    steps: [
      'Lay every item out on a table. Inventory against this list.',
      'Replace anything expired (check pain relievers and antihistamines especially).',
      'Repackage in a zip pouch you can find in the dark - bright color, labeled outside.',
      'Put it in the same place every trip: in the tent, in the kitchen bin, or at the top of the gear box.',
      'Tell every adult on the trip where the kit is.',
    ],
    proTips: [
      'Buy a pre-built kit (Adventure Medical Kits or REI house brand) and add the items it’s missing. Cheaper than building from scratch.',
      'Tape a printed copy of group meds and emergency contacts inside the lid. You’ll be glad in a real moment.',
    ],
    commonMistakes: [
      'Bringing a kit you’ve never opened. You won’t find the gauze when it counts.',
      'Skipping nitrile gloves. They protect you and the patient.',
    ],
    safetyNotes: [
      'Know the nearest hospital and the campground’s 911 address before you arrive. Cell signal is unreliable at most campgrounds.',
      'A first-aid kit is for first response. For anything beyond a scrape or splinter, get the patient to definitive care.',
    ],
    safetyTone: 'critical',
    relatedGear: [
      { name: 'Thriad First Aid Kit (430 pcs)', productId: 'thriad-first-aid-430' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/mYWmUsTHLKo',
      title: '10 Must-Haves for Your Hiking First-Aid Kit - REI with NOLS Wilderness Medicine',
    },
  },
  {
    slug: 'common-camp-injuries',
    category: 'safety',
    title: 'Common Camp Injuries',
    tagline: 'Burns, cuts, blisters, ticks - what to do, in order.',
    metaDescription:
      'Burns, cuts, blisters, ticks, sprains, and stings: the first move for each, in order. Plus the signs, like anaphylaxis, that mean calling 911 right away.',
    difficulty: 'Beginner',
    useCases: ['Any trip', 'Trips with kids', 'Hikes longer than a campground loop'],
    whenToUse: 'Read once before the trip. Recognition + first move is what matters.',
    materials: ['First-aid kit on hand'],
    steps: [
      'Burn (minor): cool with running water for 15+ minutes. No ice, no butter. Cover loosely with sterile gauze. Pain reliever.',
      'Cut (minor): rinse with clean water, apply pressure with gauze until bleeding stops, antibiotic ointment, bandage.',
      'Blister: don’t pop a small one. Pad around it with moleskin to prevent rubbing. If popped already, clean it, ointment, gauze.',
      'Tick: grasp the tick with tweezers as close to the skin as possible. Pull straight up, slow and steady. Don’t twist. Save the tick in a zip-lock if there’s any concern.',
      'Sprained ankle: RICE - rest, ice (or cold stream water in a bag), compression with a bandage, elevate. Reassess in an hour.',
      'Bee sting: scrape the stinger out with a credit card edge. Antihistamine. Watch for swelling beyond the sting site or breathing changes - that’s a 911 call.',
    ],
    proTips: [
      'For any head injury, even a "they seem fine," watch for an hour: vomiting, confusion, or worsening headache means seek care.',
      'Take a photo of any tick before disposing - it helps doctors identify the species if symptoms appear later.',
    ],
    commonMistakes: [
      'Putting butter, ice, or oil on a burn. All make it worse.',
      'Pulling a tick by twisting or with a hot match. Both can leave mouthparts behind.',
    ],
    safetyNotes: [
      'Anaphylaxis (severe allergic reaction) is a 911 call. Symptoms: throat tightness, hives spreading, difficulty breathing.',
      'Any altered mental status, severe bleeding, or unstable injury is a 911 call. Don’t hesitate.',
    ],
    safetyTone: 'critical',
    relatedGear: [
      { name: 'Thriad First Aid Kit (430 pcs)', productId: 'thriad-first-aid-430' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/mfZaTHz0wxQ',
      title: 'How to Prevent Blisters and Care for Them - REI',
    },
  },

  // ── STARGAZING ────────────────────────────────────────────────────────────
  {
    slug: 'finding-constellations',
    category: 'stargazing',
    title: 'Finding Constellations',
    tagline: 'Three you can pick out tonight - without an app.',
    metaDescription:
      'Three constellations you can pick out tonight without an app: the Big Dipper, Orion, and Cassiopeia. Let your eyes adjust 10-15 minutes, then find Polaris.',
    difficulty: 'Beginner',
    useCases: ['Cloudless nights at any campsite', 'A wind-down activity for kids', 'Any night the moon is small'],
    whenToUse: 'After full dark - about 90 minutes after sunset.',
    timeRequired: '15-30 minutes',
    materials: ['Dark sky', 'Red-light headlamp (white light kills night vision)', 'Optional: stargazing app'],
    steps: [
      'Let your eyes adjust for 10-15 minutes. No phone screens - even a glance resets your night vision.',
      'Find the Big Dipper. It’s the easiest shape: seven bright stars that form a ladle, low in the northern sky.',
      'Use the Big Dipper to find Polaris: trace a line through the two stars at the front edge of the dipper’s bowl, extend it about five times that distance. That’s the North Star.',
      'Find Orion (winter through early spring): three bright stars in a row form Orion’s Belt, with bright Betelgeuse and Rigel framing it.',
      'Find Cassiopeia: a flattened "W" shape opposite the Big Dipper from Polaris. Some seasons it looks more like an "M."',
      'Sit back. The longer you look, the more you see - including satellites and the occasional shooting star.',
    ],
    proTips: [
      'A red headlamp (or red plastic over a white one) lets you read a star chart without ruining 20 minutes of dark adaptation.',
      'New moon weekends are dark-sky weekends. Plan around them if you can.',
    ],
    commonMistakes: [
      'Looking at your phone mid-session. Even a quick text wipes your dark adaptation.',
      'Standing in the campground’s lit area. Walk to the darkest spot you can safely reach.',
    ],
    relatedGear: [
      { name: 'Black Diamond Spot 400 Headlamp (red mode)', productId: 'black-diamond-spot-400' },
      { name: 'Sky Guide or Stellarium Mobile (free app)' },
    ],
    relatedSkills: ['stargazing/reading-a-star-chart', 'stargazing/constellations-by-season', 'stargazing/using-red-light-at-camp'],
    relatedPrintableSlug: 'northern-hemisphere-constellation-wheel',
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/-S8u-fYCoY0',
      title: 'How to Find the Big Dipper - Star Walk Kids',
    },
  },
  {
    slug: 'reading-a-star-chart',
    category: 'stargazing',
    title: 'Reading a Star Chart',
    tagline: 'How to orient a planisphere - and why the sky looks different at 9pm vs midnight.',
    metaDescription:
      'How to orient a planisphere overhead while facing north, check it against Polaris, and why the sky at 9pm differs from midnight as it rotates.',
    difficulty: 'Beginner',
    useCases: ['Pairing a printable chart with a real night sky', 'Teaching kids how the sky rotates', 'Planning what to look for before sunset'],
    whenToUse: 'Once your eyes are dark-adapted, in the darkest spot you can safely stand at camp.',
    timeRequired: '5 minutes to orient, 20-30 to use',
    materials: ['A printed star chart or planisphere', 'Red-light headlamp', 'A way to face north (compass app, the Big Dipper, or sunset memory)'],
    steps: [
      'Match the date on the planisphere wheel to the time you’ll be looking. The chart is calibrated for 9pm by default - at midnight, advance the date by about 45 days to see what’s actually overhead.',
      'Stand facing north. Hold the chart up flat above your head, with the "N" edge pointing toward true north (not magnetic - most apps default to magnetic; for stargazing it’s close enough).',
      'The center of the chart is the point directly overhead (the zenith). The outer circle is the horizon. Stars near the edge are low; stars near the center are high.',
      'Find Polaris (the North Star) on the chart and in the sky. If they line up, your orientation is right. If not, rotate the chart until they do.',
      'Pick one constellation, identify it on the chart, then find it in the sky. Big Dipper or Cassiopeia is the easiest first target - both are circumpolar (always visible from the Northern Hemisphere).',
      'Re-orient every 30-60 minutes. The sky rotates roughly 15° per hour, so what was on the eastern horizon at 9pm is overhead by 3am.',
    ],
    proTips: [
      'Trailstead’s printable Northern Hemisphere Constellation Wheel is built to be read with this technique. Print, fold, bring.',
      'A planisphere and a star app agree on the bright stars but disagree on faint ones - trust your chart for the constellation shapes, the app for satellite tracking.',
    ],
    commonMistakes: [
      'Holding the chart flat in front of you instead of overhead. The chart shows the dome of the sky as if you were looking up - front-of-face orientation flips left and right.',
      'Setting the chart for the wrong time. A 9pm chart used at midnight points you at constellations that have already set.',
    ],
    relatedGear: [
      { name: 'Black Diamond Spot 400 Headlamp (red mode)', productId: 'black-diamond-spot-400' },
      { name: 'A planisphere sized for your latitude (40°N covers most of the lower 48)', productId: 'planisphere' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/6KdMC4Myty0',
      title: 'How to Use a Planisphere (Star Chart) - Astronomy Tutorial',
    },
    relatedSkills: ['stargazing/finding-constellations', 'stargazing/constellations-by-season', 'stargazing/finding-dark-sky-sites'],
    relatedPrintableSlug: 'northern-hemisphere-constellation-wheel',
  },
  {
    slug: 'constellations-by-season',
    category: 'stargazing',
    title: 'Constellations by Season',
    tagline: 'Which shapes are up tonight depends on the date - here’s the cheat sheet.',
    metaDescription:
      'Which constellations are up tonight depends on the date. A season-by-season cheat sheet, from the Summer Triangle to Orion and the year-round Big Dipper.',
    difficulty: 'Beginner',
    useCases: ['Picking what to look for before you go out', 'Pairing a camp date with a target sky'],
    whenToUse: 'Any clear night - the targets shift roughly every three months.',
    timeRequired: '20-60 minutes',
    materials: ['Eyes', 'Optional: red-light headlamp + printed chart'],
    steps: [
      'Year-round (circumpolar): Big Dipper, Little Dipper, Polaris, Cassiopeia, Cepheus, Draco. From the Northern Hemisphere these never set - they wheel around Polaris all night, every night.',
      'Spring (March-May, 9-11pm): Leo (the lion, with the bright star Regulus), Boötes (the kite shape ending in red Arcturus), Virgo (containing Spica, blue-white).',
      'Summer (June-August): the Summer Triangle owns the sky - Vega in Lyra, Deneb in Cygnus, Altair in Aquila. Scorpius rises low in the south with red Antares at its heart.',
      'Fall (September-November): the Great Square of Pegasus sits high overhead. Andromeda extends from one corner - the Andromeda Galaxy is naked-eye visible from a dark site.',
      'Winter (December-February): the richest sky of the year. Orion dominates, with Sirius (brightest star in the sky) below and to the left, Taurus and the Pleiades cluster above and to the right, Gemini high overhead.',
      'A constellation rises about 4 minutes earlier each night (2 hours per month) - by the time it’s overhead at 9pm in one month, it’s setting at 9pm three months later.',
    ],
    proTips: [
      'New moon weekends are dark-sky weekends. Use the lunar calendar to plan camp nights when the sky is darkest.',
      'The Andromeda Galaxy is the farthest object you can see with your naked eye - 2.5 million light-years away. From a Bortle 3 sky or darker, it’s a faint smudge near the Great Square.',
    ],
    commonMistakes: [
      'Looking for winter constellations on a summer night. Orion is below the horizon all summer; don’t spend an hour searching.',
      'Forgetting that latitude shifts what you see. From the Texas Hill Country you can see parts of Scorpius that Maine campers never get a clean view of.',
    ],
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Orion_constellation_map.svg',
      alt: 'Star chart of the constellation Orion with bright stars labeled - the iconic winter shape used as a seasonal anchor',
      attribution: 'Orion constellation map by Torsten Bronger / Kxx - Wikimedia Commons (CC BY-SA 3.0)',
    },
    relatedSkills: ['stargazing/finding-constellations', 'stargazing/reading-a-star-chart', 'stargazing/watching-a-meteor-shower'],
    relatedPrintableSlug: 'northern-hemisphere-constellation-wheel',
    relatedGear: [
      { name: 'Planisphere Star Wheel (40°N)', productId: 'planisphere' },
    ],
  },
  {
    slug: 'spotting-the-planets',
    category: 'stargazing',
    title: 'Spotting the Planets',
    tagline: 'How to tell a planet from a star without opening an app.',
    metaDescription:
      "How to tell a planet from a star without an app: planets don't twinkle, outshine nearby stars, and follow the ecliptic. Find Venus, Jupiter, Mars, Saturn.",
    difficulty: 'Beginner',
    useCases: ['First identification challenge with kids', 'Bright objects you spot before full dark', 'Confirming what an app told you'],
    whenToUse: 'Twilight through early evening for Venus and Mercury; all night for Jupiter, Saturn, and Mars when they’re up.',
    timeRequired: '5-15 minutes',
    materials: ['A clear sky', 'Optional: a stargazing app to confirm'],
    steps: [
      'Planets don’t twinkle. Stars twinkle (their light passes through more atmosphere); planets show a steadier light. This is the single best filter - if it twinkles, it’s a star.',
      'Planets are usually brighter than nearby stars. If one "star" outshines everything around it, it’s likely a planet.',
      'Planets follow the ecliptic - the line the sun and moon trace across the sky. If you can see where the sun set and where the moon is, planets line up roughly along that arc.',
      'Venus is the brightest. White, dazzling, only visible near sunrise (morning star) or sunset (evening star). Often mistaken for an aircraft landing light.',
      'Jupiter is second-brightest. Yellow-white, very steady, visible most of the night when it’s in season. The Galilean moons are visible through small binoculars as four tiny dots in a line.',
      'Mars is unmistakably red-orange. Dimmer than Jupiter most of the time, but obvious by color. Brightest during opposition (every ~26 months).',
      'Saturn is yellow-white and dimmer than Jupiter. The rings need binoculars or a telescope to see - naked-eye it’s a steady, golden "star."',
    ],
    proTips: [
      'A pair of $30 7×35 binoculars turn Jupiter from a bright dot into a tiny disk with four moons. The single biggest budget-to-wow upgrade in stargazing.',
      'Mercury is the hard one - always close to the sun, only visible for ~30 minutes at twilight a few weeks per year. Most stargazers go years between sightings.',
    ],
    commonMistakes: [
      'Confusing Venus for an aircraft. Venus doesn’t move relative to the stars over a few minutes; aircraft do.',
      'Expecting all five naked-eye planets to be up at once. Half the time, two or three are behind the sun and unavailable.',
    ],
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/4/47/Celestial_equator_and_ecliptic.svg',
      alt: 'Diagram of the celestial sphere showing the celestial equator and the ecliptic - the line planets and the Sun travel along the sky',
      attribution: 'Celestial equator and ecliptic by Joshua Cesa - Wikimedia Commons (CC BY-SA 3.0)',
    },
    relatedSkills: ['stargazing/finding-constellations', 'stargazing/watching-a-meteor-shower', 'stargazing/finding-dark-sky-sites'],
    relatedPrintableSlug: 'northern-hemisphere-constellation-wheel',
    relatedGear: [
      { name: 'Celestron Outland X 8x42 Binoculars', productId: 'celestron-outland-binoculars' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/qaF14j4peC8',
      title: 'How to Spot a Planet - We The Curious',
    },
  },
  {
    slug: 'watching-a-meteor-shower',
    category: 'stargazing',
    title: 'Watching a Meteor Shower',
    tagline: 'When to go out, where to look, and why you don’t need any equipment.',
    metaDescription:
      'When to go out, where to look, and why you need no equipment. Pick a peak near a new moon, find dark sky, lie back, and give it 1-3 hours after midnight.',
    difficulty: 'Beginner',
    useCases: ['Family camp night with a memorable hook', 'A reason to camp on a specific weekend', 'Quiet evening activity with no setup'],
    whenToUse: 'On or within a day or two of the shower’s peak. Best viewing is usually after midnight, when the radiant is high overhead.',
    timeRequired: '1-3 hours of patient watching',
    materials: ['A reclining camp chair or a blanket on the ground', 'Warm layers (you’ll be still for hours)', 'Snacks', 'Optional: red headlamp'],
    steps: [
      'Pick the right shower. The reliable annual ones: Quadrantids (Jan 3-4), Lyrids (Apr 22-23), Eta Aquariids (May 5-6), Perseids (Aug 12-13), Orionids (Oct 21-22), Leonids (Nov 17-18), Geminids (Dec 13-14). Perseids and Geminids are the strongest.',
      'Check the moon. A full moon during peak washes out half the meteors. New moon weekends near a peak are gold.',
      'Get to the darkest sky you reasonably can. Bortle 4 or darker. Even a small town’s glow cuts visible meteor counts in half.',
      'Lie back so the whole dome of sky is in your field of view. Don’t fixate on the radiant - the longest, brightest meteors appear 60-90° away from it.',
      'Adjust to the dark for at least 20 minutes before counting. No phone screens.',
      'Be patient. Even at peak, expect 1 meteor every 1-3 minutes from a dark site. The Geminids and Perseids can hit 50-100/hr at their best, but only late, high, and dark.',
    ],
    proTips: [
      'The Perseids peak in mid-August - warm nights, long camping season, the best beginner meteor shower in the calendar. Plan a camp trip around it once.',
      'The Geminids are technically richer but fall in mid-December - cold camping, but the only major shower visible early in the evening.',
    ],
    commonMistakes: [
      'Watching for 15 minutes and giving up. Meteor counts are an hour-long average - sustain at least 60 minutes for a real impression of the rate.',
      'Looking through binoculars. Naked eye only - meteors flash across too much sky for any narrow field of view to catch.',
    ],
    relatedGear: [
      { name: 'Reclining camp chair', productId: 'gci-freestyle-rocker' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/_wN5nJ5Vaks',
      title: 'Perseid Meteor Shower - Viewing Tips from NASA',
    },
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/f/fe/The_radiant_point_for_the_Perseid_meteor_shower.svg',
      alt: 'Diagram of the Perseid meteor shower radiant point in the constellation Perseus - the area of the sky meteors appear to stream from',
      attribution: 'Perseid radiant diagram by Sanu N - Wikimedia Commons (CC BY-SA 4.0)',
    },
    relatedSkills: ['stargazing/spotting-the-planets', 'stargazing/reading-lunar-phases', 'stargazing/finding-dark-sky-sites'],
    relatedPrintableSlug: 'northern-hemisphere-constellation-wheel',
  },
  {
    slug: 'reading-lunar-phases',
    category: 'stargazing',
    title: 'Reading Lunar Phases for Camping',
    tagline: 'Which moon phase to plan around - for stargazing, hiking, or kids who fear the dark.',
    metaDescription:
      "Which moon phase to plan a camping trip around: new moon for the darkest stargazing, first quarter or full moon for night walks or a nervous kid's trip.",
    difficulty: 'Beginner',
    useCases: ['Picking a camp weekend for stargazing', 'Choosing a moonlit night for a kid-friendly walk', 'Avoiding a pitch-dark first trip with a nervous kid'],
    whenToUse: 'Before booking - the lunar cycle is 29.5 days, so any specific phase is on a known date.',
    timeRequired: '2 minutes with a calendar',
    materials: ['A lunar phase calendar (timeanddate.com or any weather app)'],
    steps: [
      'New moon: the moon is between earth and sun - invisible at night. Best for stargazing, deepest sky.',
      'Waxing crescent (days 1-7): a thin sliver in the western sky after sunset. Sets early, leaves the rest of the night dark.',
      'First quarter (day ~7): half-illuminated, sets around midnight. Good compromise - moonlit early evening, dark after midnight.',
      'Waxing gibbous (days 8-13): mostly full, up most of the night. Bad for stargazing, great for after-dark camp walks.',
      'Full moon (day ~14): up all night, the whole landscape is silver. Worst stargazing of the cycle, best night-hiking.',
      'Waning gibbous, last quarter, waning crescent (days 15-29): mirror images of the waxing phases. Last quarter rises around midnight - the dawn moon.',
    ],
    proTips: [
      'For a camping trip planned around the night sky, target the weekend nearest the new moon.',
      'For a young kid’s first night camping, target the first quarter or full moon. The light reduces "the woods are scary" by 80%.',
    ],
    commonMistakes: [
      'Planning a meteor shower trip during a full moon. The moonlight cuts visible counts in half or worse.',
      'Forgetting that the moon rises at a different time every night - about 50 minutes later than the night before.',
    ],
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Phases-of-the-moon-diagram.svg',
      alt: 'Diagram of the eight phases of the moon - from new moon through full moon and back, the 29.5-day lunar cycle',
      attribution: 'Phases of the moon diagram by Horst Frank et al. / MikeRun - Wikimedia Commons (CC BY-SA 3.0)',
    },
    relatedSkills: ['stargazing/watching-a-meteor-shower', 'stargazing/finding-dark-sky-sites', 'stargazing/finding-constellations'],
    relatedPrintableSlug: 'northern-hemisphere-constellation-wheel',
    relatedGear: [
      { name: 'Planisphere Star Wheel (40°N)', productId: 'planisphere' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/SDhlPEMkiOo',
      title: 'STEMonstrations: Moon Phases - NASA',
    },
  },
  {
    slug: 'using-red-light-at-camp',
    category: 'stargazing',
    title: 'Using Red Light at Camp',
    tagline: 'Why red light preserves night vision - and how to set up a camp that doesn’t wreck your eyes.',
    metaDescription:
      "Why red light preserves night vision, and how to run a camp that doesn't wreck your eyes: headlamps on red before sunset, white light for emergencies only.",
    difficulty: 'Beginner',
    useCases: ['Stargazing nights', 'Any camp activity after full dark', 'Walking to the bathroom without ruining 20 minutes of dark adaptation'],
    whenToUse: 'After dark, anywhere a white headlamp would otherwise be on.',
    timeRequired: 'No time cost - it’s a setting',
    materials: ['A headlamp with a red-light mode (most modern models have one)', 'Or red plastic / red gel taped over a white headlamp lens'],
    steps: [
      'Switch every headlamp at camp to red mode before sunset. Once full dark hits, white light from one person wipes everyone’s dark adaptation in seconds.',
      'Set lanterns to red or warm-orange if they have the option. If not, dim them to the lowest setting.',
      'Brief everyone - kids especially - that "white light is for emergencies only" once it’s dark. The camp becomes the dark-sky preserve.',
      'For reading a star chart, use red light only. The eye’s rod cells (responsible for night vision) are mostly insensitive to red wavelengths above 650nm, so red light reads as "nearly dark" to your dark-adapted eye.',
      'When you finish stargazing, leave the headlamps on red until you’re inside the tent - even a single white-light flick reverses 15+ minutes of adaptation.',
    ],
    proTips: [
      'A $1 sheet of red theater gel from a local theater supply (or 2 layers of red plastic from a craft store) tapes onto any white headlamp lens and works just as well as a built-in red mode.',
      'Red light is also less attractive to mosquitoes than white - a small but real bonus on summer nights.',
    ],
    commonMistakes: [
      'Using white light at the picnic table during dinner, then expecting to stargaze 5 minutes later. Dark adaptation takes 20-30 minutes - give it the time.',
      'Forgetting that phone screens are dark-vision-killers. Use the device’s red-screen / "night shift" mode, or just keep the phone in your pocket.',
    ],
    relatedGear: [
      { name: 'Black Diamond Spot 400 Headlamp (red mode built-in)', productId: 'black-diamond-spot-400' },
    ],
    relatedSkills: ['stargazing/finding-constellations', 'stargazing/reading-a-star-chart', 'stargazing/finding-dark-sky-sites'],
    relatedPrintableSlug: 'northern-hemisphere-constellation-wheel',
  },
  {
    slug: 'finding-dark-sky-sites',
    category: 'stargazing',
    title: 'Finding Dark-Sky Sites',
    tagline: 'How to read the Bortle scale and pick a campground where the Milky Way is actually visible.',
    metaDescription:
      'How to read the Bortle scale on a light-pollution map and pick a campground where the Milky Way shows. For a stargazing trip, aim for Bortle 4 or darker.',
    difficulty: 'Beginner',
    useCases: ['Booking a camping trip with stargazing as the focus', 'Choosing between two equidistant campgrounds', 'Setting kid expectations about what the sky will look like'],
    whenToUse: 'During trip planning - light pollution is a property of the location, not the night.',
    timeRequired: '10 minutes with a light-pollution map',
    materials: ['lightpollutionmap.info or DarkSky International park finder', 'Your candidate campground’s coordinates'],
    steps: [
      'Open lightpollutionmap.info and search for the campground name or drop a pin at its coordinates. The color overlay shows the Bortle scale rating: white/red is heavily polluted, gray/black is dark.',
      'Bortle 1-3: Milky Way visible naked-eye, faint constellations visible, the Andromeda Galaxy is a clear smudge. The kind of sky most people have never seen.',
      'Bortle 4-5: major constellations clearly visible, faint ones washed out, Milky Way visible as a band but not detailed. Most rural campgrounds.',
      'Bortle 6-7: only bright constellations and planets visible, Milky Way invisible. Suburban-edge campgrounds.',
      'Bortle 8-9: only the brightest stars and the moon. Inner-city sky.',
      'For a camping trip with stargazing as the goal, target a Bortle 4 or darker site. Bortle 3 or darker is genuinely transformative.',
      'DarkSky International maintains a list of certified Dark Sky Parks and Sanctuaries - these are the gold standard. Big Bend NP, Death Valley NP, Cherry Springs SP (PA), Natural Bridges NM (UT), Acadia NP, and most of the Desert Southwest are excellent.',
    ],
    proTips: [
      'A new-moon weekend at a Bortle 3 site is the same sky humans saw for 200,000 years before electricity. Worth planning a trip around once.',
      'Elevation matters too - a 6,000-ft Colorado site is darker than a sea-level Texas site at the same Bortle rating, because there’s less atmosphere overhead.',
    ],
    commonMistakes: [
      'Assuming "national park = dark sky." Some popular national parks (Yosemite Valley, Zion main canyon) are surprisingly bright due to ranger station and lodge lighting. Check the map.',
      'Ignoring local horizon glow. A Bortle 3 site 30 miles from a city still shows a glow in the city’s direction - face the opposite way for the best stargazing.',
    ],
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/6/69/World_light_pollution.jpg',
      alt: 'World map of artificial light pollution at night - bright clusters mark heavily urbanized regions, dark areas indicate Bortle 1-3 sky',
      attribution: 'World light pollution map by David Lorenz - Wikimedia Commons (attribution-only license)',
    },
    relatedSkills: ['stargazing/reading-lunar-phases', 'stargazing/watching-a-meteor-shower', 'stargazing/using-red-light-at-camp'],
    relatedPrintableSlug: 'northern-hemisphere-constellation-wheel',
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/nGSjIujumIA',
      title: 'Losing the Dark - International Dark-Sky Association',
    },
  },

  // ── KNIFE SKILLS ──────────────────────────────────────────────────────────
  {
    slug: 'safe-knife-handling',
    category: 'knife-skills',
    title: 'Safe Knife Handling',
    tagline: 'The four rules every knife use depends on.',
    metaDescription:
      'The four rules every knife use depends on: cut away from your body, keep your other hand clear, move slowly, and keep the blade sharp. Then sheath it.',
    difficulty: 'Beginner',
    useCases: ['General camp tasks', 'Food prep', 'Cord cutting'],
    whenToUse: 'Any time a knife is in use - your knife or a kid’s.',
    materials: ['A camp knife (folder or fixed)', 'Awareness'],
    steps: [
      'Always cut away from your body - never toward your hand, leg, or another person.',
      'Keep your non-knife hand clear of the blade path. If your other hand is steadying the work, position it behind the cutting line.',
      'Use slow, controlled movements. Power belongs to a hatchet; precision belongs to a knife.',
      'Keep the blade sharp. A dull knife slips and is the most common cause of camp cuts.',
      'When you stop using the knife - even for a minute - close the folder or sheath the fixed blade. Never set an open blade down.',
    ],
    proTips: [
      'Establish a "blood circle" - an arm’s length around you with no people. If anyone enters, stop cutting.',
      'Sit when carving anything that takes longer than a minute. Standing fatigue is the silent enemy.',
    ],
    commonMistakes: [
      'Cutting toward yourself "just for one cut."',
      'Using too much force when the blade is dull - slips happen at the end of a hard push.',
      'Setting an open blade on a log "for a second."',
    ],
    safetyNotes: [
      'Never run with a knife - open or closed.',
      'Sheath or close the blade any time it leaves your hand.',
      'Supervise children; first-time knife users need an adult within arm’s reach.',
      'Stop immediately if you’re tired, distracted, or being interrupted. Set the knife down and re-engage.',
    ],
    safetyTone: 'critical',
    relatedGear: [{ name: 'Beginner folding knife (Opinel No. 7 or No. 8)', productId: 'opinel-no7-folding-knife' }],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/oSDXbfmPdhU',
      title: 'Knife Safety 101: Kids, Scouts, Bushcraft, Camping',
    },
  },
  {
    slug: 'how-to-hold-a-knife',
    category: 'knife-skills',
    title: 'How to Hold a Knife',
    tagline: 'Three grips for three jobs - and the one to never use.',
    metaDescription:
      'Three knife grips for three jobs, standard, pinch, and reinforced, and the one to never use. Match the grip to carving, food prep, or cord before you cut.',
    difficulty: 'Beginner',
    useCases: ['Carving', 'Food prep', 'Cutting cord'],
    whenToUse: 'Match the grip to the job before you start cutting.',
    materials: ['Camp knife'],
    steps: [
      'Standard grip (most jobs): wrap all four fingers around the handle, thumb resting on top of the spine. Strong, controlled.',
      'Pinch grip (food prep, fine cuts): index finger and thumb pinch the blade just above the bolster, the other three fingers wrap the handle. Maximum control, minimum power.',
      'Reinforced grip (carving toward something stable, never toward you): standard grip with the thumb of your other hand pressing on the back of the blade for added force. Both hands stay behind the cutting edge.',
      'Test each grip on a piece of softwood before doing real work. Find which feels stable for your hand size.',
      'Never grip with the blade pointing toward your wrist or body - even for a "quick" task.',
    ],
    proTips: [
      'Kids find the pinch grip uncomfortable at first - start them on the standard grip and add pinch grip when they’ve mastered control.',
      'A handle that’s slick from sunscreen or sweat is dangerous. Wipe both before cutting.',
    ],
    commonMistakes: [
      'Holding too far back on the handle - reduces control.',
      'Wrapping the thumb across the blade for "extra grip." Slips lead to deep cuts.',
    ],
    safetyNotes: [
      'If your grip slips even once, stop and reset. A second slip is much more likely.',
      'Children should learn the standard grip only, supervised, before any other technique.',
    ],
    safetyTone: 'critical',
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/LcOILLaFo7I',
      title: '5 Essential Knife Grips for Bushcraft (and How to Use Them)',
    },
    relatedGear: [
      { name: 'Opinel No.7 Carbon Steel Folding Knife', productId: 'opinel-no7-folding-knife' },
    ],
  },
  {
    slug: 'basic-cuts',
    category: 'knife-skills',
    title: 'Basic Cuts: Push and Pull',
    tagline: 'The two foundational strokes every camp cut comes from.',
    metaDescription:
      'The push cut and the pull cut, the two strokes every camp carving cut comes from. Practice both on a softwood stick, and brace every pull cut with a thumb.',
    difficulty: 'Beginner',
    useCases: ['Carving', 'Whittling', 'Shaping a tent peg'],
    whenToUse: 'Any time you’re removing material from wood with a knife.',
    materials: ['Knife', 'A piece of softwood (pine, basswood)'],
    steps: [
      'Push cut (forearm muscles): grip the knife in standard grip. Place the blade against the wood, edge angled into the cut. Push the blade away from you with your knife arm only - body braced.',
      'Pay attention to where the blade exits the cut. That spot must be clear of your body and any other person.',
      'Pull cut (controlled, fine work): grip the knife with the blade angled toward you, but use a thumb-assist from the wood-holding hand on the back of the blade.',
      'Pull the blade slowly toward you. The thumb-assist controls the depth - your knife arm pulls only an inch or two, never more.',
      'Practice both on a stick: push cuts to remove bark, pull cuts to shape a fine point.',
    ],
    proTips: [
      'A push cut takes wood off fast; a pull cut refines the shape. Most projects use both.',
      'If chips are tearing instead of slicing, your blade is dull or your angle is wrong. Re-angle before re-sharpening.',
    ],
    commonMistakes: [
      'Push-cutting toward yourself. The blade can slip past the wood.',
      'Pull-cutting without a thumb-assist - pulls become deep slips when the wood gives way.',
    ],
    safetyNotes: [
      'A pull cut without a thumb-assist is the single most common source of carving injuries. Use the brace every time.',
      'Stop and rest after 15 minutes of carving. Fatigue causes slips.',
    ],
    safetyTone: 'critical',
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/Ve-jVpUIE-E',
      title: 'Whittling Tips - The 8 Basic Cuts to Master',
    },
    relatedGear: [
      { name: 'Opinel No.7 Carbon Steel Folding Knife', productId: 'opinel-no7-folding-knife' },
    ],
  },
  {
    slug: 'knife-care-and-storage',
    category: 'knife-skills',
    title: 'Knife Care & Storage',
    tagline: 'A clean, sharp, oiled knife is a safe knife.',
    metaDescription:
      'A clean, sharp, oiled knife is a safe knife. Wash and dry it after food, oil it with mineral oil, sharpen with a few light strokes, and store it bone-dry.',
    difficulty: 'Beginner',
    useCases: ['End of trip', 'Mid-trip food-prep cleanup', 'Long-term storage'],
    whenToUse: 'Wipe after every use. Oil and sharpen at the end of every trip.',
    materials: ['Soft cloth', 'Mild soap and water', 'A small bottle of mineral oil', 'A pull-through sharpener or a small whetstone'],
    steps: [
      'After cutting food, wash the blade with mild soap and warm water. Dry it immediately - water + steel = rust.',
      'After cutting non-food (cord, wood), wipe with a dry cloth and check for sap or pitch. A drop of cooking oil removes sap.',
      'At the end of a trip, dry the blade fully and apply a thin film of mineral oil. Wipe excess.',
      'Sharpen with a pull-through sharpener at home: 3-5 strokes per side, with light pressure.',
      'Store the knife open in a dry place to let any residual moisture escape. A folder closed-and-wet rusts at the pivot.',
      'Once dry, store closed or sheathed in a cool, dry spot - not a damp basement, not a hot car.',
    ],
    proTips: [
      'A knife that needs more than 10 strokes per side per session is being abused or stored wet. Fix the cause, not just the blade.',
      'Mineral oil is food-safe; gun oil is not. Use the right one for a kitchen-or-camp knife.',
    ],
    commonMistakes: [
      'Storing a wet folder closed. The pivot rusts shut.',
      'Sharpening too often. Each sharpening removes metal - over-sharpening shortens a blade’s life.',
    ],
    safetyNotes: [
      'A dull knife is a dangerous knife - it slips. Sharpen routinely; don’t wait for total dullness.',
      'Test sharpness on paper, not your thumb.',
    ],
    relatedGear: [
      { name: 'Pull-through sharpener (Lansky or Smith’s)', productId: 'pull-through-knife-sharpener' },
      { name: 'Mineral oil (food safe)', productId: 'mineral-oil-food-safe' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/oF432CMib3c',
      title: '5 Steps to Sharpen Your Whittling Knife',
    },
  },

  // ── WOODCARVING ───────────────────────────────────────────────────────────
  {
    slug: 'sharpening-a-stick',
    category: 'woodcarving',
    title: 'Sharpening a Stick',
    tagline: 'The classic first carving project - a clean, controlled point.',
    metaDescription:
      'The classic first carving project: a clean, controlled point on a dry, thumb-thick stick. Seated push cuts and steady quarter turns, about 10-15 minutes.',
    difficulty: 'Beginner',
    timeRequired: '10-15 minutes',
    useCases: ['First carving project', 'Roasting stick', 'Shelter pin or improvised stake'],
    whenToUse: 'When you’ve learned safe knife handling and want to practice push cuts on a real piece.',
    outcome: 'A smooth, even point on a strong, dry stick.',
    materials: ['A dry, straight stick (about as thick as your thumb)', 'A camp knife', 'A flat seat'],
    steps: [
      'Sit down on a log or low stool. Standing carving is for experienced carvers only.',
      'Select a dry, straight stick - green wood splits, wet wood is wobbly. Aim for thumb-thick and shoulder-length.',
      'Hold the stick firmly at the far end, pointed away from your body. The hand holding the stick stays well behind the cut zone.',
      'Use small, controlled push cuts to shave bark off the working end first. Let the blade do the work.',
      'Once the bark is off, start tapering: angle the blade and shave thin slices from the outside down to the eventual tip.',
      'Rotate the stick a quarter turn every few cuts. Even rotation gives you a symmetrical point.',
      'Finish with light pull cuts to smooth ridges. Stop when the point is what you wanted - over-sharpening weakens it.',
    ],
    proTips: [
      'A dry stick that creaks when you bend it is good carving wood. One that flexes silently is too green.',
      'Stop every few minutes to rest your grip. Tired hands slip.',
    ],
    commonMistakes: [
      'Carving on a green stick - it splits and shreds.',
      'Pulling the blade toward your hand. Push cuts, away from the body, every time.',
    ],
    safetyNotes: [
      'Always carve away from yourself.',
      'Stop if you’re distracted, interrupted, or tired.',
      'Keep a "blood circle" - an arm’s length clear around you with no other people.',
    ],
    safetyTone: 'critical',
    variations: [
      'Make a roasting stick: leave the point a bit blunter, and shave bark from the last 12 inches for clean food contact.',
      'Add grip notches near the holding end with shallow stop-cuts and small pull cuts.',
      'Bone the tip white by carving deeper for a decorative tan-and-cream contrast.',
    ],
    relatedGear: [{ name: 'Beginner folding knife (Opinel No. 7 or No. 8)', productId: 'opinel-no7-folding-knife' }],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/fBlHReffXTY',
      title: 'Carving a Sharp Point Tip',
    },
  },
  {
    slug: 'marshmallow-stick',
    category: 'woodcarving',
    title: 'Marshmallow Stick',
    tagline: 'A sharpened stick’s big sibling - taller, cleaner, food-safe.',
    metaDescription:
      "A sharpened stick's big sibling: a long, bark-free green willow or hardwood roasting stick with one point or two prongs. A 15-20 minute campfire project.",
    difficulty: 'Beginner',
    timeRequired: '15-20 minutes',
    useCases: ['Campfire dessert', 'Hot dog roasting', 'Quiet pre-dinner activity for kids'],
    outcome: 'A long, smooth, two-pronged or single-point stick that doesn’t shed bark into your s’mores.',
    materials: ['A green willow or hardwood stick (about ¾ inch thick, 3-4 feet long)', 'A knife', 'A seat'],
    steps: [
      'Find a stick about as thick as your thumb and as long as your outstretched arm. Green willow works well - it bends without snapping over a fire.',
      'Sit down. Hold the stick well away from your body, the carving end pointing forward.',
      'Use push cuts to remove all bark from the last 12-18 inches. Bark in a marshmallow is unpleasant.',
      'Taper the working end to a clean point with the same technique as a sharpened stick.',
      'For a two-prong fork: split the last 3 inches lengthwise with a careful, controlled push cut, then sharpen each prong.',
      'Smooth the stripped section with light pull cuts (with a thumb-assist) so there are no splinters.',
    ],
    proTips: [
      'Green wood is the right call here - dry sticks burn, green sticks just darken.',
      'A two-prong stick holds two marshmallows side by side, which is exactly what kids want.',
    ],
    commonMistakes: [
      'Using a dry/dead stick - it’ll catch fire halfway through your s’more.',
      'Skipping the bark-removal section. Bark cooks into the marshmallow and tastes terrible.',
    ],
    safetyNotes: [
      'Never carve standing up over kids or other people.',
      'Sharp sticks become weapons in a kid’s hand near a fire - supervise extension cords and stick swings.',
      'Cut only away from yourself.',
    ],
    safetyTone: 'critical',
    variations: [
      'Twin-fork (two prongs)',
      'Single point with a notch behind the tip to keep the marshmallow from sliding off',
      'Carved grip: shallow stop-cuts in a ring at the holding end so it’s easy to find in the dark',
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/HXqbizBWtLU',
      title: 'Making Campfire Roasting Sticks',
    },
    relatedGear: [
      { name: 'Opinel No.7 Carbon Steel Folding Knife', productId: 'opinel-no7-folding-knife' },
    ],
  },
  {
    slug: 'tent-peg-carving',
    category: 'woodcarving',
    title: 'Tent Peg Carving',
    tagline: 'A real, working tent stake from a found stick.',
    metaDescription:
      'Carve a working tent stake from a found hardwood stick: a four-sided point and a stop-cut notch that holds a guy line. An intermediate 20-30 minute build.',
    difficulty: 'Intermediate',
    timeRequired: '20-30 minutes',
    useCases: ['Replacing a lost or broken plastic stake', 'Bushcraft practice', 'Backup pegs for tarp rigging'],
    outcome: 'A pointed, notched hardwood peg that holds a guy line in firm ground.',
    materials: ['A dry hardwood stick, ~¾ inch thick, ~10 inches long', 'A camp knife', 'A small saw or batoning stick (optional)'],
    steps: [
      'Sit down. Trim the stick to about 10 inches with a saw or by careful batoning.',
      'Sharpen the bottom (the end going into the ground) to a 4-sided pyramid point: four flat push cuts, one per side, rotating the stick.',
      'About 1 inch from the top end, cut a stop-cut on one side: hold the blade perpendicular to the stick and press straight in to a depth of about ⅛ inch.',
      'From below the stop-cut, take light push cuts up to it to remove material - creating a small shoulder. This is where the guy line will rest.',
      'Optional: cut a matching shoulder on the opposite side for a cleaner look and better line retention.',
      'Smooth the top so a mallet or rock won’t shred it. Round the corners slightly.',
    ],
    proTips: [
      'Hardwood (oak, ash, maple) holds up; softwood (pine) splits when you drive it.',
      'Make two or three at a time - pegs disappear into duff and one is rarely enough.',
    ],
    commonMistakes: [
      'Driving an unmodified pointed stick - it works once, then splits. The shoulder notch is what holds the line.',
      'Using green wood. Green pegs dry crooked and split as they shrink.',
    ],
    safetyNotes: [
      'Stop-cuts use straight pressure, not a slicing motion. Pressing too hard slips.',
      'Sit when carving - driving hardwood requires a stable base.',
    ],
    safetyTone: 'critical',
    variations: [
      'Carve a shallow groove around the top instead of a shoulder - the line tightens around the groove.',
      'Add a 45° angle to the top so a mallet hits cleanly.',
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/7C23P5UwTX4',
      title: 'Bushcraft Basics: How To Make A Tent Stake',
    },
    relatedGear: [
      { name: 'Opinel No.7 Carbon Steel Folding Knife', productId: 'opinel-no7-folding-knife' },
    ],
  },
  {
    slug: 'decorative-notches',
    category: 'woodcarving',
    title: 'Decorative Notches',
    tagline: 'A stop-cut + a chip cut. Three patterns to practice on.',
    metaDescription:
      'A stop-cut plus a chip cut, repeated around a stick. Practice three patterns, a ring, a chevron, and a spiral, to personalize a walking stick in 15-20 min.',
    difficulty: 'Intermediate',
    timeRequired: '15-20 minutes',
    useCases: ['Personalizing a walking stick', 'Marking grip points', 'Quiet creative time at camp'],
    outcome: 'Clean, uniform decorative notches around a stick or wooden handle.',
    materials: ['A bark-free, sanded stick or handle', 'A camp knife', 'A pencil for marking (optional)'],
    steps: [
      'Mark the notch positions lightly with a pencil. Even spacing matters more than perfect placement.',
      'Make the first stop-cut: hold the blade perpendicular to the stick at one edge of the notch and press straight in, about ⅛ inch deep.',
      'From the opposite side of the notch, angle the blade at about 30° toward the stop-cut and take a thin push cut. The chip should pop free against the stop-cut.',
      'If the chip doesn’t pop free, deepen the stop-cut and try again - don’t force the angle cut.',
      'Repeat the stop-cut/angle-cut pattern around the stick at each pencil mark.',
      'Smooth any ragged edges with a very light pull cut (thumb-assist).',
    ],
    proTips: [
      'Three patterns to start with: a single ring (one notch row), a chevron (alternating angles around the circumference), and a spiral (notches that move down the stick).',
      'Notches catch dirt over time - that’s the point. They’ll darken into the wood.',
    ],
    commonMistakes: [
      'Skipping the stop-cut and going straight to angle cuts - chips tear and notches look ragged.',
      'Cutting too deep on the stop-cut. ⅛ inch is plenty for visible texture.',
    ],
    safetyNotes: [
      'Stop-cuts press straight in. Don’t rock the blade - it can pop off and slip.',
      'Carve on a stable surface; never on your thigh.',
    ],
    safetyTone: 'critical',
    variations: [
      'Stained notches: rub charcoal from the fire into the cuts for sharp dark lines.',
      'Date and trip notches: one notch per camping trip, dated below.',
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/XQVX7BzlldY',
      title: 'Whittling: How to Make a Stop Cut',
    },
    relatedGear: [
      { name: 'Opinel No.7 Carbon Steel Folding Knife', productId: 'opinel-no7-folding-knife' },
    ],
  },

  // ── COOKING (expanded) ────────────────────────────────────────────────────
  {
    slug: 'camp-coffee',
    category: 'cooking',
    title: 'Camp Coffee',
    tagline: 'Hot, strong, made without a machine - three methods that actually work.',
    metaDescription:
      'Hot, strong coffee made without a machine. Three camp methods that actually work, cowboy, pour-over, and percolator, with grind and ratios for each.',
    difficulty: 'Beginner',
    useCases: [
      'Morning ritual on any multi-night trip',
      'Keeping a night-watch alert',
      'Rewarding the person who started the fire',
    ],
    whenToUse: 'Whenever you need coffee and have a stove, a fire, or boiling water.',
    materials: [
      'Ground coffee (medium-coarse grind works for all three methods)',
      'A heat source and a pot or kettle',
      'A mug per person',
      'Cowboy method: nothing else needed',
      'Pour-over method: a lightweight dripper (Aeropress, GSI Ultralight) and a filter',
      'Percolator method: a camp percolator',
    ],
    steps: [
      'Boil water. For best flavor, let it cool for 30 seconds off the boil - about 200°F.',
      'Cowboy coffee: add 2 tablespoons of grounds per 8 oz of water directly to the pot. Simmer 4 minutes. Remove from heat, add a splash of cold water to sink the grounds, pour slowly.',
      'Pour-over: set the dripper on your mug, add a filter and 2 tablespoons of grounds. Pour water in slow circles. Total brew time 3-4 minutes.',
      'Percolator: fill the basket with grounds (1 tablespoon per 6 oz of water), fill the pot with cold water below the basket, set on medium heat. Once it starts perking, brew 7-10 minutes.',
      'Taste before adding anything. Camp coffee is often stronger than expected.',
    ],
    proTips: [
      'Pre-measure grounds at home in a small zip-lock so you\'re not guessing in the dark.',
      'A pinch of salt cuts bitterness in cowboy or percolator coffee.',
      'Aeropress makes espresso-strength coffee and cleans up in 30 seconds - worth the weight.',
    ],
    commonMistakes: [
      'Boiling pour-over water too hard - it scorches the grounds and turns coffee bitter.',
      'Under-dosing grounds to "save weight." Weak coffee is worse than no coffee.',
    ],
    safetyNotes: ['Handle boiling water carefully in a moving camp kitchen. Set the pot on flat ground before pouring.'],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/VSNj0ZjIsJI',
      title: 'Camp Coffee - Percolator Method',
    },
    relatedSkills: ['cooking/two-burner-stove-basics', 'cooking/cast-iron-cooking', 'cooking/one-pot-camp-meals'],
    relatedPrintableSlug: '3-day-camp-meal-planner',
  },
  {
    slug: 'cast-iron-cooking',
    category: 'cooking',
    title: 'Cast Iron Cooking at Camp',
    tagline: 'The most durable camp kitchen tool - if you know how to use it.',
    metaDescription:
      'The most durable camp kitchen tool, if you know how to use it. Preheat slowly, cook over coals, skip the soap, and oil it while warm so it never rusts.',
    difficulty: 'Beginner',
    useCases: [
      'Cooking directly over a fire or camp stove burner',
      'Searing proteins with better heat retention than thin pans',
      'Dutch oven baking over coals',
    ],
    whenToUse: 'When you want real cooking results - not just boiling water - and have the car space to carry it.',
    materials: [
      'A 10-12 inch cast iron skillet or a 4-6 quart Dutch oven',
      'A heat-resistant handle mitt or pot lifter',
      'A stiff brush or chain-mail scrubber for cleaning',
      'A thin coat of oil for re-seasoning after cleaning',
    ],
    steps: [
      'Preheat slowly. Cast iron holds heat well but heats unevenly if rushed. Low heat for 3-5 minutes, then medium.',
      'Add oil or butter once the pan is warm. It should shimmer, not smoke.',
      'Cook as normal. Do not move food until it releases naturally - it sticks when you rush it.',
      'After cooking, let the pan cool partially before cleaning - never plunge hot cast iron into cold water.',
      'Scrub with a brush and hot water. No soap for seasoned pans. Dry completely over low heat.',
      'While still warm, rub a thin film of oil on the cooking surface with a paper towel. Let cool.',
    ],
    proTips: [
      'For campfire cooking: place the skillet on a grate over established coals, not open flame. Steady heat beats big heat.',
      'Dutch oven baking rule of thumb: two-thirds of the coals on the lid, one-third underneath.',
      'Acidic foods (tomatoes, citrus) strip seasoning. Cook these last or use a different pot.',
    ],
    commonMistakes: [
      'Using high heat immediately - hot spots warp food, not the pan.',
      'Leaving it wet. A single night of moisture starts rust.',
      'Scrubbing off the seasoning with dish soap, then wondering why everything sticks.',
    ],
    safetyNotes: [
      'Cast iron retains heat long after leaving the fire. Use a mitt and set it on a heat-safe surface.',
      'The handle gets as hot as the pan over a campfire - always use a grip.',
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/MDE0TAwJBt4',
      title: 'Cast Iron Cooking Over a Campfire',
    },
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/f/f7/Griswold_cast_iron_skillet.jpg',
      alt: 'A seasoned cast iron skillet with a pour spout and long handle',
      attribution: 'Cast iron skillet photo by NMorales (WMF) - Wikimedia Commons (CC BY-SA 4.0)',
    },
    relatedSkills: ['cooking/two-burner-stove-basics', 'cooking/camp-coffee', 'cooking/one-pot-camp-meals'],
    relatedPrintableSlug: '3-day-camp-meal-planner',
    relatedGear: [
      { name: 'Lodge 10.25" Cast Iron Skillet', productId: 'lodge-cast-iron-skillet' },
    ],
  },

  // ── SAFETY (expanded) ─────────────────────────────────────────────────────
  {
    slug: 'food-storage-and-bear-bags',
    category: 'safety',
    title: 'Food Storage and Bear Bags',
    tagline: 'The rule is simple: zero food in the tent, ever.',
    metaDescription:
      'The rule is simple: zero food in the tent, ever. How to hang a bear bag 12 feet up and 200 feet from your tent, or use a canister or bear box every night.',
    difficulty: 'Beginner',
    useCases: [
      'Any campsite in bear country',
      'Any campsite where wildlife has been reported',
      'Preventing raccoons, mice, and squirrels from raiding camp',
    ],
    whenToUse: 'Every night at camp, without exception. Also at midday if leaving camp unattended.',
    materials: [
      'PCT bear hang: 50 ft of paracord and a stuff sack',
      'Bear canister: an approved hard-sided container (required in some parks)',
      'Bear box: many established campsites have one - use it',
    ],
    steps: [
      'Identify the hang tree: 200 feet from your tent, a live branch 20+ feet high and 10 feet from the trunk.',
      'Place all food, scented items (toothpaste, sunscreen, lip balm, trash) in the bag. Nothing scented stays in the tent.',
      'Tie a small rock to one end of the paracord. Toss it over the branch at least 10 feet out from the trunk.',
      'Attach the food bag to the rope. Hoist it so the bag hangs at least 12 feet off the ground and 6 feet below the branch.',
      'Tie off the free end to a separate tree. Check that the bag can\'t be reached from the trunk or pulled down from below.',
      'At night, hang within 30 minutes of finishing dinner. Bears pattern on camp smells.',
    ],
    proTips: [
      'The PCT hang (counterbalance method) works with a single branch and is faster in practice than the classic two-tree method.',
      'Ursack sacks are a legal alternative to hard canisters in many areas - lighter and easier to hang.',
      'Never cook or eat in or near your tent. The smell lingers for hours.',
    ],
    commonMistakes: [
      'Hanging the bag too close to the trunk - a bear can shimmy up and reach it.',
      'Forgetting scented non-food items. Bears investigate lip balm, bug spray, and dirty dishes.',
      'Using a branch that\'s too thin - it will bend down to the bear\'s reach under the bag\'s weight.',
    ],
    safetyNotes: [
      'If a bear does enter camp, make yourself large and loud. Do not run.',
      'Bear spray is effective only if you carry it on your person - not buried in the food bag.',
      'Report all bear encounters to the camp host or ranger station.',
    ],
    safetyTone: 'critical',
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/hIIMwwNpFmY',
      title: 'How to Hang a Bear Bag - Washington Trails Association',
    },
  },
  {
    slug: 'water-purification',
    category: 'safety',
    title: 'Water Purification',
    tagline: 'Never drink unfiltered backcountry water. Here\'s how to fix that.',
    metaDescription:
      'Never drink unfiltered backcountry water. Filter it, treat it with tablets, or boil it, the one method that kills all pathogens, viruses included.',
    difficulty: 'Beginner',
    useCases: [
      'Any trip where you\'re sourcing water from streams, lakes, or springs',
      'Emergency backup when camp water runs out',
      'Filtering well water at primitive sites',
    ],
    whenToUse: 'Any water source that isn\'t a sealed municipal supply. "Clear" does not mean "clean."',
    materials: [
      'Filter method: a squeeze filter (Sawyer Squeeze, Platypus QuickDraw)',
      'Chemical method: iodine tablets or Aquatabs (chlorine dioxide)',
      'Boil method: a pot and a heat source',
      'A collection vessel (water bottle or soft flask)',
    ],
    steps: [
      'Collect water from the fastest-moving, clearest part of the source - upstream of any camp or trail crossing.',
      'Filter method: fill the dirty bag, screw on the filter, squeeze into a clean vessel. Fast (1 liter in under a minute) and tastes natural.',
      'Chemical method: drop one tablet per liter. Wait 30 minutes before drinking (4 hours for Giardia-safe treatment with chlorine dioxide). Best as backup.',
      'Boil method: bring water to a rolling boil for 1 minute (3 minutes above 6,500 ft). Let cool. Most reliable - kills everything. Slowest.',
      'For turbid (murky) water: pre-filter through a bandana into a separate vessel before using your main filter.',
    ],
    proTips: [
      'A Sawyer Squeeze weighs 3 oz and lasts a lifetime with backflushing. It\'s the easiest upgrade from chemical tabs.',
      'Keep your dirty and clean bags on opposite sides of your pack. Cross-contamination defeats the purpose.',
      'At a car campsite with a hose bib: still verify it\'s potable - some non-potable taps exist at trailheads.',
    ],
    commonMistakes: [
      'Touching the dirty bag threads to the clean vessel neck - this bypasses the filter entirely.',
      'Not backflushing the Sawyer filter after use. It clogs and flow rate drops to unusable.',
      'Assuming fast-moving water is safe. Giardia cysts float and thrive in any natural source.',
    ],
    safetyNotes: [
      'Boiling is the only method that kills all pathogens, including viruses - filters and most chemicals don\'t.',
      'Symptoms of Giardia appear 1-3 weeks after exposure. Report any GI illness after a backcountry trip to a doctor.',
    ],
    safetyTone: 'critical',
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/DIZz3iiZ2TY',
      title: 'How to Filter and Purify Water for Camping and Backpacking',
    },
    relatedGear: [
      { name: 'Sawyer Squeeze Water Filter', productId: 'sawyer-squeeze-water-filter' },
    ],
  },
  {
    slug: 'weather-reading',
    category: 'safety',
    title: 'Reading Weather at Camp',
    tagline: 'The sky tells you what\'s coming - if you know the language.',
    metaDescription:
      "The sky tells you what's coming if you know the language. A 2-minute morning read of clouds, wind, and pressure, and when thunder means get off the ridge.",
    difficulty: 'Beginner',
    useCases: [
      'Deciding whether to break camp before a storm',
      'Reading afternoon thunderstorm risk on exposed terrain',
      'Recognizing when to get off a ridge or out of the water',
    ],
    whenToUse: 'Every morning at camp - a 2-minute sky read sets your risk profile for the day.',
    materials: [
      'Your eyes',
      'A basic cloud identification chart (downloaded offline before the trip)',
      'A barometer app (phone) for pressure trend - optional but useful',
    ],
    steps: [
      'Check the sky at sunrise. Flat, high clouds (cirrus, cirrostratus) on their own = fair weather. Thickening clouds that lower through the day = incoming front.',
      'Watch cloud direction. If upper clouds move in a different direction than lower ones, wind shear is building - conditions can change fast.',
      'Cumulus towers building vertically by mid-morning are a warning. Flat-topped cumulus = stable. Vertical towers (cumulonimbus anvils) = thunderstorm within hours.',
      '"Red sky at night, sailor\'s delight. Red sky at morning, sailor\'s warning." Works - red sunrise reflects moisture moving in from the west.',
      'Pressure drop: if a barometer app shows rapid falling pressure, a storm is approaching. A slow rise means clearing.',
      'At the first sound of thunder, count seconds to the lightning flash. Every 5 seconds = 1 mile. Under 5 seconds: seek shelter immediately.',
    ],
    proTips: [
      'Download a 7-day forecast and offline radar before leaving cell coverage. Check the 3 PM window - that\'s when afternoon storms peak.',
      'Mountain weather runs 2-3 hours ahead of valley forecasts. If you\'re above treeline by noon, plan to descend by 1 PM on storm-risk days.',
    ],
    commonMistakes: [
      'Assuming morning clearness means all-day clearness in mountains.',
      'Waiting for rain to start before acting. By the time you feel drops from a thunderstorm, lightning is already overhead.',
    ],
    safetyNotes: [
      'Lightning rule: if you can hear thunder, you can be struck. No exceptions. Get off ridges, peaks, and open water immediately.',
      'A vehicle is far safer than a tent in a lightning storm. Use it if nearby.',
    ],
    safetyTone: 'critical',
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/tA827C2uyNs',
      title: 'How to Read Clouds and Predict Weather',
    },
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/5/57/Cloud_types_en.svg',
      alt: 'Diagram of cloud types by altitude - cirrus, cumulus, stratus, and storm formations',
      attribution: 'Cloud types diagram - Wikimedia Commons (CC BY-SA 3.0)',
    },
  },

  // ── ORIENTEERING (expanded) ───────────────────────────────────────────────
  {
    slug: 'reading-a-topo-map',
    category: 'orienteering',
    title: 'Reading a Topographic Map',
    tagline: 'Contour lines turn flat paper into a 3-D picture of the land.',
    metaDescription:
      'Contour lines turn flat paper into a 3-D picture of the land. Spot steep ground, ridges, creeks, and saddles, and preview elevation gain before you hike.',
    difficulty: 'Intermediate',
    useCases: [
      'Planning a hike to understand elevation gain before you start',
      'Identifying where a trail gets steep, exposed, or cliff-prone',
      'Locating water sources, saddles, and ridgelines from the map',
    ],
    whenToUse: 'Before any hike in unfamiliar terrain and at every route decision point on trail.',
    materials: [
      'A 1:24,000 scale USGS topo map of your area (or downloaded via Gaia GPS or CalTopo offline)',
      'A pencil for marking your route',
    ],
    steps: [
      'Find the contour interval in the map legend - often 40 or 80 feet. Every line represents one interval of elevation change.',
      'Closely spaced lines = steep terrain. Widely spaced lines = gentle slope. Vertical cliff = lines that merge.',
      'V-shapes pointing uphill (up-valley) indicate a ridge. V-shapes pointing downhill indicate a drainage or creek valley.',
      'Index contours are the darker, labeled lines. Read the numbers to understand absolute elevation.',
      'Identify key features: a summit is a closed loop (usually labeled). A saddle is an hourglass shape between two summits. A cliff is where lines nearly touch.',
      'Trace your planned route with a finger and "read" the elevation profile - where will you gain, lose, and traverse?',
    ],
    proTips: [
      'Contour lines never cross - if they appear to, one is a cliff overhanging the other, which is shown by hachure marks.',
      'For distance estimation: on a 1:24,000 map, one inch = 2,000 feet (roughly 0.4 miles).',
      'Download Gaia GPS with offline maps before the trip. It overlays your GPS position on the topo in real time.',
    ],
    commonMistakes: [
      'Confusing ridge and valley V-shapes. Ridges V toward higher elevation; valleys V toward lower.',
      'Ignoring the contour interval. An 80-ft interval map looks gentler than a 40-ft map of the same terrain.',
    ],
    relatedSkills: ['orienteering/compass-basics', 'orienteering/orienting-a-map'],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/cl9fqdL9B_8',
      title: 'How To Read a Topographic Map',
    },
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/7/79/Topographic_map_example.png',
      alt: 'Example topographic map with contour lines showing hills, valleys, and a stream',
      attribution: 'Topographic map example - Wikimedia Commons (Public Domain)',
    },
    relatedGear: [
      { name: 'Suunto A-10 Baseplate Compass', productId: 'suunto-a10-compass' },
    ],
  },
  {
    slug: 'sun-navigation',
    category: 'orienteering',
    title: 'Sun Navigation',
    tagline: 'Find north with a stick and a shadow - no compass needed.',
    metaDescription:
      'Find north with a stick and a shadow, no compass needed. Mark the shadow tip twice 15-20 minutes apart to get a true east-west line on any sunny day.',
    difficulty: 'Beginner',
    useCases: [
      'Confirming direction when compass or phone is unavailable',
      'Quick cardinal check on an open trail',
      'Teaching kids a tangible navigation skill',
    ],
    whenToUse: 'Any sunny day when you need to verify or find a cardinal direction.',
    materials: [
      'A straight stick, 2-3 feet long',
      'A flat, open patch of ground',
      'Two small rocks or pegs as markers',
    ],
    steps: [
      'Push the stick vertically into flat ground. Mark the tip of its shadow with a rock. This is your West marker.',
      'Wait 15-20 minutes. The shadow will move. Mark the new shadow tip with a second rock. This is your East marker.',
      'Draw an imaginary line between the two marks: West is the first mark, East is the second.',
      'Stand with West on your left and East on your right. You are now facing North.',
      'Verify: in the Northern Hemisphere, the sun moves west across the southern sky. The shadow sweeps east.',
    ],
    proTips: [
      'The longer you wait between marks, the more accurate your east-west line.',
      'Analog watch method (backup): point the hour hand at the sun. The midpoint between the hour hand and 12 is south.',
      'Works best between 9 AM and 3 PM when shadows are distinct.',
    ],
    commonMistakes: [
      'Rushing the second mark - 5 minutes isn\'t enough for an accurate line.',
      'Using a tilted stick. It must be perfectly vertical or the shadow arc skews.',
    ],
    relatedSkills: ['orienteering/compass-basics', 'orienteering/orienting-a-map'],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/2-kaTUISfm4',
      title: 'Shadow Stick Method: Find Direction Without a Compass',
    },
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Using_watch_and_sun_as_compass.svg',
      alt: 'Diagram of the analog watch sun-compass method showing hour hand aligned to sun',
      attribution: 'Watch-compass diagram by Cmglee - Wikimedia Commons (CC BY-SA 3.0)',
    },
  },

  // ── SHELTER (expanded) ────────────────────────────────────────────────────
  {
    slug: 'hammock-setup',
    category: 'shelter',
    title: 'Hammock Setup',
    tagline: 'Hang level, hang safe, and wake up without back pain.',
    metaDescription:
      'Hang level, hang safe, and wake up without back pain. Pick live trees 12-15 feet apart, use 1-inch straps, aim for a 30-degree hang, and lie on a diagonal.',
    difficulty: 'Beginner',
    useCases: [
      'Car camping or backpacking where two suitable trees exist',
      'An alternative sleep system for summer and shoulder-season trips',
      'A daytime lounge spot at basecamp',
    ],
    whenToUse: 'When live trees are 12-18 feet apart and the canopy shows no dead overhead branches.',
    materials: [
      'A camping hammock with whoopie slings or structural ridgeline',
      'Two 1-inch wide tree straps (at least 60 inches long each) - narrower straps damage bark',
      'Carabiners or hooks that came with the hammock',
      'Optional: a tarp rigged above for rain protection',
    ],
    steps: [
      'Choose trees that are alive, at least 8 inches in diameter, and 12-15 feet apart. Look up - dead branches overhead are "widow makers."',
      'Wrap each tree strap around the trunk at 5-6 feet high. The straps should be approximately level.',
      'Clip the hammock end to each strap. The hammock should hang with a 30-degree angle from the anchor point to the hammock end - roughly a 30° sag.',
      'Sit in the center and check your position: you should lie diagonally across the hammock (not lengthwise) to get a flat lay.',
      'A properly hung hammock has a slight banana shape. If the angle is too shallow, your weight pulls the trees together. Too steep, and you\'ll feel like a taco.',
      'Rig a tarp above using a ridgeline tied between the same trees, 18 inches above hammock height.',
    ],
    proTips: [
      'Lie at a 30-degree diagonal to the hammock centerline. This is the secret to a flat, back-friendly sleep.',
      'Use an underquilt in temperatures below 60°F - sleeping pads compress under you in a hammock and lose insulation.',
      'The "structural ridgeline" trick: tie a line from end to end at 83% of the hammock\'s length. It sets your hang angle automatically.',
    ],
    commonMistakes: [
      'Hanging too high: a 6-foot hang means a 6-foot fall. 18 inches off the ground is the right sleeping height.',
      'Hanging too tight: a hammock hung flat like a bridge pushes your back into a painful C-shape.',
      'Using thin cord or ropes around bark - always use wide straps.',
    ],
    safetyNotes: [
      'Never hang from dead trees or branches, no matter how solid they look.',
      'Wide tree straps (1 inch minimum) are required in Leave No Trace guidelines to prevent bark damage.',
    ],
    relatedGear: [{ name: 'ENO DoubleNest Hammock', productId: 'eno-doublenest-hammock' }],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/QB3kYLRoBcU',
      title: 'How to Hang a Hammock Between Trees - REI',
    },
  },

  // ── HIKING (expanded) ─────────────────────────────────────────────────────
  {
    slug: 'blister-prevention',
    category: 'hiking',
    title: 'Blister Prevention and Treatment',
    tagline: 'Blisters are optional. Most hikers just don\'t know that yet.',
    metaDescription:
      'Blisters are optional. Wear wool or synthetic socks, lace snugly, tape hot spots early with Leukotape, and treat a blister without popping its roof.',
    difficulty: 'Beginner',
    useCases: [
      'Any hike longer than 3 miles',
      'Breaking in new boots before a big trip',
      'Managing hot spots before they become blisters mid-hike',
    ],
    whenToUse: 'Before you leave the trailhead - not after you feel a hot spot.',
    materials: [
      'Moisture-wicking wool or synthetic hiking socks (cotton = guaranteed blisters)',
      'Leukotape P or moleskin for hot spots',
      'Properly fitted boots broken in before the trip',
      'Blister kit: alcohol wipe, a sterile needle, antibiotic ointment, a bandage',
    ],
    steps: [
      'Prevention first: wear moisture-wicking socks, never cotton. Wool socks are warm but blister-resistant even when wet.',
      'Lace boots snugly - heel slippage is the primary cause of heel blisters. Use the "heel lock" lacing technique on any boot with an extra eyelet at the top.',
      'When you feel a hot spot (warmth or friction), stop immediately. Apply Leukotape directly to clean, dry skin over the hot spot. It stays on for days.',
      'If a blister forms but is intact: leave it. The fluid is sterile and protective. Cover with moleskin with a donut hole cut around the blister.',
      'If a blister is large and painful: sterilize a needle with an alcohol wipe. Pierce the edge (not the top) at two points. Press fluid out gently. Cover with antibiotic ointment and a bandage.',
      'Keep the area dry and covered for the rest of the hike.',
    ],
    proTips: [
      'Leukotape is dramatically better than moleskin for prevention. It stays put through sweat and water.',
      'Break in boots on 2-3 day hikes over several weeks before a long trip. No boot is broken in on its first outing.',
      'Two-sock system: a thin liner sock under a thick hiking sock eliminates friction at the foot entirely.',
    ],
    commonMistakes: [
      'Wearing cotton socks - they hold moisture against skin and are the single biggest blister cause.',
      'Waiting to treat until the blister fully forms. A 30-second Leukotape application at the hot spot prevents a 3-day problem.',
      'Popping a blister at the top - the roof is the best bandage you have. Pierce the side instead.',
    ],
    safetyNotes: ['An infected blister (red streaking, pus, fever) requires medical attention. Do not ignore it on a multi-day trip.'],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/0XuEa2J4SyU',
      title: 'How to Prevent and Treat Hiking Blisters',
    },
    relatedSkills: ['hiking/day-hike-essentials'],
    relatedGear: [
      { name: 'Leukotape P Blister Prevention Tape', productId: 'leukotape-blister-prevention' },
    ],
  },

  // ── FISHING (expanded) ────────────────────────────────────────────────────
  {
    slug: 'improved-clinch-knot',
    category: 'fishing',
    title: 'Improved Clinch Knot',
    tagline: 'The knot every angler ties first - attaches any lure or hook to monofilament.',
    metaDescription:
      'The knot every angler ties first, for any hook, lure, or swivel on mono or fluorocarbon. Five wraps, the improved tuck, and wet it before you pull tight.',
    difficulty: 'Beginner',
    useCases: [
      'Tying a hook, lure, or swivel to monofilament or fluorocarbon line',
      'Quick re-rigging after a break-off',
      'Teaching a first-time fisher a single knot that covers 80% of situations',
    ],
    whenToUse: 'Whenever you need to attach a terminal tackle item to monofilament or fluorocarbon line.',
    materials: [
      'Your fishing rod with monofilament or fluorocarbon line',
      'A hook, lure, or swivel',
    ],
    steps: [
      'Thread 6 inches of line through the eye of the hook.',
      'Hold the hook and the main line together. Wrap the tag end (short end) around the main line 5 times, wrapping away from the hook.',
      'Pass the tag end through the small loop formed just above the hook eye.',
      'Now pass the tag end through the large loop you just created (between the wraps and the hook). This is the "improved" step.',
      'Wet the knot with saliva - this lubricates the line and prevents heat damage as you tighten.',
      'Pull the tag end and main line simultaneously until the wraps cinch snugly against the eye. Trim the tag end to ¼ inch.',
    ],
    proTips: [
      'Five wraps is standard for line up to 20 lb test. For heavier line (20-30 lb), reduce to 4 wraps - more wraps won\'t seat properly.',
      'Always wet before tightening. Dry monofilament generates friction heat that weakens the knot by 20-30%.',
      'Pull slowly and steadily, not with a jerk - the wraps need to seat in order.',
    ],
    commonMistakes: [
      'Skipping the "improved" step (the final pass through the big loop). Without it, you just have a basic clinch knot, which slips under load.',
      'Too few wraps on light line - the knot rolls and fails.',
      'Trimming the tag end too short. A ¼ inch tail prevents the knot from slipping back through.',
    ],
    relatedSkills: ['fishing/rod-setup-and-casting', 'fishing/catch-and-release'],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/6zNexwb7TH8',
      title: 'How to Tie the Improved Clinch Knot',
    },
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/KlammerknotenLose.JPG',
      alt: 'A clinch knot tied to a fishing hook eye, shown loosely for clarity',
      attribution: 'Clinch knot photo by StromBer - Wikimedia Commons (CC BY-SA 2.0 DE)',
    },
    relatedGear: [
      { name: 'Monofilament fishing line, 8 lb test', productId: 'monofilament-fishing-line-8lb' },
    ],
    relatedPrintableSlug: 'fishing-quick-reference-card',
  },

  // ── KNOTS (new) ───────────────────────────────────────────────────────────
  {
    slug: 'figure-eight-knot',
    category: 'knots',
    title: 'Figure-Eight Knot',
    tagline: 'The best stopper knot - fast to tie, easy to identify, hard to shake loose.',
    metaDescription:
      'The best stopper knot: fast to tie, easy to identify, hard to shake loose. Also makes a quick fixed loop and is a great first knot for kids.',
    difficulty: 'Beginner',
    useCases: [
      'Stopping a rope end from pulling through a carabiner or pulley',
      'Building a quick loop at the end of a line',
      'Teaching kids their first knot before moving to the bowline',
    ],
    whenToUse: 'Any time you need a bulky stopper or a quick fixed loop at the end of a rope.',
    materials: ['One length of rope or paracord'],
    steps: [
      'Hold the rope and make a loop, crossing the working end over the standing line - you should see a figure-six shape.',
      'Pass the working end under and around the back of the standing line to close the loop into a figure-eight shape.',
      'Thread the working end back through the first loop (from front to back) and pull both ends to seat.',
      'The finished knot should show a clear figure-eight shape. If it looks like a pretzel, restart.',
      'For a fixed loop (figure-eight on a bight): fold the rope in half to make a bight, then tie the same sequence using both strands.',
    ],
    proTips: [
      'Identify it by shape before you clip it. A properly tied figure-eight has a clean, symmetrical number-8 silhouette.',
      'Easier to untie than a bowline after being heavily loaded - press on the top loop with your thumb to break the tension.',
    ],
    commonMistakes: [
      'Under-tightening. A loose figure-eight can be confused with a grapevine or overhand. Pull both ends firmly.',
      'Tying an overhand knot instead - one pass around is an overhand, two passes make the eight. Count the wraps.',
    ],
    safetyNotes: ['Use a figure-eight on a bight rather than a single-strand figure-eight for any load-bearing application.'],
    relatedGear: [{ name: 'Paracord (50 ft)', productId: 'paracord-550-50ft' }],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/GFlwrvggas0',
      title: 'How to Tie a Figure 8 Knot for Climbing - Everything You Need to Know || REI',
    },
    illustration: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/d/db/Figure-eight_knot.svg',
      alt: 'Diagram of a finished figure-eight knot',
      attribution: 'Figure-eight knot diagram by Lucasbosch - Wikimedia Commons (CC BY-SA 3.0)',
    },
    relatedSkills: ['knots/bowline', 'knots/square-knot'],
    relatedPrintableSlug: 'knot-reference-card',
  },
  {
    slug: 'truckers-hitch',
    category: 'knots',
    title: 'Trucker\'s Hitch',
    tagline: 'A compound knot that gives you 3:1 mechanical advantage for lashing loads tight.',
    metaDescription:
      'A compound knot with 3:1 mechanical advantage for lashing loads tight. Tension a tarp ridgeline or roof-rack load, then lock it off with two half hitches.',
    difficulty: 'Intermediate',
    useCases: [
      'Lashing a tarp ridgeline tight between two trees',
      'Securing gear on a roof rack or truck bed',
      'Tensioning a clothesline that won\'t sag',
    ],
    whenToUse: 'When you need to pull a line truly taut and have it stay there - a taut-line hitch won\'t do for heavy loads.',
    materials: ['One length of rope (paracord or 550 cord works well)', 'Two anchor points'],
    steps: [
      'Tie one end to the first anchor with a bowline or round turn and two half hitches.',
      'Run the line to the second anchor. About mid-line, form a bight (a loop in the rope) and twist it 1-2 times to create a fixed loop - this is your purchase point.',
      'Pass the working end around or through the second anchor, then back up through the fixed loop.',
      'Pull the working end downward through the loop - this gives you the 3:1 mechanical advantage. Haul until the line is as tight as you need.',
      'Secure the tensioned working end with two half hitches around the standing line above the loop. Pull them snug so they can\'t shake loose.',
      'The result: a line tight enough to bounce a coin on, held by two half hitches you can release in seconds.',
    ],
    proTips: [
      'The twist you put in the mid-line loop is critical - without it the loop collapses under load. Two full twists hold better than one.',
      'Release: just pull the half hitches apart and lower the working end. It drops fast, so control the tension.',
    ],
    commonMistakes: [
      'Forgetting the securing half hitches - the knot will creep back under sustained load.',
      'Using a weak mid-line loop that collapses when you start hauling. Twist it twice before threading the working end.',
    ],
    relatedGear: [{ name: 'Paracord (50 ft)', productId: 'paracord-550-50ft' }],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/ZJJPySetSRw',
      title: 'How To Tie A Trucker\'s Hitch - A Knot To Know',
    },
    relatedSkills: ['knots/taut-line-hitch', 'knots/bowline', 'shelter/tarp-rigging'],
    relatedPrintableSlug: 'knot-reference-card',
  },

  // ── COOKING (new) ─────────────────────────────────────────────────────────
  {
    slug: 'one-pot-camp-meals',
    category: 'cooking',
    title: 'One-Pot Camp Meals',
    tagline: 'A single pot, one burner, and dinner on the table in 20 minutes.',
    metaDescription:
      'A single pot, one burner, and dinner on the table in 20 minutes. Brown protein, add sauce and pasta, rice, or lentils, then simmer. Almost no washing up.',
    difficulty: 'Beginner',
    useCases: [
      'Any night you want real food without a full kitchen setup',
      'Trips with young kids who need dinner fast',
      'Cutting the washing-up pile to almost nothing',
    ],
    whenToUse: 'Default approach for camp dinners - reserves the Dutch oven and cast iron for when you have time to enjoy them.',
    materials: [
      'A 4-5 quart pot with lid',
      'A two-burner or single-burner camp stove',
      'Pasta, rice, or pre-cooked lentils as the starch base',
      'Canned or fresh protein (sausage, canned chicken, canned beans)',
      'Shelf-stable sauce (marinara jar, salsa, coconut milk can)',
      'Spice packet or pre-mixed seasoning',
    ],
    steps: [
      'Start with protein if it needs browning. Add a splash of oil and cook sausage or ground meat in the pot before anything else. Remove and set aside.',
      'Add the liquid base - water, broth, or a jar of sauce - and bring to a boil.',
      'Add starch: pasta goes in dry, rice needs a 2:1 water ratio, lentils need 3:1. Stir immediately to prevent sticking.',
      'Add the protein back in, plus any canned goods (beans, tomatoes) or vegetables. Reduce heat to a simmer.',
      'Cook time: pasta 8-12 min (al dente holds better at camp), rice 18-20 min covered, lentils 20-25 min. Stir every few minutes.',
      'Taste and season before serving. Salt, chili flakes, and a squeeze of lemon fix almost any flat one-pot meal.',
    ],
    proTips: [
      'Undercook slightly and rest covered for 5 minutes off the heat - carryover cooking finishes the dish without burning the bottom.',
      'Pre-chop onions and garlic at home and seal in a zip-lock. Adds 10 minutes of flavor for zero camp prep.',
    ],
    commonMistakes: [
      'Cooking pasta at too high a boil - the starch clouds the sauce and everything sticks.',
      'Lifting the lid on rice before 18 minutes. The steam is doing the work; letting it out extends cook time significantly.',
    ],
    relatedGear: [
      { name: 'GSI Outdoors Glacier Stainless Camper Cookset', productId: 'gsi-glacier-stainless-camper' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/IYzD4OgH7oM',
      title: 'REI Camp Recipes: One-Skillet Salmon & Veggies',
    },
    relatedSkills: ['cooking/two-burner-stove-basics', 'cooking/cast-iron-cooking', 'cooking/camp-coffee'],
    relatedPrintableSlug: '3-day-camp-meal-planner',
  },
  {
    slug: 'camp-baking',
    category: 'cooking',
    title: 'Camp Baking',
    tagline: 'Biscuits and cornbread from a Dutch oven over coals - no oven required.',
    metaDescription:
      'Bake biscuits and cornbread in a Dutch oven over coals, no oven required. Put most coals on the lid, rotate every 10 minutes, and plan on 40-50 minutes.',
    difficulty: 'Intermediate',
    useCases: [
      'A memorable campfire dessert or breakfast treat',
      'Using a Dutch oven you already brought for chili or stew',
      'Impressing people who said you can\'t bake at a campsite',
    ],
    whenToUse: 'On your second or third night when you\'ve settled into the camp routine and have time to tend the coals.',
    timeRequired: '40-50 minutes including heat-up',
    materials: [
      'A 10-12 inch Dutch oven with a lid that has a lip for holding coals',
      'Charcoal briquettes (16-20 for a 10-inch oven) or a mature wood fire with good coals',
      'Biscuit mix (Bisquick) or cornbread mix - water-activated, no eggs required',
      'A lid lifter or pliers for moving the Dutch oven',
      'Parchment paper (optional, prevents sticking without much cleanup)',
    ],
    steps: [
      'Build or let the fire burn down to a thick coal bed. Charcoal briquettes are more predictable than wood coals - use them if available.',
      'For a 10-inch Dutch oven at ~350°F: place 7 coals under the oven, 11 coals on the lid. The 25% bottom / 75% top ratio prevents scorching.',
      'Line the oven with parchment or grease lightly with oil. Add biscuit or cornbread batter (mix at home, add water at camp).',
      'Put the lid on and set the oven on the bottom coals. Place remaining coals on top of the lid.',
      'Rotate the oven 90° every 10 minutes to prevent hot spots. Lift the lid to check at 20 minutes without letting it drop ash into the food.',
      'Done when a toothpick or stick inserted in the center comes out clean - about 25-35 minutes for biscuits, 30-40 for cornbread.',
    ],
    proTips: [
      'Replace bottom coals halfway through if they\'re turning white (spent). Have 6-8 spare briquettes warming near the fire.',
      'Cinnamon rolls from a can work exactly like biscuit dough - one of the most crowd-pleasing camp breakfasts possible.',
    ],
    commonMistakes: [
      'Too many bottom coals. Scorching from below is the most common Dutch oven mistake. Use the 25/75 rule.',
      'Peeking before 20 minutes. Every lid lift loses heat and adds 3-5 minutes to the bake.',
    ],
    relatedGear: [
      { name: 'Lodge 10-inch Camp Dutch Oven (with lid lip)', productId: 'lodge-dutch-oven' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/AFMlhu02xCQ',
      title: 'How to Use a Dutch Oven at Camp',
    },
    relatedSkills: ['cooking/cast-iron-cooking', 'fire/fire-structures', 'cooking/one-pot-camp-meals'],
    relatedPrintableSlug: '3-day-camp-meal-planner',
  },
  {
    slug: 'camp-food-safety',
    category: 'cooking',
    title: 'Camp Food Safety',
    tagline: 'The rules that keep your whole group eating well instead of suffering.',
    metaDescription:
      'Rules that keep your group eating well, not getting sick: pre-chill the cooler, use block ice, follow the two-hour rule, and cook meat to temperature.',
    difficulty: 'Beginner',
    useCases: [
      'Any trip longer than one night',
      'Any trip with kids or anyone immunocompromised',
      'Planning meals that survive the drive without a cooler disaster',
    ],
    whenToUse: 'When meal planning at home - food safety decisions start before you pack the cooler.',
    materials: [
      'A high-quality cooler (Yeti, RTIC, or similar) pre-chilled with ice',
      'Block ice (lasts longer than cubed)',
      'A separate beverage cooler (so the food cooler stays cold)',
      'A probe thermometer for cooked meats',
    ],
    steps: [
      'Pack the cooler cold: pre-chill it overnight before the trip. A room-temperature cooler melts ice in hours.',
      'Block ice on the bottom, food on top. Meats at the very bottom in sealed containers - they must stay at or below 40°F.',
      'The "two-hour rule": any perishable food out of the cooler for more than 2 hours at temperatures above 40°F must be discarded. In heat above 90°F, the window is 1 hour.',
      'Keep a separate "drinks only" cooler. Opening the food cooler for drinks bleeds cold air 10+ times per day and cuts ice life by half.',
      'Cross-contamination: raw meats in sealed bags, never touching produce or cooked food. One cutting surface for raw meat, a different one for everything else.',
      'Cook proteins to temperature: chicken 165°F, ground beef 160°F, steak 145°F. A $5 probe thermometer is worth bringing.',
      'Wash hands before food handling. Camp water + biodegradable soap works fine. Sanitizer is the backup.',
    ],
    proTips: [
      'Freeze proteins before packing them - they double as additional ice blocks and are still perfectly usable when they thaw on day 1-2.',
      'Shelf-stable food (pasta, beans, rice, nuts) has no safety window concerns. Build meals around shelf-stable carbs with proteins only on days 1-2.',
    ],
    commonMistakes: [
      'Opening the food cooler frequently. Assign one person to open it, with a list, once per meal.',
      'Keeping eggs in the shell in the cooler and packing them where they can crack. Pre-crack into a sealed container at home.',
    ],
    safetyNotes: [
      'Food poisoning symptoms appear 6-48 hours after exposure. If anyone vomits or has diarrhea at camp, assume food contamination and discard all perishables.',
    ],
    relatedSkills: ['safety/food-storage-and-bear-bags', 'cooking/one-pot-camp-meals', 'camp-setup/camp-hygiene'],
    relatedPrintableSlug: '3-day-camp-meal-planner',
    relatedGear: [
      { name: 'Coleman Classic 50-Quart Rolling Cooler', productId: 'coleman-classic-rolling-cooler' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/Wk5TYEBZd2Q',
      title: 'How to Pack a Cooler for Camping - OARS',
    },
  },

  // ── FIRE (new) ────────────────────────────────────────────────────────────
  {
    slug: 'tinder-and-kindling',
    category: 'fire',
    title: 'Tinder and Kindling',
    tagline: 'A fire starts in your hands, not in the log pile.',
    metaDescription:
      'A fire starts in your hands, not in the log pile. Learn which tinder catches, how to make a loose bundle and kindling teepee, and why you never skip sizes.',
    difficulty: 'Beginner',
    useCases: [
      'Starting a fire with a lighter or match, reliably, first try',
      'Building a tinder kit before the trip',
      'Teaching kids that fire is built in stages, not all at once',
    ],
    whenToUse: 'Before you leave home - prepare your tinder kit there. Natural tinder requires scouting before it gets dark.',
    materials: [
      'Tinder (catches a spark and holds a tiny ember): dry leaves, bark shreds, cattail fluff, dried grass, cotton balls with petroleum jelly',
      'Kindling (finger- to pencil-thick sticks that bridge tinder to fuel): dry twigs, fatwood shavings, wood shavings',
      'Small fuel (thumb-thick sticks): split dry wood or purchased firewood split to kindling size',
      'A lighter or waterproof matches',
    ],
    steps: [
      'Collect tinder first. It must be bone dry - crumble it in your fingers and listen for a crinkle. Any spring or flexibility means moisture.',
      'Natural tinder: the underside of dead bark (dry even in rain), cattail heads pulled apart, dry grass bent into a bird\'s-nest ball, or the dead interior of a standing dead tree.',
      'Prepared tinder: cotton balls rolled in petroleum jelly burn for 3-4 minutes, catch a spark easily, and pack in a film canister. Make a dozen before any trip.',
      'Arrange the tinder bundle in a loose, airy ball - not a compressed mass. Air is fuel; the bundle should have gaps you can see light through.',
      'Build your kindling stack over the tinder before lighting: a small teepee of pencil-thin sticks over the bundle, a slightly larger ring of finger-thick sticks around that.',
      'Light the tinder from the windward side at the base. As flames establish in the tinder, gently blow at the base to feed the kindling - short, steady breaths, not a single hard puff.',
    ],
    proTips: [
      'Fatwood - the resin-soaked heartwood of a dead pine - lights in damp conditions when nothing else will. Find it where a pine trunk meets the roots, or buy fatwood sticks.',
      'The fire is built from small to large: tinder lights kindling, kindling lights small fuel, small fuel lights logs. Skipping a stage is the most common beginner mistake.',
    ],
    commonMistakes: [
      'Skipping straight to thick logs. Logs do not catch from a lighter. Build up through every size.',
      'Packing the tinder too tightly. A compressed tinder ball smolders and dies for lack of air.',
    ],
    relatedSkills: ['fire/starting-a-fire', 'fire/fire-structures', 'fire/fire-in-wet-conditions'],
    relatedPrintableSlug: 'fire-starting-checklist',
    relatedGear: [
      { name: "Coghlan's Solid Fuel Tablets", productId: 'coghlans-solid-fuel-tablets' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/0O3Bj8JFcTc',
      title: 'How to Build a Fire - REI',
    },
  },
  {
    slug: 'fire-in-wet-conditions',
    category: 'fire',
    title: 'Fire in Wet Conditions',
    tagline: 'Rain doesn\'t stop a fire - bad preparation does.',
    metaDescription:
      "Rain doesn't stop a fire, bad preparation does. Rig a tarp, split dry wood from standing deadwood, build on a raised platform, and use your best tinder.",
    difficulty: 'Intermediate',
    useCases: [
      'Starting or maintaining a fire after rain',
      'Any trip in the Pacific Northwest, Southeast, or anywhere with afternoon showers',
      'Building the confidence to camp in shoulder season',
    ],
    whenToUse: 'When rain has fallen in the last 24 hours or is falling now.',
    materials: [
      'Dry tinder kept in a sealed bag or inside your jacket',
      'Fatwood or petroleum jelly-treated cotton balls',
      'A knife for shaving dry wood from the interior of logs',
      'A tarp or rain fly over the fire area (set up before you start)',
    ],
    steps: [
      'Set up rain protection first. A tarp 8-10 feet above the fire ring, pitched at a steep angle to shed runoff, keeps your fire zone dry while you build.',
      'Never try to light surface-wet wood. Find a standing dead tree (not a fallen log - those are wet through) and shave dry wood from the interior with your knife.',
      'Build an elevated fire lay: put a dry log flat on the ground as a base platform, then build your tinder and kindling on top. Ground contact wicks moisture up into your tinder.',
      'Use your best tinder. Wet conditions are for petroleum-jelly cotton balls, not dry leaves you found nearby. Don\'t improvise tinder in the rain.',
      'Build a smaller fire structure than usual - a tight teepee or log-cabin rather than a large open structure. Small fires are easier to establish and maintain in wet conditions.',
      'Feed it slowly. Start with the smallest possible kindling and don\'t add large wood until you have a stable flame and a growing coal bed.',
    ],
    proTips: [
      'Birch bark contains natural oils and lights readily even when surface-wet. If you find a fallen birch, peel the outer bark - the oil-rich layer underneath often stays dry.',
      'Carry a fire-starting kit with waterproof matches, a lighter, cotton balls, fatwood, and fire paste in a dry bag. This is not improvised at the campsite.',
    ],
    commonMistakes: [
      'Trying to light wet wood with a single lighter flick and giving up when it doesn\'t catch. Wet conditions require more heat, held longer - a longer flame from a cotton ball, not a quick ignition.',
      'Building the fire on wet ground without a platform. Ground moisture climbs into the fuel and kills the fire from below.',
    ],
    safetyNotes: ['A fire under a tarp requires the tarp to be high enough and angled correctly. Low tarps catch embers and burn.'],
    relatedSkills: ['fire/tinder-and-kindling', 'fire/starting-a-fire', 'fire/fire-structures'],
    relatedPrintableSlug: 'fire-starting-checklist',
    relatedGear: [
      { name: 'UCO Stormproof Match Kit', productId: 'uco-stormproof-matches' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/bOh9u8TdGak',
      title: 'How to build a fire: best fire starter, fire safety, and a one-match campfire in the rain - Outdoor Boys',
    },
  },

  // ── HIKING (new) ──────────────────────────────────────────────────────────
  {
    slug: 'trail-etiquette',
    category: 'hiking',
    title: 'Trail Etiquette',
    tagline: 'Six rules that keep trails pleasant for everyone - including you.',
    metaDescription:
      'Six rules that keep trails pleasant for everyone: who yields to whom, stepping downhill for horses, hiking single-file, and packing out every wrapper.',
    difficulty: 'Beginner',
    useCases: [
      'Any hike with more than one other group on trail',
      'Trails shared with mountain bikers or equestrians',
      'Teaching kids what trail behavior looks like before they encounter it',
    ],
    whenToUse: 'On the trail, every time. These rules become automatic.',
    materials: [],
    steps: [
      'Uphill hikers have right of way over downhill hikers. The uphill hiker has a harder time stopping and restarting momentum; the downhill hiker steps aside.',
      'Horses have right of way over everyone. Step completely off the trail on the downhill side (horses are frightened by objects above them), speak quietly, stand still until they pass.',
      'Mountain bikers yield to hikers on natural-surface trails. In practice, step aside - it\'s quicker and safer than a confrontation.',
      'Groups hike single-file, especially on narrow trails. Hiking side-by-side widens the trail and causes erosion. Step in line when another group approaches.',
      'Leave no trace on the trail: pack out all wrappers, orange peels, and nut shells. "Biodegradable" doesn\'t mean "leave it."',
      'Keep noise to conversation level. Bluetooth speakers on trail affect wildlife and take away the experience for everyone else.',
    ],
    proTips: [
      'A simple "on your left" before overtaking another hiker prevents a startled jump every time.',
      'If you need to stop for a snack or a photo, step fully off the trail - not just to the edge - before stopping.',
    ],
    commonMistakes: [
      'Assuming downhill hiker yields to uphill. It\'s the opposite.',
      'Standing above a horse on a cut bank. Always step to the downhill side so you\'re lower than the horse.',
    ],
    relatedSkills: ['hiking/day-hike-essentials', 'hiking/hiking-with-kids', 'safety/food-storage-and-bear-bags'],
    relatedPrintableSlug: 'leave-no-trace-quick-reference',
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/9rsAKWxs4fM',
      title: 'Leave No Trace 7 Principles Explained - Leave No Trace Center for Outdoor Ethics',
    },
  },
  {
    slug: 'trekking-poles',
    category: 'hiking',
    title: 'Trekking Poles',
    tagline: 'How to size, use, and actually benefit from them - they\'re not just for old knees.',
    metaDescription:
      'How to size and use trekking poles so they actually help, especially on descents. Set length for flat, uphill, and downhill, and use wrist straps right.',
    difficulty: 'Beginner',
    useCases: [
      'Hikes with significant descent - the biggest benefit is on the way down',
      'River crossings or loose terrain where balance matters',
      'Hikers with knee or ankle history, or carrying a heavy pack',
    ],
    whenToUse: 'Always on descents longer than 500 ft. Optional on flat ground; beneficial on any terrain with loose footing.',
    materials: [
      'A pair of adjustable trekking poles (aluminum or carbon)',
      'Wrist straps used correctly (this changes everything)',
    ],
    steps: [
      'Size for flat terrain: hold the grip with the tip touching the ground beside your foot - your elbow should be at a 90-degree angle. Mark that length.',
      'Shorten 5-8 cm for uphill (poles too long cause shoulder strain on ascent). Lengthen 5-8 cm for steep downhill (longer poles reach ahead of you and take the knee load).',
      'Use the wrist straps: slide your hand up through the strap from below, then grip the pole. The strap takes the weight through the heel of your palm - you don\'t need to grip the pole tightly. Most hikers skip this and lose 80% of the benefit.',
      'Uphill technique: plant both poles slightly forward, push down and back as you step through. Like a four-legged gait.',
      'Downhill technique: plant poles ahead and slightly outward. As your foot strikes, the poles absorb a percentage of the impact - studies show up to 25% load reduction per step on descent.',
      'On flat terrain: opposite arm-pole, same-side leg. Left pole forward with right foot. The rhythm becomes automatic.',
    ],
    proTips: [
      'Lock the length before relying on them on a descent. A collapsing pole at full weight is a face-plant.',
      'Remove wrist straps before a river crossing. If you fall in, you want to release the poles immediately.',
    ],
    commonMistakes: [
      'Gripping through the strap from above (thumbs-down). Strap should support the heel of your palm - thread your hand up through from below.',
      'Using the same length uphill and down. The adjustment is 5 minutes; the knee savings are substantial.',
    ],
    relatedGear: [
      { name: 'Cascade Mountain Tech Cork Grip Trekking Poles', productId: 'cascade-mountain-tech-trekking-poles' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/dwYBhYLLytI',
      title: 'How to Use Trekking Poles Like a Pro',
    },
    relatedSkills: ['hiking/day-hike-essentials', 'hiking/blister-prevention', 'hiking/hiking-with-kids'],
  },
  {
    slug: 'hiking-with-kids',
    category: 'hiking',
    title: 'Hiking with Kids',
    tagline: 'The right pace, the right bribe, and knowing when to turn around.',
    metaDescription:
      'The right pace, the right bribe, and knowing when to turn around. Let the youngest set the pace, snack every 30-45 minutes, and give each kid a trail job.',
    difficulty: 'Beginner',
    useCases: [
      'First hike with kids under 8',
      'A longer hike with kids who have hiked before but never this far',
      'Any hike where the goal is a good experience, not the summit',
    ],
    whenToUse: 'Any time a child is in the group - the same techniques that work for toddlers scale up to teenagers.',
    materials: [
      'Snacks (more than you think - a lot more)',
      'Water (one full bottle per hour for kids)',
      'A lightweight pack the child can carry (even just their own water and snacks)',
      'Entertainment: a magnifying glass, a field guide, a nature bingo card',
    ],
    steps: [
      'Set pace by the youngest hiker, not the fastest adult. A 4-year-old covers about 1 mile per hour with breaks; an 8-year-old can do 2-3. Plan the distance around them.',
      'Snack every 30-45 minutes regardless of hunger reports. Kids lose steam before they feel hungry. Keep snacks in an accessible pocket, not the bottom of the pack.',
      'Give kids a job: "you\'re the bridge-spotter" or "you count every stream crossing." Engagement prevents the "how much farther" loop.',
      'Set a turn-around time, not a destination. Tell kids "we\'re turning around at 2 PM no matter where we are." This removes the negotiation and the summit-or-bust dynamic.',
      'Let them set the pace on the return. A child who walked slowly going out often runs back - no cajoling needed.',
      'Celebrate small things: the first crossing of a log bridge, a cool rock, a bird ID. The hike is their experience, not an adult accomplishment.',
    ],
    proTips: [
      'A $3 bag of gummy bears distributed one at a time has bought more trail miles than any pep talk in history.',
      'The worst moment on any hike with kids is 30 minutes before lunch. Preempt it with a snack at 20 minutes.',
    ],
    commonMistakes: [
      'Planning the hike distance by what adults can do, then wondering why kids are done at mile 1.',
      'Saving snacks for "when they actually need them." They need them constantly.',
    ],
    relatedSkills: ['hiking/trail-etiquette', 'hiking/blister-prevention', 'hiking/day-hike-essentials'],
    relatedPrintableSlug: 'kids-camping-packing-list',
    relatedGear: [
      { name: 'KidCo GoPod Portable Travel Booster Seat', productId: 'kidco-gopod' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/HZwEEPN0WSQ',
      title: 'Basics of Hiking with Kids - Kids in Parks',
    },
  },

  // ── SHELTER (new) ─────────────────────────────────────────────────────────
  {
    slug: 'tarp-rigging',
    category: 'shelter',
    title: 'Tarp Rigging',
    tagline: 'Three configurations that cover any weather situation using paracord and two trees.',
    metaDescription:
      "Three tarp setups for any weather with paracord and two trees: A-frame, lean-to and plow-point. Tension the ridgeline with a trucker's hitch.",
    difficulty: 'Intermediate',
    useCases: [
      'Emergency or budget shelter when a tent isn\'t available',
      'A kitchen shelter over the picnic table during rain',
      'Supplemental coverage over a hammock',
    ],
    whenToUse: 'Before rain arrives - a tarp rigged after the storm starts is rigged in the rain.',
    timeRequired: '10-20 minutes per setup',
    materials: [
      'A silnylon or polyethylene tarp (8×10 or 10×12 ft)',
      '50 ft of 550 paracord',
      'Six to eight tent stakes or rocks for edge tie-outs',
      'A trucker\'s hitch or bowline for the ridgeline',
    ],
    steps: [
      'A-Frame (best all-around): string a ridgeline between two trees at head height. Drape the tarp over it centered, pull all four corners outward and stake down. The peak sheds rain; the sides give side-wind protection.',
      'Lean-to (maximum ventilation, one-sided protection): tie one long edge high between two trees, stake the opposite long edge to the ground angled away from the wind. Best for keeping rain off a fire.',
      'Plow-point (best for driving rain): anchor one corner to a tree near the ground, tie the opposite corner high. The steep angle sheds rain fast and the low front blocks wind.',
      'For any setup: use the trucker\'s hitch on the ridgeline to get it truly taut. A sagging ridgeline pools water in the center and collapses in moderate rain.',
      'Stake out every corner and edge point. Unsecured edges flap, admit rain, and can blow the tarp off in wind.',
      'Pitch the tarp angled so rainwater flows off a corner or edge - not toward your sleeping area or fire.',
    ],
    proTips: [
      'A ridgeline 1 inch below true horizontal allows water to run to one end - preventing a sag pool in the center.',
      'Guylines at 45° from the tarp corners add storm resistance. Two extra lines can hold a tarp in a downpour that would collapse an A-frame without them.',
    ],
    commonMistakes: [
      'Setting the ridgeline too low - people hit their heads, side rain gets in. Aim for 6.5-7 ft for adults.',
      'Skipping the stake-outs. One unsecured corner flapping in wind turns a rainy night into a wet one.',
    ],
    relatedGear: [
      { name: 'Paracord (50 ft, orange for visibility)', productId: 'paracord-550-50ft' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/4W76LyJdNYU',
      title: '5 Tarp Shelter Setups for Bushcraft and Camping',
    },
    relatedSkills: ['shelter/hammock-setup', 'knots/truckers-hitch', 'knots/bowline'],
  },
  {
    slug: 'rainfly-and-guylines',
    category: 'shelter',
    title: 'Rainfly and Guylines',
    tagline: 'A tent without guylines is a tent waiting to get wet.',
    metaDescription:
      'A tent without guylines is a tent waiting to get wet. Stake the fly off the inner tent, guy out at 45 degrees with taut-line hitches, and do it nightly.',
    difficulty: 'Beginner',
    useCases: [
      'Any trip where rain or wind is a possibility (read: most trips)',
      'First-time tent owners who never attached the guylines',
      'Setting up in exposed or high-wind sites',
    ],
    whenToUse: 'Before you go to sleep, every night. Not just when rain is forecast.',
    materials: [
      'Your tent\'s rainfly',
      'Guyline cord (usually included with the tent - 4-6 ft lengths)',
      'Extra tent stakes (bring 4 more than the tent came with)',
    ],
    steps: [
      'Attach the rainfly before dark and while the weather is calm. All attachment points should be clipped or velcroed snugly.',
      'Stake the rainfly out away from the tent body at all four corners. The fly should not be touching the inner tent - contact between fly and inner body wicks condensation through.',
      'Locate the guyline attachment points on the fly (usually at the corners and the ridge). Clip or tie the guylines if they\'re not pre-attached.',
      'Stake each guyline at a 45° angle away from the tent, pulled taut. Use a taut-line hitch on each line so you can adjust tension without re-staking.',
      'Check that rain can drain off the fly without pooling anywhere. A low point or flat section will collect water and, in heavy rain, pull the fly inward.',
      'In windy conditions: stake down every guyline point, not just the main corners. A partially guyed tent in 30 mph wind is not a stable tent.',
    ],
    proTips: [
      'Pre-tie all guylines at home. In the rain at dusk is not the time to figure out which attachment point goes where.',
      'A dab of reflective cord on each guyline prevents the classic "tripped on the tent line in the dark" camp injury.',
    ],
    commonMistakes: [
      'Letting the fly sag against the inner tent. Any contact becomes a drip point.',
      'Only staking the four main corners and leaving the door and vestibule guylines unpulled. Wind enters the vestibule and lifts the fly.',
    ],
    relatedSkills: ['shelter/pitching-a-tent', 'shelter/site-selection', 'knots/taut-line-hitch'],
    relatedGear: [
      { name: 'Reflective Guy Line, 50 ft', productId: 'reflective-guyline-50ft' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/bhaalWtIQHU',
      title: 'How to Guy Out a Tent - REI',
    },
  },
  {
    slug: 'tent-care-and-storage',
    category: 'shelter',
    title: 'Tent Care and Storage',
    tagline: 'A well-stored tent lasts 15 years. A wet stored tent lasts two.',
    metaDescription:
      'A well-stored tent lasts 15 years; a wet stored tent lasts two. Dry it, rinse the fly without soap, seal the seams, and store it loose in a mesh bag.',
    difficulty: 'Beginner',
    useCases: [
      'End of every trip',
      'Inspecting a tent you haven\'t used in a season',
      'After a very wet trip',
    ],
    whenToUse: 'At home, the day after a trip - not in the field.',
    materials: [
      'A garden hose or bathtub for rinsing',
      'Seam sealer (McNett Seam Grip or similar)',
      'A UV-resistant tent treatment spray (Nikwax Tent & Gear SolarProof)',
      'A mesh bag or loose sack for storage',
    ],
    steps: [
      'Before leaving camp: stake the tent out in the sun for 20-30 minutes to dry. Pack it slightly damp if needed, but air it out at home the same day.',
      'At home: pitch the tent on the lawn or in the garage. Wipe down the inside with a damp cloth for any mud or food residue.',
      'Rinse the rainfly with clean water - no soap, which removes the DWR (durable water repellency) coating.',
      'Check the seams. Seam sealer is a clear liquid you paint along every seam inside the tent. Factory seam tape fails after 50-100 nights; re-seal any section that looks crusty or lifting.',
      'Once fully dry (wait 24 hours), store loosely in a mesh bag - not compressed in the stuff sack. Compression kills the waterproof coating over time.',
      'Store in a cool, dry place away from direct light. UV and humidity are the two things that shorten tent life.',
    ],
    proTips: [
      'Never machine wash a tent. The agitation and hot water destroy the coatings. Hand rinse only.',
      'A Nikwax spray-on DWR treatment, applied after rinsing, restores the "bead and roll" water repellency that wears off after 30-40 nights.',
    ],
    commonMistakes: [
      'Storing a damp tent. Mold grows fast in compressed, damp nylon - even for 2-3 days in a hot car.',
      'Using dish soap to clean the fly. It strips the DWR coating and the tent becomes a sponge in rain.',
    ],
    relatedSkills: ['shelter/pitching-a-tent', 'shelter/rainfly-and-guylines'],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/NzDQecIg84Q',
      title: 'How to Clean a Tent - REI',
    },
  },

  // ── CAMP-SETUP (new) ──────────────────────────────────────────────────────
  {
    slug: 'camp-hygiene',
    category: 'camp-setup',
    title: 'Camp Hygiene',
    tagline: 'The dishwashing, hand-washing, and personal hygiene habits that keep everyone healthy.',
    metaDescription:
      'The dishwashing, handwashing, and hygiene habits that keep everyone healthy at camp: a three-basin dish setup, camp soap, and cat holes far from water.',
    difficulty: 'Beginner',
    useCases: [
      'Any trip longer than one night',
      'Trips with kids who touch everything then eat with their hands',
      'Car camping where you have space for a real wash setup',
    ],
    whenToUse: 'Every meal. Hygiene at camp is the biggest predictor of whether someone gets sick.',
    materials: [
      'Two collapsible wash basins (wash and rinse)',
      'Biodegradable camp soap (Dr. Bronner\'s or Campsuds)',
      'A pot for heating dishwater on the stove',
      'A small mesh stuff sack for a scrubber and sponge',
      'Hand sanitizer for between meals',
    ],
    steps: [
      'Handwashing: before every meal, after handling raw meat, after the bathroom. Camp soap and water, 20 seconds - not a quick rinse.',
      'Dishwashing three-basin method: a basin of hot soapy water for washing, a basin of clean water for rinsing, scatter gray water 200 feet from any water source.',
      'Strain food particles from dishwater with a mesh strainer before scattering. The strainer catches everything visible; pack the captured bits out.',
      'Personal hygiene: a small hand towel and baby wipes handle most needs. For bathing near a lake or stream, use biodegradable soap only, and apply it on shore - never in the water.',
      'Human waste: if there\'s no toilet, dig a cat hole 6-8 inches deep, 200 feet from water, trail, and camp. Pack out toilet paper in a zip-lock bag - it does not biodegrade as quickly as people assume.',
      'Keep the kitchen area and the bathroom area on opposite ends of camp.',
    ],
    proTips: [
      'A collapsible silicone basin fits in a plate-sized space and eliminates the improvised-pot-for-washing-dishes approach.',
      'Heat dishwater on the stove while eating - by the time dinner is done, the water is ready.',
    ],
    commonMistakes: [
      'Dumping gray water in one spot near camp. Gray water attracts animals and creates a smell over multiple nights. Scatter it widely.',
      'Washing dishes in a stream or lake. Even biodegradable soap harms aquatic ecosystems. Always wash on land.',
    ],
    relatedSkills: ['camp-setup/campsite-layout', 'camp-setup/breaking-camp', 'safety/food-storage-and-bear-bags'],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/hODEilheaPc',
      title: 'Dishwashing for Frontcountry - Leave No Trace',
    },
    relatedPrintableSlug: 'leave-no-trace-quick-reference',
  },
  {
    slug: 'breaking-camp',
    category: 'camp-setup',
    title: 'Breaking Camp',
    tagline: 'The order and checklist that leaves the site better than you found it.',
    metaDescription:
      'The order and checklist for breaking camp that leaves the site better than you found it. Start the night before, cold fire first, then count every stake.',
    difficulty: 'Beginner',
    useCases: [
      'Last morning of every trip',
      'Moving to a new site mid-trip',
      'Teaching the whole family what pack-out means in practice',
    ],
    whenToUse: 'Start the breakdown the evening before departure - don\'t leave it all for the morning.',
    timeRequired: '45-90 minutes depending on setup complexity',
    materials: ['Whatever you brought in'],
    steps: [
      'The night before: clean the kitchen area, dispose of gray water, and consolidate all small items into bags. A packed kitchen takes 20 minutes in the morning; an unpacked one takes an hour.',
      'Cold fire first. The fire ring should have been drowned, stirred, and drowned again the night before. In the morning, check it - cold to the touch means cold. If there\'s any warmth, add water and stir again.',
      'Take down the rain fly and tent in reverse assembly order. Stuff the fly in the stuff sack before the tent body - it goes in the car last (first in = last out).',
      'Police the entire campsite at ground level. One person walks the perimeter; a second walks through the center. Pick up everything not nature - tent stakes, wrappers, zip-locks, twist ties.',
      'Dismantle any guylines, clothes lines, or extra stakes. Count stakes - it\'s easy to leave one in the ground.',
      'Restore the site: scatter any woodchip piles, fill any holes, replace stones you moved. The standard is: the next camper can\'t tell you were there.',
    ],
    proTips: [
      '"Leave it better than you found it" is not a slogan - spend 5 extra minutes picking up trash left by previous campers. It\'s the difference between a campsite and a degraded one.',
      'Assign breaking camp tasks the night before so no one wakes up to a disorganized scramble.',
    ],
    commonMistakes: [
      'Assuming the fire is cold because it\'s been overnight. A buried coal can stay warm 12+ hours. Drown it, stir it, drown it again, then feel with your hand.',
      'Waiting until morning to start packing. The kitchen and gear prep happens the night before.',
    ],
    relatedSkills: ['camp-setup/campsite-layout', 'camp-setup/camp-hygiene', 'fire/extinguishing-a-fire'],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/J2Sns-F-cLw',
      title: 'How Long Does Trash Last - Leave No Trace',
    },
    relatedPrintableSlug: 'leave-no-trace-quick-reference',
  },

  // ── SAFETY (new) ──────────────────────────────────────────────────────────
  {
    slug: 'lightning-safety',
    category: 'safety',
    title: 'Lightning Safety',
    tagline: 'The 30/30 rule, the lightning crouch, and what to do when you can\'t get off the mountain.',
    metaDescription:
      "The 30/30 rule, the lightning crouch, and what to do when you can't get off the mountain. Seek a building or hard-topped car; keep groups 100 feet apart.",
    difficulty: 'Beginner',
    useCases: [
      'Any camp or hike where afternoon thunderstorms are possible (most of them)',
      'High-elevation hikes above treeline',
      'Open-field campsites with no tree cover',
    ],
    whenToUse: 'When you hear thunder - not when you see lightning. Thunder means you\'re already in range.',
    materials: [],
    steps: [
      '30/30 Rule: if the time between a lightning flash and the thunder is 30 seconds or less (6 miles or closer), get to shelter immediately. Stay inside for 30 minutes after the last thunder.',
      'Best shelter: a solid building or a hard-topped vehicle. Not a picnic shelter, not a tent, not under a tree.',
      'If caught in the open: get off ridges, summits, and open fields. Move to lower ground - not a valley bottom (flash flood risk) but a hillside.',
      'Stay away from tall isolated trees, metal objects, water, and wet ropes.',
      'Lightning position (only if shelter is impossible): crouch on the balls of your feet, feet together, hands over ears, head down. Minimize your footprint; don\'t lie flat (ground current). Do not hold metal trekking poles.',
      'Spread out a group: keep everyone at least 100 feet apart so a single strike doesn\'t hit multiple people. Designate a meeting point for afterward.',
      'In a tent: lie flat on your sleeping pad (insulation) away from the tent poles. Don\'t touch metal tent parts.',
    ],
    proTips: [
      'Build mountain hike plans around 1 PM turnarounds. Afternoon convective storms peak between 2-4 PM on most mountain ranges. Don\'t summit after noon on storm-risk days.',
      'Count seconds between flash and thunder: 5 seconds = 1 mile. 10 seconds = 2 miles. Update your count every minute - the storm\'s direction tells you everything.',
    ],
    commonMistakes: [
      'Waiting to see lightning before acting. By the time you see it, you\'re already close enough to be at risk.',
      'Sheltering under an isolated tall tree. Trees are lightning rods; the ground current from a tree strike can travel outward 30+ feet.',
    ],
    safetyNotes: [
      'Lightning strike victims do not carry a charge - it is safe to touch them. Begin CPR if they are unresponsive and not breathing. Call 911 immediately.',
      'Side flash and ground current kill more people than direct strikes. Distance from tall objects and stepping away from any struck object are critical.',
    ],
    safetyTone: 'critical',
    relatedSkills: ['safety/weather-reading', 'safety/building-a-camp-first-aid-kit'],
    relatedPrintableSlug: 'weather-signs-field-card',
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/p4V1eFa1vxw',
      title: 'Outdoor Lightning Safety - NOAA National Weather Service',
    },
  },
  {
    slug: 'wildlife-encounters',
    category: 'safety',
    title: 'Wildlife Encounters',
    tagline: 'Bears, mountain lions, coyotes, and snakes - what to actually do.',
    metaDescription:
      'Bears, mountain lions, coyotes, and snakes: what to actually do in an encounter. Brief your group before the trip, carry bear spray, and store food right.',
    difficulty: 'Beginner',
    useCases: [
      'Any trip in bear country (most of the US West and much of the South)',
      'Trips with kids who need a pre-trip briefing',
      'Hikers moving into less-traveled wilderness',
    ],
    whenToUse: 'Brief every member of your group before the trip - not during the encounter.',
    materials: [
      'Bear spray (in bear country - worn on your hip, not buried in your pack)',
      'Awareness of the wildlife in your specific area',
    ],
    steps: [
      'Black bear - surprise encounter: make yourself large, speak in a firm, calm voice, back away slowly. Never run. If it bluffs charges, hold your ground. If it makes contact, fight back - hit the nose and eyes.',
      'Grizzly bear - surprise encounter: do not run. If attacked, play dead: face down, hands laced over the back of your neck, legs spread to make it hard to flip you. Stay still even if it leaves - grizzlies return to check.',
      'Mountain lion: maintain eye contact, make yourself look large (raise your arms, open your jacket). Back away slowly. If it attacks, fight back aggressively - protect your neck.',
      'Coyote: make noise, throw rocks or sticks in its direction (not at it). A coyote at camp is likely food-conditioned. Secure food, do not feed, report to rangers.',
      'Snake: give it 6 feet of space and go around it. Bites happen from stepping on, picking up, or surprising a snake. If bitten: keep the bite area below heart level, do not cut or suck the wound, get to a hospital. Note the snake\'s appearance for the doctor.',
      'Universal: food storage prevents most encounters. Animals at camp are food-seeking, not predatory. Remove the food access and most encounters don\'t happen.',
    ],
    proTips: [
      'Bear spray is more effective than a firearm for defensive use against bears - it has a 30-foot cloud, while a firearm requires perfect aim under extreme stress.',
      'Make noise on the trail in thick brush: clap, talk loudly, or use a bear bell. Surprise encounters are the most dangerous kind.',
    ],
    commonMistakes: [
      'Running from a black bear. Running triggers pursuit instinct. Stand your ground and be loud.',
      'Playing dead from a black bear attack. Play dead for grizzlies; fight back for black bears. The species distinction matters.',
    ],
    safetyNotes: [
      'Know which species of bear live in your area before the trip - the response is different.',
      'Carry bear spray where it\'s legal and know how to use it before you need it. Practice removing it from the holster.',
    ],
    safetyTone: 'critical',
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/FP0wspzPLgc',
      title: 'Recreating in Bear Country - Idaho Fish and Game',
    },
    relatedSkills: ['safety/food-storage-and-bear-bags', 'safety/common-camp-injuries'],
    relatedPrintableSlug: 'bear-bag-food-storage-card',
  },
  {
    slug: 'heat-exhaustion-and-heatstroke',
    category: 'safety',
    title: 'Heat Exhaustion and Heatstroke',
    tagline: 'The difference between them is the difference between a rough afternoon and an emergency.',
    metaDescription:
      'How to tell heat exhaustion from heatstroke, the signs of each, and first steps. Heatstroke is a 911 emergency. Prevent both with water and electrolytes.',
    difficulty: 'Beginner',
    useCases: [
      'Summer trips with hard physical activity',
      'Desert or low-humidity environments where sweat evaporates invisibly',
      'Trips with young children or older adults, who are more vulnerable',
    ],
    whenToUse: 'Recognize early signs before they progress. Prevention is the skill; treatment is the failure mode.',
    materials: [
      'Water (at least 1 liter per hour of activity in heat)',
      'Electrolyte tablets or a sports drink',
      'Shade and a way to wet the skin (wet cloth, water bottle)',
    ],
    steps: [
      'Heat exhaustion signs: heavy sweating, pale cool skin, headache, dizziness, nausea, fatigue, muscle cramps. The person is still alert and sweating - the cooling system is working but overwhelmed.',
      'Heat exhaustion treatment: stop activity immediately. Move to shade. Lay the person down with legs elevated. Cool with wet cloths on neck, armpits, and groin. Give cool water with electrolytes in small sips. Rest 30-60 minutes minimum before resuming any activity.',
      'Heatstroke signs: hot, red, dry or minimally damp skin, confusion, slurred speech, loss of consciousness, seizures. The cooling system has failed. Core temperature is above 104°F. This is life-threatening.',
      'Heatstroke treatment: call 911 immediately. While waiting: immerse the person in cold water if available - a stream, a cooler of ice water, or continuous application of cold wet cloths to the entire body. Do not give water to an altered or unconscious person.',
      'Prevention: drink before you\'re thirsty. By the time you feel thirst, you\'re already mildly dehydrated. Drink 1 cup (8 oz) every 20 minutes of activity in heat above 80°F.',
      'Electrolytes matter. Drinking water without replacing sodium and potassium dilutes blood sodium and can cause hyponatremia - another serious condition. Use electrolyte tablets on hot, long activity days.',
    ],
    proTips: [
      'Dark urine color is the fastest field test for hydration. Clear to pale yellow = good. Dark yellow = start drinking now. Brown or orange = hydration emergency.',
      'Cotton clothing holds sweat against skin and slows evaporative cooling. Wear moisture-wicking synthetics or merino wool in heat.',
    ],
    commonMistakes: [
      'Dismissing headache and fatigue as "just tiredness." In heat and activity, these are early heat exhaustion signs - act on them.',
      'Waiting for heatstroke to call 911. Heat exhaustion can progress to heatstroke in under an hour with continued activity.',
    ],
    safetyNotes: [
      'Heatstroke is a medical emergency. Field cooling is not a substitute for hospital care - it buys time while you activate emergency services.',
      'Children and the elderly have impaired heat regulation. Monitor them more closely and push fluids proactively.',
    ],
    safetyTone: 'critical',
    relatedSkills: ['safety/common-camp-injuries', 'safety/building-a-camp-first-aid-kit', 'hiking/day-hike-essentials'],
    relatedPrintableSlug: 'camp-first-aid-quick-reference',
    relatedGear: [
      { name: 'DripDrop Hydration Electrolyte Mix', productId: 'dripdrop-hydration' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/u75svo0KdTo',
      title: 'How to Stay Safe in Extreme Heat - American Red Cross',
    },
  },

  // ── FISHING (new) ─────────────────────────────────────────────────────────
  {
    slug: 'reading-water',
    category: 'fishing',
    title: 'Reading Water',
    tagline: 'Fish hold in predictable places - learn to spot them before you cast.',
    metaDescription:
      'Fish hold in predictable places. Learn to spot riffles, pools, eddies, seams, and structure from the bank with polarized sunglasses before you make a cast.',
    difficulty: 'Beginner',
    useCases: [
      'Stream or river fishing where fish position varies with current',
      'Teaching beginners where to cast instead of letting them blanket the water randomly',
      'Improving catch rates without better gear',
    ],
    whenToUse: 'Before you make a single cast - spend 5 minutes reading the water from the bank.',
    materials: [
      'Polarized sunglasses (removes surface glare so you can see structure underwater)',
      'Your existing rod setup',
    ],
    steps: [
      'Understand the rule: fish want food with minimal effort. They position where current brings food to them without requiring them to fight the flow.',
      'Riffles: shallow, fast, broken water over gravel. Fish here to feed aggressively, especially in low-light. Productive for trout with surface presentations.',
      'Pool: deep, slow, calm water below a riffle. Fish rest here to conserve energy. Larger fish hold in pools. Fish the edges and the seam between fast and slow water.',
      'Eddy: a reverse current behind a rock or bend. The circulating water collects food. Drop your bait or lure into the eddy behind any mid-stream rock.',
      'Seam: the boundary between fast water and slow water. Fish position on the slow side facing the fast side - all the food drifts by without the effort of holding in the current.',
      'Structure: anything that interrupts the current - boulders, undercut banks, fallen trees, bridge pilings. Fish use structure for shade, ambush, and current breaks. Cast tight to structure.',
    ],
    proTips: [
      'Polarized glasses are the single most important fishing tool for stream fishing. Without them you\'re fishing blind; with them you can often see the fish before you cast.',
      'Fish the transition zones - riffle-to-pool seams, shade-to-sun lines, and the edge of any weed bed. Fish rarely hold in the middle of the obvious feature.',
    ],
    commonMistakes: [
      'Wading in immediately and casting. You spook fish in the shallows before you get to the productive water.',
      'Casting to the middle of a pool instead of the edges and seams. The middle of a pool is rest territory - fish face into the current at the head of the pool.',
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/KhQeXnGifgQ',
      title: 'How to Fly Fish a Trout Stream - Minnesota Trout Unlimited',
    },
    relatedSkills: ['fishing/rod-setup-and-casting', 'fishing/bait-and-lure-selection', 'fishing/catch-and-release'],
  },
  {
    slug: 'bait-and-lure-selection',
    category: 'fishing',
    title: 'Bait and Lure Selection',
    tagline: 'What to tie on the end of your line for common freshwater species.',
    metaDescription:
      'What to tie on for common freshwater species: worms under a bobber, spinners, soft plastics, and catfish baits, plus how water clarity guides lure color.',
    difficulty: 'Beginner',
    useCases: [
      'First-time anglers who were handed a rod without a plan',
      'Switching techniques when nothing is working',
      'Choosing what to pack before a trip to an unfamiliar lake or river',
    ],
    whenToUse: 'When rigging up - match what you\'re using to the target species and conditions.',
    materials: [
      'For live bait: nightcrawlers, wax worms, PowerBait, minnows (check regulations)',
      'For artificials: a selection of spinners (Mepps, Rooster Tail), soft plastic worms, small spoons',
      'A tackle box with assorted hook sizes (size 6-10 for small to medium fish)',
      'Split shot weights, bobbers, and swivels',
    ],
    steps: [
      'Start with live bait if you\'re new or uncertain. A nightcrawler on a size 8 hook under a bobber catches bass, panfish, catfish, and trout. It\'s the closest thing to a universal first option.',
      'Panfish (bluegill, sunfish, crappie): small hooks (size 8-10), small baits. A piece of worm the size of your thumbnail is all you need. Bobber setup, shallow water, near structure.',
      'Trout in streams: match the hatch - look at what insects are on the water and match size and color. In the absence of a hatch, a small Mepps spinner or a gold Kastmaster spoon is reliable.',
      'Bass: soft plastic worms (4-6 inch, rigged weedless) fished slowly near structure. In spring when water is cold, slow down considerably - bass are lethargic.',
      'Catfish: strong-smelling baits near the bottom. Prepared catfish dough, cut bait, or nightcrawlers. Heavy sinker setup, no bobber, on the bottom.',
      'Water clarity guides color: in clear water, natural colors (brown, green, silver). In murky water, high-contrast colors (chartreuse, orange, black) are more visible.',
    ],
    proTips: [
      'Ask the bait shop near the campground what\'s working. This 30-second conversation is worth more than any guide - they\'ve been watching that specific water all week.',
      'Start simple: one rod, one rig, one bait choice. Master that before changing. Anglers who constantly switch lose time and confidence.',
    ],
    commonMistakes: [
      'Using a hook that\'s too large for small species. Panfish can\'t swallow a bass hook; they hit and miss it every time.',
      'Storing nightcrawlers in the sun. They die in minutes in heat. Keep bait in the shade or a cooler.',
    ],
    relatedSkills: ['fishing/rod-setup-and-casting', 'fishing/reading-water', 'fishing/improved-clinch-knot'],
    relatedGear: [
      { name: 'Beginner Tackle Box Lure Assortment', productId: 'tackle-box-lure-assortment' },
    ],
    videoEmbed: {
      url: 'https://www.youtube-nocookie.com/embed/2Is1nxPRtV0',
      title: 'Fishing 101: Bait and Lures - Texas Parks and Wildlife',
    },
    relatedPrintableSlug: 'fishing-quick-reference-card',
  },
]
