import Link from 'next/link'
import { GuidePage } from '@/components/guide/GuidePage'
import { QuickAnswer } from '@/components/guide/QuickAnswer'
import GuideArticleCTA from '@/components/guide/GuideArticleCTA'
import GuidePrintablesBlock from '@/components/guide/GuidePrintablesBlock'
import RelatedGuides from '@/components/guide/RelatedGuides'
import GuideGearShelf from '@/components/guide/GuideGearShelf'
import AmazonLink from '@/components/affiliate/AmazonLink'
import JsonLd from '@/components/seo/JsonLd'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { pageMetadata, articleGraph, faqPageGraph, SITE_URL } from '@/lib/seo'

const SLUG = '/guides/how-to-build-a-campfire-in-the-snow'
const TITLE = 'How to Build a Campfire in the Snow'
const META_TITLE = 'How to Build a Campfire in the Snow'
const DESCRIPTION =
  'How to build a campfire in the snow: clear the ring or lay a log platform, light it from the top down, keep kids dry and safe, and put it out cold.'
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1669834949580-8e552dcde1fa?w=1400&auto=format&fit=crop&q=80'

const FAQ = [
  {
    q: 'Can you build a campfire directly on snow?',
    a: 'Not for long. The heat melts the snow under it, and the fire sinks into its own puddle. Shovel out the fire ring and build on the bare bottom if you can. If the snow is too deep for that, pack it down and lay a platform of thick logs or flat rocks first, then build on top of the platform.',
  },
  {
    q: 'What is the best way to lay a fire in the snow?',
    a: 'A top-down fire, also called an upside-down fire, suits snow well. Put your three or four largest logs side by side on the bottom, stack smaller layers on top, and light the tinder and kindling at the very top. The big logs keep the young flame up off the cold, wet base.',
  },
  {
    q: 'Can you put out a campfire with snow?',
    a: 'Water is better. Snow can melt over the top while coals underneath stay hot. If snow is all you have, add it in small amounts, stir it down into the coals each time, and repeat until the ashes feel cold. Do not pile it on and walk away.',
  },
  {
    q: 'Can you use wood you find under the snow?',
    a: 'Only where gathering is allowed. Minnesota state parks, for example, do not let you collect firewood at all. Where it is allowed, take dead wood that is already on the ground and no thicker than an adult wrist. Brush off dry, powdery snow before it melts. Bringing certified, dry wood bought nearby is much easier with kids.',
  },
]

export const metadata = pageMetadata({
  title: META_TITLE,
  description: DESCRIPTION,
  path: SLUG,
  type: 'article',
  image: HERO_IMAGE,
})

function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} rel="nofollow noopener" target="_blank">
      {children}
    </a>
  )
}

const BASES = [
  {
    snow: 'A few inches, with a fire ring',
    base: 'Shovel the ring out to the bottom and build there.',
    note: 'The easiest option, and the right one for a first try.',
  },
  {
    snow: 'Deep snow, fire ring buried',
    base: 'Dig the ring out, plus a wide flat area around it.',
    note: 'Leave room for everyone to stand back. Ask the park where the ring is if you cannot find it.',
  },
  {
    snow: 'Deep snow, no ring, fires allowed',
    base: 'Pack the snow flat, then lay thick logs or flat rocks side by side.',
    note: 'Keep the fire small. The platform slowly burns or sinks, so plan on a short fire.',
  },
  {
    snow: 'Any depth, with a metal fire pan',
    base: 'Set the pan on rocks so it is not sitting on snow.',
    note: 'Leaves the least behind. Check that the park allows fires outside its rings.',
  },
]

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
      <JsonLd data={faqPageGraph(FAQ)} />
      <Breadcrumbs
        items={[
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Guides', url: `${SITE_URL}/guides` },
          { name: TITLE, url: `${SITE_URL}${SLUG}` },
        ]}
      />
      <GuidePage
        slug="how-to-build-a-campfire-in-the-snow"
        eyebrow="How-to"
        title="How to Build a Campfire in the Snow"
        lede="Snow does two things to a campfire: it melts out from under it, and it falls on it from above. Fix those two problems first and the rest is a normal fire with more kindling."
        dateModified="2027-01-01"
        heroImage={{
          src: HERO_IMAGE,
          alt: 'Split logs burning in a metal fire ring edged with snow, with people in winter clothes standing behind it',
        }}
      >
        <QuickAnswer
          tldr="Shovel the fire ring down to its base, or lay thick logs side by side on packed snow. Stay out from under snowy branches, bring dry wood and starters, light it from the top down, and drown it with water until it is cold."
          summary="To build a campfire in the snow, start with the base. Shovel the fire ring out to the bottom, or, where fires are allowed outside a ring, pack the snow flat and lay thick logs or flat rocks side by side as a platform. Without that base, the heat melts the snow and the fire sinks and goes out. Choose a spot sheltered from wind and clear of branches, because warm air can loosen the snow above you. Bring dry, certified firewood bought nearby, plenty of thin kindling, and fire starters that do not mind damp. Stack the largest logs on the bottom and light the kindling on top, so the young flame stays off the wet base. Keep children at least three feet back, and have water ready before you light it. To finish, pour, stir, pour again, and check that everything is cold."
        />

        <h2>Check that you can have a fire at all</h2>
        <p>
          Snow on the ground does not cancel the rules. Look up your park&apos;s winter fire policy before you
          leave, and ask whether the campground is plowed, whether the rings are usable, and whether firewood is
          sold in winter. Camp stores often close for the season.
        </p>
        <p>
          Plan dinner around a stove either way. Leave No Trace suggests{' '}
          <Source href="https://lnt.org/research-resources/winter-recreation/">
            always carrying one in winter
          </Source>
          , and a hungry family should not have to wait on a stubborn fire. Our{' '}
          <Link href="/guides/cold-weather-camping-meals">cold-weather camping meals</Link> all work that way.
        </p>

        <h2>Pick the spot: look up, then look down</h2>
        <ul>
          <li>
            <strong>Nothing overhead.</strong> Heat rising from a fire can loosen snow on the branches above, and
            one good slide puts the fire out and lands on whoever is sitting there. If your site&apos;s ring is
            under a loaded branch, ask for a different site or skip the fire.
          </li>
          <li>
            <strong>Out of the wind.</strong> Wind steals the heat from a small fire and sends sparks toward coats
            and tents.
          </li>
          <li>
            <strong>Away from the tent.</strong> The{' '}
            <Source href="https://home.nps.gov/articles/campfires.htm">National Park Service</Source> says to keep
            tents, gear, and anything else that burns at least 15 feet away and upwind.
          </li>
          <li>
            <strong>Use the existing ring.</strong> It is the legal choice in most campgrounds and it leaves no
            new scar when the snow melts.
          </li>
        </ul>
        <p>
          You may read advice to build a fire in the hollow around a tree trunk, where the snow is thin. That is
          for emergencies. With a family, stay in the open and away from trees.
        </p>

        <h2>Build a base the fire cannot melt through</h2>
        <p>
          This is the step that makes or breaks a snow fire. Match the base to the snow you have.
        </p>
        <div className="not-prose my-8 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-stone-300">
                <th className="text-left py-2 pr-4 font-semibold text-stone-900">What you have</th>
                <th className="text-left py-2 pr-4 font-semibold text-stone-900">What to build on</th>
                <th className="text-left py-2 font-semibold text-stone-900">Good to know</th>
              </tr>
            </thead>
            <tbody className="text-stone-700">
              {BASES.map((r) => (
                <tr key={r.snow} className="border-b border-stone-200">
                  <td className="py-3 pr-4 align-top">{r.snow}</td>
                  <td className="py-3 pr-4 align-top">{r.base}</td>
                  <td className="py-3 align-top">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The platform method is standard winter teaching.{' '}
          <Source href="https://www.backpacker.com/survival/build-a-fire-on-snow/?scope=anon">Backpacker</Source>{' '}
          says to stomp out a flat spot sheltered from the wind and build on rocks or logs, and{' '}
          <Source href="https://snowmobile-ed.com/utah/studyGuide/Building-and-Extinguishing-a-Fire/501046_142178">
            Utah&apos;s snowmobile safety course
          </Source>{' '}
          teaches green logs or rocks. Green logs burn slowly, but please do not cut a live tree to get them. The
          thickest pieces from your firewood bundle do the same job for an evening.
        </p>
        <p>
          If you use rocks, take dry ones from higher ground, never from a stream or lake edge. Water trapped in a
          rock can turn to steam and crack it apart.
        </p>

        <h2>Bring more dry wood than you think you need</h2>
        <p>
          A snow fire has to melt and dry everything around it as it grows, so the wood matters more than it does in July.
        </p>
        <ul>
          <li>
            <strong>Buy it near where you will burn it.</strong> Rules are strict in some places. Wisconsin{' '}
            <Source href="https://dnr.wisconsin.gov/topic/Invasives/firewood.html">
              keeps out firewood from more than 10 miles away
            </Source>{' '}
            unless it is certified, and{' '}
            <Source href="https://www.dnr.state.mn.us/firewood">Minnesota state parks</Source> do not allow wood
            from home or wood gathered in the park. Keep the label and the receipt.
          </li>
          <li>
            <strong>Split some small before you leave.</strong> Fill a box with pencil-thin and thumb-thick pieces.
            Splitting kindling with cold hands is slow, and it is how people get cut.
          </li>
          <li>
            <strong>Keep it off the snow.</strong> Stack wood in the car, on a tarp, or on a sled until you need
            it.
          </li>
          <li>
            <strong>Pack starters that work damp.</strong>{' '}
            <AmazonLink productId="coghlans-solid-fuel-tablets">Solid fuel tablets</AmazonLink> burn for several
            minutes each. Pair them with{' '}
            <AmazonLink productId="uco-stormproof-matches">stormproof matches</AmazonLink> and keep a lighter in
            an inside pocket, since butane lighters struggle when they are cold.
          </li>
        </ul>
        <p>
          If the wood is already wet, our{' '}
          <Link href="/guides/how-to-start-a-fire-with-wet-wood">guide to starting a fire with wet wood</Link>{' '}
          shows how to split down to the dry center.
        </p>

        <h2>Light it from the top down</h2>
        <p>
          A teepee works in snow, but its tinder sits right on the coldest, wettest part. An upside-down fire fixes
          that. <Source href="https://www.rei.com/learn/expert-advice/campfire-basics.html">REI</Source> describes
          the same stack for any season.
        </p>
        <ol>
          <li>
            <strong>Largest logs first.</strong> Lay three or four side by side on your base. They become a second
            floor between the flame and the snow.
          </li>
          <li>
            <strong>Smaller layers on top.</strong> Turn each layer to cross the one below, and go down a size each
            time. Leave small gaps for air.
          </li>
          <li>
            <strong>Kindling and tinder at the top.</strong> Put a fuel tablet or other starter in a nest of your
            thinnest pieces.
          </li>
          <li>
            <strong>Light the top and wait.</strong> The fire burns down through the stack. Resist poking it.
          </li>
          <li>
            <strong>Add wood in small amounts.</strong> Once there are coals, add one or two pieces at a time.
            Stand the next few near the heat to dry, where they cannot catch.
          </li>
        </ol>
        <p>
          Keep it small. A modest fire you can sit near warms people better than a tall one that pushes everyone
          back, and it melts less of the ground you are standing on. New to all of this? Start with{' '}
          <Link href="/guides/how-to-start-a-campfire">how to start a campfire</Link>.
        </p>

        <h2>Keep kids safe and dry around it</h2>
        <ul>
          <li>
            <strong>Draw the line in the snow.</strong> The{' '}
            <Source href="https://www.ameriburn.org/prevention/burn-prevention-fact-sheets/campfire-safety">
              American Burn Association
            </Source>{' '}
            says to stay at least three feet from a fire. Snow lets you stamp out a circle everyone can see. Make it
            wider for little ones.
          </li>
          <li>
            <strong>Scrape the slush.</strong> The ground near a fire turns to slush and then to ice. Shovel it
            away as it forms and sprinkle sand if you have it, so nobody slips toward the flames.
          </li>
          <li>
            <strong>Watch snow clothes.</strong> Many jackets, snow pants, and mittens are nylon or polyester, which
            can melt from a spark. Tuck in scarves and cords.
          </li>
          <li>
            <strong>Do not dry mittens on the fire.</strong> They scorch before they dry. Bring{' '}
            <AmazonLink productId="wildbreakers-kids-mittens">a spare waterproof pair</AmazonLink> and swap them.
          </li>
          <li>
            <strong>Insulate the seats.</strong> A{' '}
            <AmazonLink productId="redcamp-foam-sleeping-pad">closed-cell foam pad</AmazonLink> on a bench or stump
            slows the cold from below. Keep the foam well back from sparks.
          </li>
        </ul>
        <p>
          A fire warms the side facing it and leaves your back cold, so it is a treat and not a heating plan. Dress
          for the real temperature with our{' '}
          <Link href="/guides/how-to-dress-kids-for-cold-weather-camping">cold-weather clothing guide</Link>, and
          go inside if anyone is wet or shivering. Never bring a fire pan, a grill, or hot coals into a tent, even
          when they look dead.{' '}
          <Source href="https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Carbon-Monoxide-Information-Center/Charcoal">
            Burning coals give off carbon monoxide
          </Source>
          .
        </p>

        <h2>Put it out with water, not just snow</h2>
        <p>
          Shoveling snow on a fire feels like it should work, and it hides the problem instead. Use the steps{' '}
          <Source href="https://smokeybear.com/en/prevention-how-tos/campfire-safety/how-to-maintain-and-extinguish-your-campfire">
            Smokey Bear
          </Source>{' '}
          teaches: drown, stir, drown again, and feel.
        </p>
        <ol>
          <li>
            <strong>Have the water ready first.</strong> Campground taps are often shut off in winter. Bring jugs
            from home, keep them in the car so they stay liquid, and fill a{' '}
            <AmazonLink productId="eurow-collapsible-bucket-10l">folding bucket</AmazonLink> just before you light
            the fire. Check it for ice through the evening.
          </li>
          <li>
            <strong>Let it burn down.</strong> Stop adding wood well before bedtime.
          </li>
          <li>
            <strong>Pour slowly and stand back.</strong> Steam rises fast and can burn you. Keep kids behind you.
          </li>
          <li>
            <strong>Stir and pour again.</strong> Break up your log platform too. Logs that sat under the fire can
            hold coals on the underside.
          </li>
          <li>
            <strong>Feel for heat.</strong> Hold the back of your hand over the ashes. If you feel warmth, it is not
            out.
          </li>
        </ol>
        <p>
          This matters most for the next morning. In a{' '}
          <Source href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7940499">published burn prevention report</Source>,
          coals from a fire lit around 8 p.m. were still close to 300 degrees Fahrenheit at 8 a.m. Fresh snow can
          cover a spot like that, and a child in mittens will walk right into it. The full method is in{' '}
          <Link href="/guides/how-to-put-out-a-campfire">how to put out a campfire</Link>.
        </p>
        <p>
          Once the ashes are cold, follow the park&apos;s rules for them. If you built outside a ring, scatter cold
          ashes and leftover natural wood well away from camp, as{' '}
          <Source href="https://www.rei.com/learn/expert-advice/practice-lnt-in-the-winter.html">
            REI&apos;s winter Leave No Trace advice
          </Source>{' '}
          suggests, so spring does not uncover a black pile.
        </p>

        <h2>When to skip the wood fire</h2>
        <p>
          Skip it if the wind is up, the branches are loaded, the wood is soaked, or the kids are already cold. A{' '}
          <AmazonLink productId="outland-firebowl-893">propane fire bowl</AmazonLink> gives you flames in a minute
          with no platform and no ashes. Use it outdoors only, on a cleared and level spot, and check that the park
          allows it. Our{' '}
          <Link href="/guides/propane-fire-pit-vs-wood-campfire-camping">propane versus wood comparison</Link> covers
          the trade-offs. A{' '}
          <AmazonLink productId="thermos-stainless-king-40oz">thermos of cocoa</AmazonLink> and an early bedtime
          count as a good evening too. For the rest of the trip, see{' '}
          <Link href="/guides/camping-in-the-snow-with-kids">camping in the snow with kids</Link>.
        </p>

        <h2>Frequently asked</h2>
        {FAQ.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </GuidePage>
      <GuidePrintablesBlock guideSlug="how-to-build-a-campfire-in-the-snow" />
      <GuideGearShelf guideSlug="how-to-build-a-campfire-in-the-snow" heading="What to bring for a fire in the snow" />
      <GuideArticleCTA />
      <RelatedGuides currentSlug="how-to-build-a-campfire-in-the-snow" />
    </>
  )
}
