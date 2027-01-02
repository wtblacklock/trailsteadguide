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

const SLUG = '/guides/yurt-camping-with-kids'
const TITLE = 'Yurt Camping With Kids'
const META_TITLE = 'Yurt Camping With Kids: What to Know'
const DESCRIPTION =
  'Yurt camping with kids: which state park yurts have heat and power, wood stove safety, what to pack, and how far ahead to book a winter or spring stay.'
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1719466419345-fdb12719ec29?w=1400&auto=format&fit=crop&q=80'

const FAQ = [
  {
    q: 'Are state park yurts heated?',
    a: 'Some are and some are not. Oregon and Washington yurts have electric heat, Pennsylvania yurts have electric heat and outlets, and Minnesota yurts have a wood stove with firewood provided in winter. Massachusetts yurts are not heated, and most Virginia yurts have no electricity or climate control. Check the listing for your exact yurt, because it can vary within one park.',
  },
  {
    q: 'Do yurts have bathrooms?',
    a: 'Most state park yurts do not. Expect a short walk to a campground restroom or a vault toilet, and ask whether the showers and water are on in winter. A few full-service yurts, including some in North Dakota, have a bathroom and a full kitchen inside.',
  },
  {
    q: 'Can you cook inside a yurt?',
    a: 'Usually not. Minnesota, Massachusetts, and Washington\'s Paradise Point all prohibit cooking inside, so plan to use a camp stove or grill outdoors. Pennsylvania yurts are an exception, with a stovetop and refrigerator. Never bring a camp stove or charcoal grill inside a yurt, because both produce carbon monoxide.',
  },
  {
    q: 'What should I bring to a yurt?',
    a: 'Bring bedding and a pillow for everyone, since most parks supply bare mattresses and no linens. Add a headlamp per person, water jugs, an outdoor cooking setup, indoor shoes, and a quiet game. If the yurt has a wood stove or gas heater, add a battery carbon monoxide alarm.',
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

const YURT_ROWS = [
  {
    place: 'Minnesota',
    href: 'https://www.dnr.state.mn.us/state-parks/camping/yurts.html',
    heat: 'Wood stove, firewood provided in winter. No electricity.',
    cooking: 'No',
    book: '120 days ahead',
  },
  {
    place: 'Washington (Paradise Point)',
    href: 'https://parks.wa.gov/node/264',
    heat: 'Electric heat and lights',
    cooking: 'No',
    book: '9 months ahead',
  },
  {
    place: 'Oregon',
    href: 'https://www.americasstateparks.org/yurts-guide/',
    heat: 'Electric heat and lights',
    cooking: 'No in rustic yurts, microwave only in deluxe',
    book: '6 months ahead',
  },
  {
    place: 'Pennsylvania',
    href: 'https://www.pa.gov/agencies/dcnr/recreation/what-to-do/stay-overnight/yurts-and-deluxe-cottages',
    heat: 'Electric heat and outlets',
    cooking: 'Yes, stovetop and refrigerator',
    book: '11 months ahead',
  },
  {
    place: 'North Dakota',
    href: 'https://www.parkrec.nd.gov/stay/yurts',
    heat: 'Gas fireplace in most, plus separate heat and air conditioning in some',
    cooking: 'Full kitchen in full-service yurts',
    book: '365 days ahead',
  },
  {
    place: 'Colorado',
    href: 'https://cpw.state.co.us/yurts',
    heat: 'Varies: electric or propane heat, some with solar lights only',
    cooking: 'Varies by yurt',
    book: '6 months ahead',
  },
  {
    place: 'Virginia',
    href: 'https://www.dcr.virginia.gov/state-parks/yurts',
    heat: 'None in most, one deluxe yurt has both',
    cooking: 'No',
    book: 'Most open March to early December',
  },
  {
    place: 'Massachusetts',
    href: 'https://www.mass.gov/service-details/learn-about-cabin-and-yurt-camping',
    heat: 'Not heated. Limited electricity in most.',
    cooking: 'No',
    book: 'Main camping season only',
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
        slug="yurt-camping-with-kids"
        eyebrow="Cold-season stays"
        title="Yurt Camping With Kids"
        lede="A round room, real beds, a door that locks, and a campfire outside. Here is how to pick a yurt that suits your family and what to pack so the first night goes well."
        dateModified="2026-12-30"
        heroImage={{
          src: HERO_IMAGE,
          alt: 'A green and white yurt on a wooden deck beside evergreen trees, with a dog lying near a person in a chair',
        }}
      >
        <QuickAnswer
          tldr="A state park yurt is a round, canvas-walled room with bunks and a locking door. Some are heated and some are not, most have no bathroom or bedding, and cooking is usually outside. Read the listing, then book early."
          summary="Yurt camping with kids is a gentle step between a tent and a cabin. A typical state park yurt is a round, canvas-walled room on a platform, with bunk beds, a futon, a table, and a locking door. Heat is the detail to check first: Oregon, Washington, and Pennsylvania yurts have electric heat, Minnesota yurts have a wood stove, and Massachusetts yurts have no heat at all. Most have no bathroom inside, no bedding, and a rule against indoor cooking, so pack sleeping bags, pillows, headlamps, water, and an outdoor stove. With a wood stove, set a no-go zone for kids before you light it and bring a battery carbon monoxide alarm. Booking windows run from 120 days in Minnesota to a full year in North Dakota, so look up your state before you pick a weekend."
        />

        <h2>What a state park yurt is like</h2>
        <p>
          A yurt is one round room with a wooden lattice frame, canvas walls, and usually a clear dome at
          the top. The parks version sits on a platform or deck and has a real door with a lock.
          Minnesota&apos;s are typical: most are 20 feet across and sleep seven on two sets of twin bunks
          and a futon bunk.
        </p>
        <p>
          For kids, that means bunks to climb, no tent poles to trip over, and everyone in one room. For
          parents, it means standing up to get dressed and a dry floor when it rains. What you give up is
          sound and insulation. Canvas lets in wind, rain noise, and the neighbors, and it holds less heat
          than a wood wall.
        </p>
        <p>
          If you want solid walls, our{' '}
          <Link href="/guides/state-park-cabin-camping-with-kids">state park cabin camping guide</Link>{' '}
          covers the cabin side of the same choice.
        </p>

        <h2>Check the heat first: yurts by state</h2>
        <p>
          The word yurt tells you the shape and very little else. These are the park systems&apos; own
          descriptions, checked in December 2026. Individual yurts vary, so confirm on the listing before
          you pay.
        </p>
        <div className="not-prose my-8 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-stone-300">
                <th className="text-left py-2 pr-4 font-semibold text-stone-900">State</th>
                <th className="text-left py-2 pr-4 font-semibold text-stone-900">Heat and power</th>
                <th className="text-left py-2 pr-4 font-semibold text-stone-900">Cook inside?</th>
                <th className="text-left py-2 font-semibold text-stone-900">Booking</th>
              </tr>
            </thead>
            <tbody className="text-stone-700">
              {YURT_ROWS.map((r) => (
                <tr key={r.place} className="border-b border-stone-200">
                  <td className="py-3 pr-4 align-top">
                    <a href={r.href} rel="nofollow noopener" target="_blank" className="underline">
                      {r.place}
                    </a>
                  </td>
                  <td className="py-3 pr-4 align-top">{r.heat}</td>
                  <td className="py-3 pr-4 align-top">{r.cooking}</td>
                  <td className="py-3 align-top">{r.book}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          For a first winter trip, choose electric heat and a yurt you can drive to. Turn a dial, make the
          beds, and go play. Save the wood stove for a second trip or for a family that already runs one at
          home. Leave an unheated yurt for late spring through early fall, or treat it like a tent night
          and pack for the forecast low.
        </p>
        <p>
          Do not count on bringing your own heater. Massachusetts says the electricity in its yurts cannot
          run one, and a fuel-burning camp heater does not belong inside. Our{' '}
          <Link href="/guides/tent-heater-safety">tent heater safety guide</Link> explains why.
        </p>

        <h2>Drive-up or ski-in</h2>
        <p>
          Some yurts are a few steps from the car. Others are a trip in themselves. Idaho&apos;s{' '}
          <Source href="https://parksandrecreation.idaho.gov/?p=3336">backcountry yurts</Source> sleep six
          and can be booked nine months out, and the park&apos;s{' '}
          <Source href="https://parksandrecreation.idaho.gov/wp-content/uploads/What-to-Pack-Winter-1.0-002.pdf">
            winter packing list
          </Source>{' '}
          includes a trail map, one propane canister for each day, and a tarp to use as an emergency
          shelter. That is a real winter outing, not a first one.
        </p>
        <p>Before you book, ask the park three questions:</p>
        <ul>
          <li>How far is it from the parking spot to the door, and is the road plowed?</li>
          <li>Where are the nearest toilet and drinking water, and are they open on our dates?</li>
          <li>Is firewood supplied, for sale, or something we need to buy nearby?</li>
        </ul>

        <h2>Wood stove rules for kids</h2>
        <p>
          A wood stove is the best part of a winter yurt and the one real hazard in it. It sits in the same
          room where kids are wrestling and changing clothes, and the metal stays hot well after the flames
          are gone. Set the rules before the first match.
        </p>
        <ul>
          <li>
            <strong>Mark a no-go zone.</strong>{' '}
            <Source href="https://www.nationwidechildrens.org/family-resources-education/700childrens/2023/10/fireplace-safety">
              Nationwide Children&apos;s Hospital
            </Source>{' '}
            suggests a multi-panel safety gate around a fireplace, or a rug that marks the safe spot in a
            vacation rental. The same idea works here. With a toddler, bring the gate or pick electric heat.
          </li>
          <li>
            <strong>Keep everything three feet back.</strong> The{' '}
            <Source href="https://www.usfa.fema.gov/downloads/pdf/publications/fireplace_woodstove_safety_card.pdf">
              U.S. Fire Administration
            </Source>{' '}
            says anything that can burn stays at least 3 feet from the stove. That includes mittens, socks,
            and sleeping bags on the nearest bunk.
          </li>
          <li>
            <strong>Keep the stove door closed</strong> unless an adult is adding wood, and give one adult
            that job.
          </li>
          <li>
            <strong>Pack beds for a cold stove.</strong> The Fire Administration advises putting the fire
            out before you go to sleep. Follow the instructions posted in the yurt, and bring bags warm
            enough that nobody depends on the fire at 3 a.m.
          </li>
          <li>
            <strong>Leave the ashes alone</strong> unless the park tells you what to do with them. They can
            hold live coals.
          </li>
        </ul>
        <p>
          Wood, propane, and charcoal all make carbon monoxide when they burn. The{' '}
          <Source href="https://cpsc.gov/safety-education/safety-guides/carbon-monoxide/carbon-monoxide-fact-sheet">
            Consumer Product Safety Commission
          </Source>{' '}
          lists headache, fatigue, shortness of breath, nausea, and dizziness as early signs, which are easy
          to mistake for a long day outside. Bring a{' '}
          <AmazonLink productId="kidde-portable-co-alarm">battery carbon monoxide alarm</AmazonLink> for any
          yurt with a stove or gas heater. If it sounds, get everyone outside and call 911.
        </p>

        <h2>What to pack for a yurt</h2>
        <p>
          Leave the tent, stakes, and sleeping pads at home. Bring most of the rest of your camping kit,
          because the yurt replaces your tent and not your kitchen.
        </p>
        <ul>
          <li>
            <strong>Bedding for every person.</strong> Mattresses are provided and linens usually are not. A
            fitted twin sheet and the sleeping bags you own are enough in a heated yurt. For an unheated
            one, bring a warmer bag such as a{' '}
            <AmazonLink productId="teton-trailhead-20">20°F-rated bag</AmazonLink>, or choose a warmer
            night.
          </li>
          <li>
            <strong>Lights that do not need an outlet.</strong> A{' '}
            <AmazonLink productId="everbrite-headlamp-5-pack">headlamp for each person</AmazonLink> for the
            bathroom walk, and a{' '}
            <AmazonLink productId="luminaid-packlite-max">solar lantern</AmazonLink> for the table.
          </li>
          <li>
            <strong>Water jugs.</strong> Few yurts have a tap. Fill a couple of{' '}
            <AmazonLink productId="reliance-aqua-tainer-7gal-2pack">5-gallon jugs</AmazonLink> at home in
            case the campground spigots are off for winter.
          </li>
          <li>
            <strong>An outdoor kitchen.</strong> A{' '}
            <AmazonLink productId="stove-2-burner">two-burner stove</AmazonLink> on the picnic table, pots,
            dishes, and a dish tub. Our{' '}
            <Link href="/guides/cold-weather-camping-meals">cold-weather camping meals</Link> keep the
            standing-around time short.
          </li>
          <li>
            <strong>Indoor shoes and a boot tray.</strong> One room gets muddy fast. Slippers, an old towel by
            the door, and a small broom make checkout easier too.
          </li>
          <li>
            <strong>Something for the dark hours.</strong> A{' '}
            <AmazonLink productId="family-trivia-cards">trivia game</AmazonLink>, a few books, and a deck of
            cards go a long way when the sun sets at five.
          </li>
        </ul>
        <p>
          For clothing counts per kid, use the{' '}
          <Link href="/guides/winter-camping-packing-list">winter camping packing list</Link>.
        </p>

        <h2>How to get a good first night</h2>
        <ul>
          <li>
            <strong>Arrive in daylight.</strong> Get the heat going and beds made before dinner. A cold yurt
            takes time to warm up.
          </li>
          <li>
            <strong>Walk the bathroom route once before dark.</strong> It makes the 2 a.m. trip much less of
            an event. See <Link href="/guides/nighttime-bathroom-trips-camping-with-kids">nighttime bathroom trips</Link>.
          </li>
          <li>
            <strong>Give the top bunk to an older child.</strong> The{' '}
            <Source href="https://www.healthychildren.org/English/healthy-living/sleep/Pages/Bunk-Beds-Safety-Information-for-Parents.aspx">
              American Academy of Pediatrics
            </Source>{' '}
            says children under 6 should not sleep up there.
          </li>
          <li>
            <strong>Put the earliest sleeper farthest from the door.</strong> There are no other rooms, so
            the grown-ups&apos; evening happens at the campfire or in whispers.
          </li>
          <li>
            <strong>Stay two nights if you can.</strong> The second is always easier, and some parks require
            it. Colorado has a two-night minimum on all yurts.
          </li>
        </ul>

        <h2>Cost, pets, and booking</h2>
        <p>
          Yurts cost more than a tent site and often less than a full cabin. Minnesota charges $80 a night
          plus tax. Oregon&apos;s{' '}
          <Source href="https://stateparks.oregon.gov/index.cfm?do=reserve.rates">2026 rates</Source> for a
          standard yurt run $73 to $82 for residents and $91 to $103 for visitors from out of state, and go up
          about 5% on May 1, 2027 (more in our <Link href="/guides/camping-in-oregon-for-beginners">Oregon guide</Link>). Utah&apos;s{' '}
          <Source href="https://stateparks.utah.gov/?p=23856">Dead Horse Point yurts</Source> are $150, with a
          $100 rate for part of the winter.
        </p>
        <p>
          Check the pet rule early. Oregon has pet-friendly yurts for a little more, while North Dakota and
          Massachusetts do not allow pets in theirs at all.
        </p>
        <p>
          Parks tend to have only a few yurts each, so weekends go quickly. Find your state&apos;s booking
          window, count back from the weekend you want, and book that morning. If you missed it, look at
          Sunday through Thursday nights and check again for cancellations. A January search is also a good
          time to catch spring: a six-month window already reaches into early summer.
        </p>
        <p>
          Still deciding how cold is too cold? Start with{' '}
          <Link href="/guides/winter-camping-for-beginners">winter camping for beginners</Link>.
        </p>

        <h2>Frequently asked</h2>
        {FAQ.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </GuidePage>
      <GuidePrintablesBlock guideSlug="yurt-camping-with-kids" />
      <GuideGearShelf guideSlug="yurt-camping-with-kids" heading="What to bring to a yurt" />
      <GuideArticleCTA />
      <RelatedGuides currentSlug="yurt-camping-with-kids" />
    </>
  )
}
