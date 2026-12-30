/**
 * What to suggest right after someone gets a printable: "you got this, these
 * go well with it". Shown in the download dialog, on the printable's landing
 * page, and (printables and guide only) in the email.
 *
 * Every pick needs a reason tied to the card they just got. If you can't write
 * one, it doesn't belong here. Gear ids come from lib/affiliate-products.ts and
 * must be active; keep it to two so it stays a suggestion, not a shop.
 */
export type NextPickEntry = {
  /** Three other printables, most useful first. */
  printables: { slug: string; why: string }[]
  /** Up to two products. */
  gear: { id: string; why: string }[]
  /** One guide to read next. */
  guide: { slug: string; why: string }
}

export const PRINTABLE_NEXT_PICKS: Record<string, NextPickEntry> = {
  'northern-hemisphere-constellation-wheel': {
    printables: [
      { slug: 'night-sky-bingo', why: 'Turns the star chart into a game the kids can win.' },
      { slug: 'weather-signs-field-card', why: 'Read the evening clouds before you plan on a clear sky.' },
      { slug: 'shadow-puppet-hand-guide', why: 'Something to do while you wait for full dark.' },
    ],
    gear: [
      { id: 'planisphere', why: 'Dial in the date and hour to see what is overhead right now.' },
      { id: 'celestron-outland-binoculars', why: 'The easy step up from naked-eye stargazing.' },
    ],
    guide: { slug: 'stargazing-camping-with-kids', why: 'How to plan a night around the stars.' },
  },
  'camp-cooking-conversion-card': {
    printables: [
      { slug: '3-day-camp-meal-planner', why: 'Plan the meals first, then use the card to cook them.' },
      { slug: 'fire-starting-checklist', why: 'The coal times on your card start with a good fire.' },
      { slug: 'bear-bag-food-storage-card', why: 'Where the food goes once dinner is done.' },
    ],
    gear: [
      { id: 'lodge-cast-iron-skillet', why: 'Works on the stove, the grate or the coals.' },
      { id: 'temppro-instant-read-thermometer', why: 'Coals run uneven, so check the meat and not the clock.' },
    ],
    guide: { slug: 'easy-family-camping-meals', why: 'Meals to try the ratios on.' },
  },
  'backyard-test-checklist': {
    printables: [
      { slug: 'kids-camping-packing-list', why: 'Pack from it for the test night and see what is missing.' },
      { slug: 'campsite-setup-diagram', why: 'Where everything goes when you do this at a real site.' },
      { slug: 'camp-first-aid-quick-reference', why: 'Read it at home, before you need it at camp.' },
    ],
    gear: [
      { id: 'eurmax-galvanized-tent-stakes', why: 'If the stock stakes bend in your yard, they will bend at camp.' },
      { id: 'everbrite-headlamp-5-pack', why: 'A light on every head for the after-dark part of the test.' },
    ],
    guide: { slug: 'first-camping-trip-checklist', why: 'The next step once the backyard night goes well.' },
  },
  'knot-reference-card': {
    printables: [
      { slug: 'bear-bag-food-storage-card', why: 'Puts your bowline to work hanging the food bag.' },
      { slug: 'weather-signs-field-card', why: 'Know when it is time to rig the tarp.' },
      { slug: 'campsite-setup-diagram', why: 'Work out where the tent and its guylines go.' },
    ],
    gear: [
      { id: 'paracord-550-50ft', why: 'Good practice rope at home and a tie-down at camp.' },
      { id: 'reflective-guyline-50ft', why: 'For the taut-line hitch, so nobody trips on it at night.' },
    ],
    guide: { slug: 'how-to-set-up-a-camping-tarp', why: 'The best place to use these knots for real.' },
  },
  'fire-starting-checklist': {
    printables: [
      { slug: 'camp-cooking-conversion-card', why: 'Foil-pack times for the coals you just made.' },
      { slug: 'camp-first-aid-quick-reference', why: 'Covers minor burns, and when a burn needs a doctor.' },
      { slug: 'leave-no-trace-quick-reference', why: 'The rest of the rules for leaving a site clean.' },
    ],
    gear: [
      { id: 'coghlans-solid-fuel-tablets', why: 'A backup for the day the wood is damp.' },
      { id: 'eurow-collapsible-bucket-10l', why: 'Water within reach for drown, stir, drown.' },
    ],
    guide: { slug: 'how-to-start-a-campfire', why: 'The longer version, with what to do when it will not catch.' },
  },
  'animal-track-id-card': {
    printables: [
      { slug: 'nature-scavenger-hunt-card', why: 'More to look for on the same walk.' },
      { slug: 'junior-ranger-activity-sheet', why: 'A place to write down and sketch the tracks you find.' },
      { slug: 'bear-bag-food-storage-card', why: 'Keeps the animals behind those tracks out of your food.' },
    ],
    gear: [
      { id: 'field-guide-animal-tracks', why: 'For the prints that are not on the card.' },
      { id: 'nature-journal-art-kit', why: 'Sketch a track now and look it up later.' },
    ],
    guide: { slug: 'hiking-with-kids-from-camp', why: 'How to pick a walk short enough to stop and look.' },
  },
  'nature-scavenger-hunt-card': {
    printables: [
      { slug: 'animal-track-id-card', why: 'Names the prints they find along the way.' },
      { slug: 'junior-ranger-activity-sheet', why: 'The quiet-time follow-up back at the picnic table.' },
      { slug: 'night-sky-bingo', why: 'The same kind of hunt, after dark.' },
    ],
    gear: [
      { id: 'magnifying-glass-kids', why: 'Makes every find worth a second look.' },
      { id: 'nature-journal-art-kit', why: 'For drawing the things that should stay where they are.' },
    ],
    guide: { slug: 'hiking-with-kids-from-camp', why: 'Good walks to bring the hunt on.' },
  },
  'night-sky-bingo': {
    printables: [
      { slug: 'northern-hemisphere-constellation-wheel', why: 'Shows where to find the constellations on the bingo card.' },
      { slug: 'shadow-puppet-hand-guide', why: 'For the wait until it is dark enough to play.' },
      { slug: 'nature-scavenger-hunt-card', why: 'The daytime version, for the next morning.' },
    ],
    gear: [
      { id: 'planisphere', why: 'Dial in the date and hour to see which squares are up.' },
      { id: 'celestron-outland-binoculars', why: 'Helps with the harder squares.' },
    ],
    guide: { slug: 'stargazing-camping-with-kids', why: 'How to plan a night around the stars.' },
  },
  'shadow-puppet-hand-guide': {
    printables: [
      { slug: 'night-sky-bingo', why: 'When the show is over, go outside and look up.' },
      { slug: 'nature-scavenger-hunt-card', why: 'The next morning, sorted.' },
      { slug: 'fire-starting-checklist', why: 'Get the campfire going before the show.' },
    ],
    gear: [{ id: 'luminaid-packlite-max', why: 'A solar lantern to throw the shadows.' }],
    guide: { slug: 'camping-after-dark-with-kids', why: 'More to do between dinner and bed.' },
  },
  'kids-camping-packing-list': {
    printables: [
      { slug: '3-day-camp-meal-planner', why: 'The bags are sorted. This does the same for the food.' },
      { slug: 'camp-first-aid-quick-reference', why: 'Pack it with the first aid kit on your list.' },
      { slug: 'nature-scavenger-hunt-card', why: 'Weighs nothing and fills a slow afternoon.' },
    ],
    gear: [
      { id: 'everbrite-headlamp-5-pack', why: 'One headlamp per kid ends the arguing.' },
      { id: 'teton-junior-20', why: 'A bag cut to kid size, so less cold space to heat.' },
    ],
    guide: { slug: 'camping-with-kids-first-time', why: 'What the first trip with kids is really like.' },
  },
  'weather-signs-field-card': {
    printables: [
      { slug: 'knot-reference-card', why: 'The hitches you need when it is time to rig a tarp.' },
      { slug: 'campsite-setup-diagram', why: 'Set up so wind and runoff are not a problem.' },
      { slug: 'camp-first-aid-quick-reference', why: 'Covers the early signs of hypothermia.' },
    ],
    gear: [
      { id: 'geertop-17x10-tarp', why: 'A dry place to sit when the card says rain.' },
      { id: 'reflective-guyline-50ft', why: 'Extra line for when the wind picks up.' },
    ],
    guide: { slug: 'camping-when-the-weather-turns', why: 'When to wait it out and when to head home.' },
  },
  'bear-bag-food-storage-card': {
    printables: [
      { slug: 'knot-reference-card', why: 'Has the bowline you need to tie on the bag.' },
      { slug: 'campsite-setup-diagram', why: 'Where the food goes when you have a car or a bear box.' },
      { slug: 'animal-track-id-card', why: 'Find out who came by in the night.' },
    ],
    gear: [
      { id: 'paracord-550-50ft', why: 'Enough line for the hang on your card.' },
      { id: 'bearvault-food-canister', why: 'For places that require a canister or have no good tree.' },
    ],
    guide: { slug: 'camping-in-bear-country-with-kids', why: 'The rest of what to know before you go.' },
  },
  'camp-first-aid-quick-reference': {
    printables: [
      { slug: 'weather-signs-field-card', why: 'Seeing weather early heads off a cold, wet night.' },
      { slug: 'fire-starting-checklist', why: 'Safe fire habits prevent the burns on your card.' },
      { slug: 'kids-camping-packing-list', why: 'So the sunscreen and warm layers make it into the car.' },
    ],
    gear: [
      { id: 'thriad-first-aid-430', why: 'If you do not have a kit to keep the card in.' },
      { id: 'tickcheck-tick-remover-kit', why: 'The one tool most ready-made kits leave out.' },
    ],
    guide: { slug: 'camping-first-aid-kit-for-families', why: 'What to add to a store-bought kit.' },
  },
  'leave-no-trace-quick-reference': {
    printables: [
      { slug: 'campsite-setup-diagram', why: 'Set up in the right spots and there is less to undo.' },
      { slug: 'fire-starting-checklist', why: 'Has the full steps for putting a fire out cold.' },
      { slug: 'bear-bag-food-storage-card', why: 'Respecting wildlife starts with your food.' },
    ],
    gear: [
      { id: 'fwc-trash-can-wakeman', why: 'Makes pack it out easy for a whole family.' },
      { id: 'campsuds-biodegradable-soap', why: 'For dishes, always well away from the water.' },
    ],
    guide: { slug: 'how-to-break-camp', why: 'Leave No Trace, on the last morning.' },
  },
  '3-day-camp-meal-planner': {
    printables: [
      { slug: 'camp-cooking-conversion-card', why: 'Ratios and cook times for the meals you just planned.' },
      { slug: 'bear-bag-food-storage-card', why: 'Three days of food needs a safe place at night.' },
      { slug: 'fire-starting-checklist', why: 'For any meal you marked as campfire.' },
    ],
    gear: [
      { id: 'cooler-shock-ice-packs', why: 'Keeps day three food as cold as day one.' },
      { id: 'lodge-cast-iron-skillet', why: 'One pan that covers most of the plan.' },
    ],
    guide: { slug: 'how-to-pack-a-cooler', why: 'Load it in the order you will eat it.' },
  },
  'campsite-setup-diagram': {
    printables: [
      { slug: 'fire-starting-checklist', why: 'What to do once you know where the fire goes.' },
      { slug: 'weather-signs-field-card', why: 'Check the sky before you commit to a layout.' },
      { slug: 'leave-no-trace-quick-reference', why: 'How to leave the site the way you found it.' },
    ],
    gear: [
      { id: 'crown-shades-10x10-canopy', why: 'Shade and rain cover for the kitchen zone.' },
      { id: 'eurmax-galvanized-tent-stakes', why: 'Holds the tent where the diagram puts it.' },
    ],
    guide: { slug: 'how-to-choose-a-family-campsite', why: 'Start with a site that is easy to lay out.' },
  },
  'junior-ranger-activity-sheet': {
    printables: [
      { slug: 'nature-scavenger-hunt-card', why: '24 more things for a ranger to find.' },
      { slug: 'animal-track-id-card', why: 'Helps with the animals and tracks prompts.' },
      { slug: 'night-sky-bingo', why: 'Goes with the after-dark sky check.' },
    ],
    gear: [
      { id: 'magnifying-glass-kids', why: 'Every ranger needs a closer look.' },
      { id: 'nature-journal-art-kit', why: 'For when the sketch box is not big enough.' },
    ],
    guide: { slug: 'best-state-parks-for-families', why: 'Good places to use it.' },
  },
  'fishing-quick-reference-card': {
    printables: [
      { slug: 'camp-first-aid-quick-reference', why: 'Hooks and wet rocks: keep it in the tackle box.' },
      { slug: 'camp-cooking-conversion-card', why: 'Foil-pack times, if the fish is a keeper.' },
      { slug: 'leave-no-trace-quick-reference', why: 'How to look after the water you fish.' },
    ],
    gear: [
      { id: 'zebco-33-spincast-combo', why: 'A forgiving first rod that will not tangle on the cast.' },
      { id: 'fishing-forceps-hemostat', why: 'Backs the hook out gently, as the card describes.' },
    ],
    guide: { slug: 'fishing-with-kids-at-camp', why: 'How to keep a first outing short and fun.' },
  },
  'camping-with-dogs-field-card': {
    printables: [
      { slug: 'camp-first-aid-quick-reference', why: 'The card for the people on the trip.' },
      { slug: 'campsite-setup-diagram', why: 'Find a spot for the tie-out away from the fire.' },
      { slug: 'bear-bag-food-storage-card', why: 'Dog food and treats go in the bag too.' },
    ],
    gear: [
      { id: 'katolk-tie-out', why: 'Room to roam at camp. Check the leash rule first.' },
      { id: 'mushers-secret-paw-wax', why: 'Helps protect pads on rough ground and ice.' },
    ],
    guide: { slug: 'camping-with-dogs-first-time', why: 'The whole trip, start to finish.' },
  },
}
