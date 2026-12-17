import Link from 'next/link'
import { GuidePage } from '@/components/guide/GuidePage'
import { QuickAnswer } from '@/components/guide/QuickAnswer'
import GuideArticleCTA from '@/components/guide/GuideArticleCTA'
import RelatedGuides from '@/components/guide/RelatedGuides'
import GuideGearShelf from '@/components/guide/GuideGearShelf'
import JsonLd from '@/components/seo/JsonLd'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { pageMetadata, articleGraph, faqPageGraph, SITE_URL } from '@/lib/seo'
import AmazonLink from '@/components/affiliate/AmazonLink'

const SLUG = '/guides/how-to-stay-warm-in-a-tent-at-night'
const TITLE = 'How to Stay Warm in a Tent at Night'
// SEO-optimized <title>; H1/headline keep TITLE.
const META_TITLE = 'How to Stay Warm in a Tent at Night'
const DESCRIPTION =
  'How to stay warm in a tent at night: the pad-first sleeping system, a hot bottle, dry layers, the bedtime routine, and the mistakes that cause cold nights.'
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1537565266759-34bbc16be345?w=1400&auto=format&fit=crop&q=80'

export const metadata = pageMetadata({
  title: META_TITLE,
  description: DESCRIPTION,
  path: SLUG,
  type: 'article',
  image: HERO_IMAGE,
})

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleGraph({
          slug: SLUG,
          title: TITLE,
          description: DESCRIPTION,
          image: HERO_IMAGE,
          breadcrumbs: [
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Guides', url: `${SITE_URL}/guides` },
            { name: TITLE, url: `${SITE_URL}${SLUG}` },
          ],
        })}
      />
      <JsonLd
        data={faqPageGraph([
          {
            q: 'Why am I cold in my sleeping bag in a tent?',
            a: 'Most often the cold is coming from underneath you. Your body weight crushes the insulation in a sleeping bag flat against the ground, so the pad does the real work below you. A pad with too little insulation, damp clothes, a bag that is too large, or going to bed hungry or chilled are the other common causes. Fix the pad first, then add a liner or dry layers.',
          },
          {
            q: 'Should I wear a lot of clothes in a sleeping bag?',
            a: 'Wear a dry base layer, dry socks, and a hat, but avoid cramming on bulky layers. Tight clothing can squeeze the bag insulation and cut circulation, which makes you colder. Never sleep in the clothes you wore all day, because they hold sweat. Keep tomorrow\'s clothes in the bag with you so they are warm in the morning.',
          },
          {
            q: 'Does a smaller tent stay warmer?',
            a: 'A little. A tent sized to its sleepers holds body heat better than a huge cabin tent, and less air to warm means a faster recovery after the door opens. But a tent only slows heat loss, it does not make heat. Vents must stay partly open to limit condensation, so the pad and bag still decide how warm you sleep.',
          },
          {
            q: 'Is it safe to use a heater in a tent to stay warm?',
            a: 'Never run a fuel-burning heater, stove, or charcoal in a tent, because carbon monoxide can kill sleeping people without warning. A powered electric heater at an electric site is a different case, and still needs a tip-over shutoff and a safe cord. Passive heat is safer: a hot water bottle, hand warmers, and extra insulation under you.',
          },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Guides', url: `${SITE_URL}/guides` },
          { name: TITLE, url: `${SITE_URL}${SLUG}` },
        ]}
      />
      <GuidePage
        slug="how-to-stay-warm-in-a-tent-at-night"
        eyebrow="Cold nights"
        title={TITLE}
        lede="A cold night in a tent is almost never about the tent. It is the pad under you, the layers you wear, and what you do in the hour before bed. Here is the order to fix things in."
        heroImage={{
          src: HERO_IMAGE,
          alt: 'Glowing orange tents pitched in snow under a starry sky and tall evergreens',
        }}
        dateModified="2026-12-10"
      >
        <QuickAnswer
          tldr="Insulate from the ground first, sleep in dry layers, add a hot bottle at your feet, and go to bed warm and fed. Never run a fuel-burning heater in the tent."
          summary="Staying warm in a tent comes down to a short list, in order of impact. First, the pad: the ground pulls heat out through your back, and a sleeping bag cannot insulate where your weight crushes it, so a pad with an R-value of 4 or more for freezing nights matters more than a warmer bag. Second, the bag and a liner rated for the forecast low. Third, dry clothes only: a clean base layer, dry socks, and a hat, never the sweaty clothes from the day. Fourth, a leakproof bottle of hot water in a sock near your feet, plus hand warmers. Fifth, the routine: eat something, use the bathroom, and warm up with a few jumping jacks before you climb in. Keep the tent vents cracked to limit condensation. Never use a propane, charcoal, or fuel heater inside a tent because of carbon monoxide."
        />

        <h2>Start under you, not on top of you</h2>
        <p>
          Cold ground pulls heat out of your body faster than cold air does. Where you lie on a
          sleeping bag, the insulation is squashed flat and does almost nothing, so the pad
          carries the whole load underneath. This is why a camper in a good bag on a thin pad shivers
          while someone in a mediocre bag on a good pad sleeps fine.
        </p>
        <p>
          Match the pad to the coldest night, not the average one. Our guide to{' '}
          <Link href="/guides/sleeping-pad-r-value-explained">sleeping pad R-values</Link> explains
          the rating: roughly R 2 is fine for summer, and you want R 4 or higher once nights hit
          freezing. The cheapest upgrade is stacking a closed-cell foam pad like the{' '}
          <AmazonLink productId="therm-a-rest-z-lite-sol">Therm-a-Rest Z Lite Sol</AmazonLink> under
          an air pad, which adds about R 2 and cannot puncture. Air mattresses are the worst
          offender: they are cold underneath because the air inside moves and carries heat away.
        </p>

        <h2>Match the bag to the forecast low</h2>
        <p>
          Bag ratings describe survival-ish comfort, not a cozy night, so pick a bag rated 10 to 15
          degrees colder than the forecast low. Read{' '}
          <Link href="/guides/sleeping-bag-temperature-ratings-explained">
            sleeping bag temperature ratings explained
          </Link>{' '}
          before buying. If your bag is a little too light, a liner is a cheap fix. Our take on{' '}
          <Link href="/guides/are-sleeping-bag-liners-worth-it">whether sleeping bag liners are worth it</Link>{' '}
          covers how many degrees to expect.
        </p>
        <p>
          Zip the bag fully, cinch the hood around your face, and tuck the draft collar at your
          neck. Leave only your nose out. A bag with empty space around you is hard to heat, so
          toss the extra clothes you will wear tomorrow into the foot area to fill dead space.
        </p>

        <h2>Wear dry layers to bed</h2>
        <p>
          Sweat is the enemy. Change out of the clothes you wore around the fire into a clean,
          dry base layer, ideally merino wool or synthetic, never cotton. Add dry wool socks and
          a warm hat, because you lose a lot of warmth through your head and feet. Skip the bulky
          puffy jacket inside the bag: it can compress the bag insulation and cut circulation.
          Cold toes have their own fixes in{' '}
          <Link href="/guides/how-to-keep-feet-warm-camping">how to keep feet warm camping</Link>.
          For kids, see{' '}
          <Link href="/guides/how-to-dress-kids-for-cold-weather-camping">how to dress kids for cold-weather camping</Link>.
        </p>

        <h2>Add a hot bottle and hand warmers</h2>
        <p>
          A leakproof bottle of hot water, in a sock, in the bag by your feet is the best trick
          there is. It stays warm for hours, and in the morning you still have unfrozen water, as
          described in our guide to{' '}
          <Link href="/guides/how-to-keep-water-from-freezing-camping">keeping water from freezing</Link>.
          Use a bottle rated for hot liquid, such as the{' '}
          <AmazonLink productId="thermos-stainless-king-40oz">THERMOS Stainless King</AmazonLink>, and
          use hot rather than boiling water, especially near kids.
        </p>
        <p>
          Air-activated warmers like{' '}
          <AmazonLink productId="hothands-hand-warmers-bulk">HotHands</AmazonLink> give you a second
          source. Tuck them inside your socks&apos; outer layer or in the bag, never directly against
          bare skin, and never next to a sleeping toddler.
        </p>

        <h2>The hour before bed</h2>
        <ol>
          <li>Eat a snack with fat and sugar. Your body burns food to make heat all night.</li>
          <li>Drink water, then use the bathroom. A full bladder wakes you and makes you cold.</li>
          <li>Warm up with a minute of jumping jacks or a brisk walk. Never climb into the bag already cold.</li>
          <li>Change into dry clothes, then get in right away and zip up.</li>
          <li>Tuck the hot bottle at your feet and keep a headlamp within reach.</li>
        </ol>

        <h2>Tent choices that help</h2>
        <p>
          Pitch out of the wind, on level ground, and away from low pockets where cold air pools.
          Our guide to{' '}
          <Link href="/guides/how-to-choose-a-winter-campsite">how to choose a winter campsite</Link>{' '}
          has the details. A smaller tent holds more body heat than a big cabin tent.
          Close the rainfly fully to stop wind, but leave vents cracked: a sealed tent fills with
          your breath and drips on the bag, which we cover in{' '}
          <Link href="/guides/how-to-prevent-tent-condensation">how to prevent tent condensation</Link>.
        </p>

        <h2>What not to do</h2>
        <ul>
          <li>Do not bring a propane heater, camp stove, or charcoal into the tent. Carbon monoxide is odorless and deadly; read <Link href="/guides/tent-heater-safety">tent heater safety</Link>.</li>
          <li>Do not hold your breath inside the bag. Moist breath soaks the insulation.</li>
          <li>Do not sleep in sweaty clothes, or in tight clothes that restrict circulation.</li>
          <li>Do not go to bed hungry or already cold. It is much harder to warm up from cold than to stay warm.</li>
        </ul>
        <p>
          If you are still cold at 2 a.m., eat a snack, swap in fresh warm clothes, and refresh the
          bottle. If a child or adult cannot stop shivering or seems confused, treat it as a
          medical issue and head for the car; see{' '}
          <Link href="/guides/hypothermia-and-frostbite-in-kids">hypothermia and frostbite in kids</Link>.
          For the bigger picture, start with{' '}
          <Link href="/guides/winter-camping-for-beginners">winter camping for beginners</Link>.
        </p>

        <h2>Frequently asked</h2>
        <h3>Why am I cold in my sleeping bag in a tent?</h3>
        <p>
          Usually the cold comes from the ground. Your weight flattens the bag insulation, so a
          pad with too little R-value is the likeliest cause. Fix the pad first, then add a liner
          or dry layers.
        </p>
        <h3>Should I wear a lot of clothes in a sleeping bag?</h3>
        <p>
          Wear dry base layers, dry socks, and a hat, but not bulky layers that squeeze the
          insulation. Never sleep in the sweaty clothes from the day.
        </p>
        <h3>Does a smaller tent stay warmer?</h3>
        <p>
          A little, since there is less air to warm. But a tent only slows heat loss, so the pad and
          bag still decide how warm you sleep, and vents must stay cracked.
        </p>
        <h3>Is it safe to use a heater in a tent to stay warm?</h3>
        <p>
          Never run a fuel-burning heater in a tent because of carbon monoxide. Use passive heat: a
          hot water bottle, hand warmers, and extra insulation under you.
        </p>
      </GuidePage>
      <GuideGearShelf
        guideSlug="how-to-stay-warm-in-a-tent-at-night"
        heading="Gear for sleeping warm in a tent"
      />
      <GuideArticleCTA />
      <RelatedGuides currentSlug="how-to-stay-warm-in-a-tent-at-night" />
    </>
  )
}
