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

const SLUG = '/guides/how-to-choose-a-winter-campsite'
const TITLE = 'How to Choose a Winter Campsite'
// SEO-optimized <title>; H1/headline keep TITLE.
const META_TITLE = 'How to Choose a Winter Campsite'
const DESCRIPTION =
  'How to pick a winter campsite with kids: sun and wind, cold air pooling, dead branches, snow load, and how to pack down a flat tent pad in the snow.'
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1742138373799-97b0bb524a41?w=1400&auto=format&fit=crop&q=80'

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
            q: 'Where is the warmest place to pitch a tent in winter?',
            a: 'Choose a spot that gets early morning sun, sits a little above the lowest ground, and has a windbreak on the side the wind comes from. Cold air flows downhill and pools in valleys, creek bottoms, and open meadows, so a gentle rise or a mid-slope bench is often several degrees warmer. A stand of healthy trees upwind cuts the wind, which matters more for warmth than most people expect.',
          },
          {
            q: 'Is it safe to camp under trees in winter?',
            a: 'Trees are useful for shelter, but check above before you stake out a tent. Skip any tree with dead branches, a lean, or heavy snow or ice loaded on its limbs, because branches can drop without warning, especially in wind or as the day warms. Camp beside a healthy stand rather than directly beneath one, and look up again after a storm or a thaw.',
          },
          {
            q: 'How do you make a flat tent site in snow?',
            a: 'Stamp the snow down with your boots or skis, then let it set for 20 to 30 minutes so it firms up. Pack out an area a little larger than the tent floor, fill any hollows with snow, and check for a level surface by lying on it. Lay the tent footprint over the packed pad and stake it with deadman anchors or long stakes. A flat, firm pad keeps you from sliding in the night and makes the tent warmer.',
          },
          {
            q: 'Should you camp near a lake or stream in winter?',
            a: 'Keep a safe distance. Cold, damp air settles over frozen water, drainage channels are the coldest and windiest low ground, and ice that looks solid can be thin. Camp on higher ground away from the shore, and never plan on walking across ice with kids unless a local ranger or outfitter says the ice is safe. If you need water, plan to bring it, as covered in our guide to keeping water from freezing.',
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
        slug="how-to-choose-a-winter-campsite"
        eyebrow="Cold-weather how-to"
        title={TITLE}
        lede="A summer site is about shade and a view. A winter site is about wind, sun, and where the cold air settles. Here is how to read a campground in winter and pick a spot that stays warmer through the night."
        heroImage={{
          src: HERO_IMAGE,
          alt: 'Orange and blue tents pitched in a snowy birch grove under a gray winter sky',
        }}
        dateModified="2026-12-05"
      >
        <QuickAnswer
          tldr="Pick a site with morning sun, a windbreak upwind, and ground a little above the lowest point. Avoid dead trees, valley floors, and the shoreline, then pack the snow flat before you pitch."
          summary="A good winter campsite beats the cold with location, not just gear. Cold air flows downhill and pools in valleys, creek bottoms, and open meadows, so a gentle rise or mid-slope bench can be several degrees warmer than the lowest ground. Face the tent door away from the wind and set it behind a stand of healthy trees or a bank of snow, since wind strips heat faster than still cold. Look for a spot where the sun reaches camp early, which dries frost off the tent and warms everyone at breakfast. Look up before you stake anything: dead branches, leaning trees, and limbs heavy with snow can fall without warning. Stay off frozen lakes and out of drainage channels. Stamp the snow into a flat pad bigger than the tent floor and let it firm up before you pitch. Check that the road and campground are open and that you can get out again if more snow falls."
        />

        <h2>Check that you can actually get there</h2>
        <p>
          Before you think about the perfect pad, confirm the basics. Many campgrounds close or cut
          services in winter, and a plowed road in the morning can be drifted over by dinner. Read
          our guide to <Link href="/guides/when-do-campgrounds-close">when campgrounds close</Link>,
          then call the ranger district or park office for road, gate, and water status.
        </p>
        <p>
          For a first winter trip with kids, a site close to the car is the safest choice. A short
          walk means you can retreat to a warm vehicle if a kid gets cold or the weather turns. A
          site beside a heated restroom, where one is open, also saves a long cold trip at night.
        </p>

        <h2>Find where the cold air sinks</h2>
        <p>
          Cold air is heavier than warm air, so on still, clear nights it drains downhill and
          collects in the low spots. Valley floors, creek bottoms, dry washes, and open meadows can
          be many degrees colder than ground only a short way up the slope. A pad on a gentle rise or
          a flat bench partway up a hillside usually beats the lowest and prettiest spot by the
          water.
        </p>
        <p>
          Do not go too high, either. Ridgetops and exposed summits trade cold pools for wind. The
          sweet spot is mid-slope, tucked in, with ground that drains away from you.
        </p>

        <h2>Use the sun and block the wind</h2>
        <p>
          In winter the low sun matters. A site that gets sun by 8 or 9 a.m. dries frost off the tent
          fly, warms cold hands, and makes breakfast easier. A south-facing or east-facing spot with
          open sky to that side is often best. A site in the shade of a hill or dense forest can stay
          freezing until noon.
        </p>
        <p>
          Wind is the other big factor. A breeze carries heat off a tent and a body far faster than
          still air at the same temperature, so find natural shelter: a stand of healthy trees, a
          bank, or a rock on the side the wind comes from. Point the tent door away from the wind and
          orient the narrow end into it. If the site has no shelter, rig one. A tarp set up as a
          windbreak, like the{' '}
          <AmazonLink productId="geertop-17x10-tarp">GEERTOP 17 x 10 ft tarp</AmazonLink>, works
          well beside the kitchen, and our guide to{' '}
          <Link href="/guides/how-to-set-up-a-camping-tarp">setting up a camping tarp</Link> shows
          the pitches. In stronger gusts, see{' '}
          <Link href="/guides/camping-in-high-wind">camping in high wind</Link>.
        </p>

        <h2>Look up before you pitch</h2>
        <p>
          Trees give shelter, but in winter they can also be a hazard. Look up before you commit to
          a spot.
        </p>
        <ul>
          <li>Skip any tree with dead branches, a lean, or a split trunk.</li>
          <li>Avoid camping directly under limbs loaded with heavy snow or ice, which can drop as the day warms or the wind rises.</li>
          <li>Do not pitch in the lee of a steep slope where a slab of snow could slide, and stay clear of the runout below cornices and steep gullies.</li>
          <li>Keep a safe distance from tree wells, the soft holes of loose snow around the base of evergreens, where a child can fall in.</li>
        </ul>
        <p>
          Camp beside a healthy stand rather than beneath it, and look up again after a storm. If
          anything above you looks unsafe, move the tent. A better site is never worth the risk.
        </p>

        <h2>Stay off the water and out of drainage lines</h2>
        <p>
          Frozen lakes and streams are tempting for the view, but the shoreline is a cold, damp, windy
          place, and ice that looks solid can be thin. Camp on higher ground away from the edge,
          and do not take kids onto ice unless a local ranger or outfitter says it is safe. Dry
          washes and low channels are also bad choices, since cold air and meltwater both run through
          them. Plan to bring all your drinking water, and read{' '}
          <Link href="/guides/how-to-keep-water-from-freezing-camping">
            how to keep water from freezing while camping
          </Link>{' '}
          for the overnight plan.
        </p>

        <h2>Build a flat, firm pad in the snow</h2>
        <p>
          If the ground is snow-covered, make your own tent platform. A flat pad is warmer, safer,
          and far more comfortable than a lumpy one, and it keeps sleepers from sliding.
        </p>
        <ol>
          <li>Stamp the snow down with your boots, then walk back and forth across an area a little bigger than the tent floor.</li>
          <li>Fill any hollows with snow and stamp them too.</li>
          <li>Let the pad sit for 20 to 30 minutes. Snow firms up as the crystals bond, and a rested pad holds a tent far better than a freshly stamped one.</li>
          <li>Lie down on it to check that it is level. Fix any slope before the tent goes up.</li>
          <li>Lay the footprint or tent over the pad. Stake it with long stakes like the{' '}
            <AmazonLink productId="eurmax-galvanized-tent-stakes">Eurmax galvanized stakes</AmazonLink>,
            buried flat as deadman anchors, since short stakes pull out of snow.</li>
        </ol>
        <p>
          If the ground under the snow is frozen solid, our guide to{' '}
          <Link href="/guides/how-to-stake-a-tent-in-frozen-ground">staking a tent in frozen ground</Link>{' '}
          covers the options. For slopes, see{' '}
          <Link href="/guides/how-to-pitch-a-tent-on-uneven-ground">pitching a tent on uneven ground</Link>.
        </p>

        <h2>Put insulation under the pad</h2>
        <p>
          The ground is the biggest heat thief in a tent, and snow is no different. Once you have a
          good site, insulate it. A closed-cell foam pad such as the{' '}
          <AmazonLink productId="redcamp-foam-sleeping-pad">REDCAMP foam sleeping pad</AmazonLink>{' '}
          under a sleeping pad adds warmth and does not puncture. Our guide to{' '}
          <Link href="/guides/sleeping-pad-r-value-explained">sleeping pad R-value</Link> explains how
          much you need.
        </p>

        <h2>Set up camp before dark</h2>
        <p>
          Winter days are short, and a site that works at 3 p.m. is harder to read at 5. Arrive with
          at least two hours of daylight, pick the site while you can still see the hazards, and
          pitch the tent first. A headlamp for every adult, like the{' '}
          <AmazonLink productId="everbrite-headlamp-5-pack">EverBrite headlamp 5-pack</AmazonLink>,
          is useful for the last chores. If you do end up arriving late, follow{' '}
          <Link href="/guides/setting-up-camp-in-the-dark">setting up camp in the dark</Link>.
        </p>

        <h2>Winter campsite checklist</h2>
        <ul>
          <li>Roads, gates, and water confirmed open, and a site close to the car.</li>
          <li>Mid-slope or on a gentle rise, not in a valley floor, creek bottom, or meadow.</li>
          <li>Early morning sun on camp and a windbreak on the windward side.</li>
          <li>No dead, leaning, or heavily loaded trees overhead, and clear of slide paths and tree wells.</li>
          <li>Away from the lake edge and any frozen water.</li>
          <li>A packed, rested, level pad with the tent door out of the wind.</li>
        </ul>
        <p>
          For the full cold-weather plan, start with{' '}
          <Link href="/guides/winter-camping-for-beginners">winter camping for beginners</Link>, and
          for the sleep and layering details see{' '}
          <Link href="/guides/how-to-keep-kids-warm-camping">how to keep kids warm camping</Link>.
          For general site selection in any season, use{' '}
          <Link href="/guides/how-to-choose-a-family-campsite">how to choose a family campsite</Link>.
        </p>

        <h2>Frequently asked</h2>
        <h3>Where is the warmest place to pitch a tent in winter?</h3>
        <p>
          Pick a spot with early morning sun, a windbreak on the windward side, and ground slightly
          above the lowest point. Cold air pools in valleys and meadows, so a gentle rise is usually
          warmer.
        </p>
        <h3>Is it safe to camp under trees in winter?</h3>
        <p>
          Camp beside healthy trees, not under dead, leaning, or snow-loaded ones. Branches can drop
          without warning, so look up before you stake out and again after a storm or thaw.
        </p>
        <h3>How do you make a flat tent site in snow?</h3>
        <p>
          Stamp the snow down, fill hollows, and let the pad firm up for 20 to 30 minutes. Check that
          it is level, lay the footprint, and anchor the tent with long stakes buried flat.
        </p>
        <h3>Should you camp near a lake or stream in winter?</h3>
        <p>
          Stay back from the shoreline. It is colder, damper, and windier, and ice can be thin. Camp
          on higher ground and bring your own water.
        </p>
      </GuidePage>
      <GuideGearShelf
        guideSlug="how-to-choose-a-winter-campsite"
        heading="Gear for a warmer winter campsite"
      />
      <GuideArticleCTA />
      <RelatedGuides currentSlug="how-to-choose-a-winter-campsite" />
    </>
  )
}
