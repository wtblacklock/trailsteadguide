import Link from 'next/link'
import { GuidePage } from '@/components/guide/GuidePage'
import { QuickAnswer } from '@/components/guide/QuickAnswer'
import GuideArticleCTA from '@/components/guide/GuideArticleCTA'
import RelatedGuides from '@/components/guide/RelatedGuides'
import GuideGearShelf from '@/components/guide/GuideGearShelf'
import JsonLd from '@/components/seo/JsonLd'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { pageMetadata, articleGraph, faqPageGraph, SITE_URL } from '@/lib/seo'

const SLUG = '/guides/how-to-wash-a-sleeping-bag'
const TITLE = 'How to Wash a Sleeping Bag Before Winter Storage'
const META_TITLE = 'How to Wash a Sleeping Bag'
const DESCRIPTION =
  'How to wash a sleeping bag at home: the right washer, a gentle cleaner, a low-heat dry, and when kid-sized spills mean it is time to wash before storage.'
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1558477280-1bfed08ea5db?w=1400&auto=format&fit=crop&q=80'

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
            q: 'How often should you wash a sleeping bag?',
            a: 'As rarely as you can get away with. Every wash costs a little loft, so most family bags need washing once a season at most, and many only every few years. Wash when the bag smells, feels clammy, or has a real spill on it, and spot clean everything else. A sleeping bag liner takes most of the body oil and grime, which stretches the time between washes a lot.',
          },
          {
            q: 'Can you wash a sleeping bag in a regular washing machine?',
            a: 'Yes, if it is a front-loader or a top-loader with no center agitator. An agitator can snag the bag and tear the baffles. A home front-loader works for most kid and synthetic bags. A big adult bag or a down bag often fits better in an oversized front-loader at a laundromat. Use the gentle cycle, close the zipper first, and add an extra rinse.',
          },
          {
            q: 'What detergent should you use on a sleeping bag?',
            a: 'Use a small amount of a mild technical wash made for sleeping bags and outdoor gear, or the gentlest soap-free cleaner you have. Skip fabric softener and bleach, since softener coats the insulation and bleach breaks down fabric. Regular detergent leaves residue that is hard to rinse out of thick insulation, which is why an extra rinse helps.',
          },
          {
            q: 'How do you dry a sleeping bag after washing?',
            a: 'Low heat and plenty of time. Put it in a large dryer on the lowest setting with a few clean tennis balls or dryer balls to break up clumps, and stop to fluff it by hand every so often. A synthetic bag can dry in a couple of hours. A down bag can take much longer. It is only done when there is no damp spot left anywhere, including the foot box and the seams, because a bag stored damp will mildew.',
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
        slug="how-to-wash-a-sleeping-bag"
        eyebrow="How-to"
        title="How to Wash a Sleeping Bag Before Winter Storage"
        lede="A bag that goes into storage dirty comes out smelling like it. One careful wash at the end of the season, done gently and dried all the way, is cheaper than a new bag in spring."
        heroImage={{
          src: HERO_IMAGE,
          alt: 'A blue sleeping bag lying on a grassy mountaintop at sunset with a backpack beside it and layered ridges behind',
        }}
      >
        <QuickAnswer
          tldr="Wash once, gently, before storage: check the label, use a front-loader, a mild technical wash, an extra rinse, and a long low-heat dry."
          summary="Wash a sleeping bag only when it actually needs it, ideally once at the end of the season, because every wash costs some loft. Check the care label first, close the zipper, and use a front-loading washer or a top-loader without a center agitator. Run a gentle cycle with a small amount of mild technical wash, never fabric softener or bleach, then add an extra rinse to clear residue out of the insulation. Dry it on the lowest heat in a large dryer with a few clean tennis balls, fluffing it by hand now and then, until there is no damp spot anywhere. Down takes far longer than synthetic. Never store the bag damp, and store it loose rather than in its stuff sack. For kid bags, spot clean small spills and save the full wash for the end of the season."
        />

        <h2>Wash it once, before it goes away</h2>
        <p>
          The right moment for a full wash is the end of the season, right before the bag goes into
          storage. Body oil, sweat, and food crumbs sit in the insulation all winter, and that is
          what turns into a musty smell by spring. Washing first and storing clean also pairs well
          with the rest of the off-season pass in{' '}
          <Link href="/guides/how-to-store-camping-gear">how to store camping gear</Link>.
        </p>
        <p>
          Do not wash it more often than that without a reason. Each trip through the washer
          flattens a little of the loft that makes the bag warm. The goal is one good wash, not a
          routine.
        </p>

        <h2>Before you start</h2>
        <ul>
          <li>
            <strong>Read the care label.</strong> It tells you whether the bag is synthetic or down,
            the maximum water temperature, and any drying limits. Follow it over anything in this
            guide.
          </li>
          <li>
            <strong>Close the zipper and turn the bag inside out.</strong> An open zipper snags the
            shell and the other baffles during the spin.
          </li>
          <li>
            <strong>Spot treat the obvious stains.</strong> Dab juice, chocolate, or mud with a
            little mild cleaner on a damp cloth before the main wash.
          </li>
          <li>
            <strong>Pick the washer.</strong> A front-loader or a top-loader with no center
            agitator. An agitator twists the bag and can tear the baffles that hold the insulation
            in place.
          </li>
        </ul>

        <h2>The wash cycle</h2>
        <p>
          Run a gentle or delicate cycle in cool or lukewarm water, with a small measured amount of
          a mild technical wash made for sleeping bags and outdoor gear. Do not use fabric softener,
          which coats the insulation, and do not use bleach, which weakens the fabric.
        </p>
        <p>
          Then run an extra rinse. Thick insulation holds onto soap, and leftover residue stiffens
          the fill and makes it clump. If the bag is large, an oversized front-loader at a
          laundromat usually fits it better than a small home machine, and it gives the bag room
          to move instead of being crushed against the drum.
        </p>
        <p>
          Lift the wet bag out with both arms. It is heavy, and holding it by one end puts the
          weight on the seams and can rip the stitching.
        </p>

        <h2>Drying is where bags get ruined</h2>
        <p>
          Dry the bag in a large dryer on the lowest heat setting, with a few clean tennis balls or
          dryer balls. They knock apart the clumps of fill as it tumbles, so the insulation
          re-lofts instead of drying in lumps. Stop every so often and pull the bag out to fluff it
          by hand and break up wet clusters.
        </p>
        <ul>
          <li>
            <strong>Synthetic bags</strong> dry faster, often in a couple of hours, and tolerate a
            bit more abuse.
          </li>
          <li>
            <strong>Down bags</strong> can take several hours or more because wet down clumps and
            holds water. Be patient, and keep the heat low.
          </li>
          <li>
            <strong>Check the hidden spots.</strong> Feel the foot box, the hood, and the seams. A
            damp pocket that you miss will mildew in storage.
          </li>
        </ul>
        <p>
          If you do not have a big enough dryer, air dry the bag flat on a clean sheet or drying
          rack indoors and flip it often. This takes a day or two. Do not hang a soaking bag from
          one end, since the weight of the water pulls the fill down and strains the baffles.
        </p>

        <h2>Kid bags, spills, and bedwetting</h2>
        <p>
          A kid-sized bag is the easiest to wash and the most likely to need it. Most are
          synthetic, machine washable, and small enough for a home washer. The same rules apply:
          gentle cycle, mild cleaner, extra rinse, low heat.
        </p>
        <p>
          For a small spill mid-trip, do not wash the whole bag. Blot the spot, dab it with mild
          cleaner on a damp cloth, rinse the cloth and wipe again, then air it out in the sun.
          Save the full wash for the end of the season. If a bag took a real accident, wash it
          sooner rather than packing it away damp. For the warmth side of kid bags, see{' '}
          <Link href="/guides/best-camping-sleeping-bag-for-kids">
            the best camping sleeping bag for kids
          </Link>
          .
        </p>

        <h2>Wash less with a liner</h2>
        <p>
          A sleeping bag liner sits between the sleeper and the bag and takes most of the body oil,
          sweat, and grime. The liner goes in the wash after every trip, and the bag itself can go
          months or years between washes. It also adds a little warmth on cold nights, which the
          guide on{' '}
          <Link href="/guides/are-sleeping-bag-liners-worth-it">
            whether sleeping bag liners are worth it
          </Link>{' '}
          covers in more detail.
        </p>

        <h2>After the wash: storage</h2>
        <p>
          Once the bag is completely dry, store it loose. Hang it in a closet or lay it flat under
          a bed, or keep it in the large breathable sack it came with. Months in a stuff sack
          crush the loft you just worked to restore. If you are not sure what warmth the bag is
          really rated for, the{' '}
          <Link href="/guides/sleeping-bag-temperature-ratings-explained">
            sleeping bag temperature ratings guide
          </Link>{' '}
          explains comfort versus limit ratings.
        </p>

        <h2>Frequently asked</h2>
        <h3>How often should you wash a sleeping bag?</h3>
        <p>
          As rarely as you can. Every wash costs some loft, so once a season at most is plenty for
          most family bags. Wash when the bag smells, feels clammy, or has a real spill, and spot
          clean everything else. A liner stretches the time between washes.
        </p>
        <h3>Can you wash a sleeping bag in a regular washing machine?</h3>
        <p>
          Yes, in a front-loader or a top-loader with no center agitator. An agitator can snag the
          bag and tear the baffles. A large adult or down bag often fits better in an oversized
          front-loader at a laundromat. Use a gentle cycle, close the zipper, and add an extra
          rinse.
        </p>
        <h3>What detergent should you use on a sleeping bag?</h3>
        <p>
          A small amount of a mild technical wash made for sleeping bags and outdoor gear. Skip
          fabric softener and bleach. Regular detergent leaves residue that is hard to rinse out of
          thick insulation, which is why an extra rinse helps.
        </p>
        <h3>How do you dry a sleeping bag after washing?</h3>
        <p>
          On the lowest heat in a large dryer with a few clean tennis balls, fluffing by hand now
          and then. Synthetic bags take a couple of hours and down takes much longer. It is done
          only when no damp spot remains anywhere, since a bag stored damp will mildew.
        </p>
      </GuidePage>
      <GuideGearShelf
        guideSlug="how-to-wash-a-sleeping-bag"
        heading="Gear for a cleaner, longer-lasting bag"
      />
      <GuideArticleCTA />
      <RelatedGuides currentSlug="how-to-wash-a-sleeping-bag" />
    </>
  )
}
