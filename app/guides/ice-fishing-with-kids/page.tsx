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

const SLUG = '/guides/ice-fishing-with-kids'
const TITLE = 'Ice Fishing With Kids'
const META_TITLE = 'Ice Fishing With Kids: First Trip Guide'
const DESCRIPTION =
  'Ice fishing with kids: how thick the ice should be, 2027 free fishing dates, simple gear to borrow or bring, and how to keep a first trip short and warm.'
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1702086465743-a7d4b6502067?w=1400&auto=format&fit=crop&q=80'

const FAQ = [
  {
    q: 'How thick should ice be before kids walk on it?',
    a: 'The Minnesota DNR lists 4 inches of new, clear ice as the minimum for one person on foot, and says to double that for white ice. Treat it as a floor, not a goal. Thickness can change by a foot or more within a short distance, so an adult should measure along the whole route before any child steps out. No ice is ever 100 percent safe.',
  },
  {
    q: 'Do kids need a fishing license to ice fish?',
    a: 'Often not. Wisconsin lets anyone 15 or younger fish without a license all year, and New York does not require one under 16. Adults usually do need one outside of free fishing days. The age cutoff differs by state, so check your state fish and wildlife agency before you go.',
  },
  {
    q: 'How long should a first ice fishing trip be?',
    a: 'Plan on about two hours at most for younger kids, which is the advice the Wisconsin DNR shares from a family that ice fishes with theirs. Leave while everyone is still having fun, even if the fish are biting, and go sooner if anyone is wet, numb, or shivering.',
  },
  {
    q: 'Can you use a heater in an ice fishing shelter with kids?',
    a: 'Skip it on a first trip. Fuel-burning heaters make carbon monoxide, and its early symptoms feel like the flu. If you do use a shelter with a heater, the Minnesota DNR says to use one rated for indoor use, keep a vent open near the floor and another near the top, and run a carbon monoxide detector. Warming up in the car or a lodge is simpler.',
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

const FREE_DAYS = [
  {
    place: 'Minnesota',
    href: 'https://www.dnr.state.mn.us/minnaqua/icefishing/index.html',
    dates: 'January 16 to 18',
    note: 'Residents fish free when they bring a child 15 or younger.',
  },
  {
    place: 'Wisconsin',
    href: 'https://thefishingwire.com/wisconsins-winter-free-fishing-weekend-set-for-jan-16-17/',
    dates: 'January 16 and 17',
    note: 'Residents and visitors. Some trout waters stay closed or have extra rules.',
  },
  {
    place: 'New Hampshire',
    href: 'https://nhfishgame.com/2026/12/18/free-fishing-day-in-new-hampshire-is-january-16-2027/',
    dates: 'January 16',
    note: 'Anyone, except people fishing in a tournament.',
  },
  {
    place: 'New York',
    href: 'https://dec.ny.gov/things-to-do/freshwater-fishing/learn-to-fish',
    dates: 'February 13 and 14',
    note: 'Residents and visitors.',
  },
  {
    place: 'Michigan',
    href: 'https://www.michigan.gov/dnr/things-to-do/fishing/free-fishing-weekend',
    dates: 'Presidents Day weekend, Saturday and Sunday',
    note: 'That works out to February 13 and 14. The state page still showed 2026 dates when we checked, so confirm.',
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
        slug="ice-fishing-with-kids"
        eyebrow="Winter fun"
        title="Ice Fishing With Kids"
        lede="A bucket to sit on, a hole in the ice, and a flag that might pop up any second. Here is how to judge the ice, find a free day to try it, and head home before anyone is cold."
        dateModified="2026-12-31"
        heroImage={{
          src: HERO_IMAGE,
          alt: 'A person in a yellow jacket sits on a stool holding a short rod on a frozen lake, with a hand auger standing in the ice',
        }}
      >
        <QuickAnswer
          tldr="Go to a hosted clinic or a free fishing weekend first. Have an adult measure at least 4 inches of clear ice along the whole route, put a life jacket on every child, bring two simple rigs, and stop at about two hours."
          summary="Ice fishing with kids goes best as a short, close-to-shore outing on ice an adult has measured. The Minnesota DNR lists 4 inches of new, clear ice as the minimum for one person on foot and says to double that for white ice, while warning that no ice is 100 percent safe. For a first try, look for a state clinic or a free fishing weekend, when gear may be available to borrow and someone local knows the lake. Put every child in a life jacket, carry ice picks and a rope, and stay away from inlets, outlets, bridges, and docks. Bring a short rod for panfish, a tip-up if your state allows it, and small live bait. Pack dry mittens, hot drinks, and snacks, and plan on about two hours. Leave while the kids are still having fun."
        />

        <h2>Start with the ice, not the fish</h2>
        <p>
          The{' '}
          <Source href="https://www.dnr.state.mn.us/safety/ice/">Minnesota DNR</Source> puts it plainly:
          there is no such thing as 100 percent safe ice. State agencies generally do not measure lakes for
          you. If you are not sure, stay on shore and do something else. The lake will be there next week.
        </p>
        <ul>
          <li>
            <strong>Four inches is the floor.</strong> The DNR&apos;s{' '}
            <Source href="https://www.dnr.state.mn.us/safety/ice/thickness.html">thickness guidelines</Source>{' '}
            start at 4 inches of new, clear ice for one person on foot. A family standing together with gear
            is more than one person, so look for more ice than that and spread out.
          </li>
          <li>
            <strong>Double it for white ice.</strong> White ice forms when snow melts and refreezes, and it
            is only about half as strong as clear ice.
          </li>
          <li>
            <strong>Measure as you go.</strong>{' '}
            <Source href="https://www.dnr.state.mn.us/safety/ice/check-ice-thickness.html">
              Make a hole with a chisel, auger, or drill
            </Source>
            , hook a tape measure under the bottom edge, and read it. An adult does this from shore outward,
            again and again, while the kids wait on land. Thickness can vary{' '}
            <Source href="https://files.dnr.state.mn.us/education_safety/safety/ice/enf-0017-2026-dangerthinice-english-a11ys.pdf">
              a foot or more within a short distance
            </Source>
            .
          </li>
          <li>
            <strong>Avoid moving water.</strong> Current thins ice near inlets, outlets, narrow spots,
            bridges, and culverts.
          </li>
          <li>
            <strong>Ask someone local that morning.</strong> The{' '}
            <Source href="https://dnr.wisconsin.gov/topic/outdoorrecreation/activities/icesafety.html">
              Wisconsin DNR
            </Source>{' '}
            says bait shops, clubs, and resorts often have the most current reports. Other people on the lake
            are not proof that it is safe.
          </li>
        </ul>
        <p>
          Have one rule for kids that never changes: nobody steps on any frozen lake, pond, or river unless a
          grown-up is with them and has checked it.
        </p>

        <h2>Safety gear that goes on before anyone steps out</h2>
        <ul>
          <li>
            <strong>A life jacket for everyone.</strong> The DNR says to{' '}
            <Source href="https://www.dnr.state.mn.us/news/2026/12/17/ice-begins-form-minnesota-dnr-urges-extreme-caution">
              always wear one on the ice
            </Source>{' '}
            unless you are inside a vehicle. Your summer vests work. For a smaller child, a{' '}
            <AmazonLink productId="stearns-kids-life-vest-30-50">30 to 50 pound kids vest</AmazonLink> needs to
            buckle properly over the coat, so try it on at home.
          </li>
          <li>
            <strong>Ice picks within reach.</strong>{' '}
            <AmazonLink productId="frabill-retractable-ice-picks">Retractable ice picks</AmazonLink> give an
            adult something to grip wet ice with. Wear them. They do nothing at the bottom of a sled.
          </li>
          <li>
            <strong>A rope and a phone.</strong> Keep the phone in a waterproof bag or case, and tell someone on
            shore where you are and when you will be back.
          </li>
        </ul>

        <h3>If someone goes through</h3>
        <p>
          Talk this over in the car. The DNR&apos;s{' '}
          <Source href="https://www.dnr.state.mn.us/safety/ice/survival.html">self-rescue steps</Source> are to
          keep your winter clothes on, turn back toward the way you came, spread your arms on the solid ice, kick
          and pull with the picks, then lie flat and roll away from the hole.
        </p>
        <p>
          If it is someone else, call 911 and keep everyone back. Do not run to the hole. Reach with a rope or a
          ladder from safe footing, or throw something that floats. Anyone who has been in the water needs dry
          clothes, warmth, and medical advice. Read the{' '}
          <Link href="/guides/hypothermia-and-frostbite-in-kids">hypothermia and frostbite guide</Link> before the
          trip so you know the signs.
        </p>

        <h2>Try it on a free fishing weekend</h2>
        <p>
          Several cold-weather states drop the license requirement for a day or a weekend each winter. These are
          the 2027 dates we could find in December 2026. Size limits, bag limits, and closed waters still apply.
        </p>
        <div className="not-prose my-8 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-stone-300">
                <th className="text-left py-2 pr-4 font-semibold text-stone-900">State</th>
                <th className="text-left py-2 pr-4 font-semibold text-stone-900">2027 dates</th>
                <th className="text-left py-2 font-semibold text-stone-900">Good to know</th>
              </tr>
            </thead>
            <tbody className="text-stone-700">
              {FREE_DAYS.map((r) => (
                <tr key={r.place} className="border-b border-stone-200">
                  <td className="py-3 pr-4 align-top">
                    <a href={r.href} rel="nofollow noopener" target="_blank" className="underline">
                      {r.place}
                    </a>
                  </td>
                  <td className="py-3 pr-4 align-top">{r.dates}</td>
                  <td className="py-3 align-top">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          A free date says nothing about the ice. If it has been warm, skip the lake. The January dates line up
          with <Link href="/guides/mlk-day-weekend-camping">MLK Day weekend</Link>, so a heated cabin nearby makes
          an easy base.
        </p>
        <p>
          Hosted events are the gentlest way in. Wisconsin has 50 tackle loaner sites, some with ice
          fishing equipment, and clubs and parks run clinics around the free weekend. Michigan state parks hold
          events such as the{' '}
          <Source href="https://www.michigan.gov/dnr/things-to-do/calendar/2027/02/06/mitchell-state-park-hard-water-school">
            Hard Water School
          </Source>{' '}
          at Mitchell State Park on February 6 and 7, which costs $35 with bait included and requires a license.
        </p>

        <h2>The simple gear list</h2>
        <p>
          Borrow before you buy. If your family likes it, the list is short.
        </p>
        <ul>
          <li>
            <strong>Something to make a hole.</strong> A hand auger is enough. Iowa&apos;s DNR says to keep holes{' '}
            <Source href="https://www.iowadnr.gov/things-do/fishing/fishing-tips-safety/ice-fishing">
              no larger than 10 inches
            </Source>
            , and smaller is better around small boots. An adult does the drilling.
          </li>
          <li>
            <strong>A skimmer.</strong> This slotted ladle clears slush from the hole, and it is the best job to
            give a kid.
          </li>
          <li>
            <strong>A short rod.</strong> Ice rods are often only 18 to 24 inches long. Minnesota suggests 2 to 4
            pound clear line for panfish.
          </li>
          <li>
            <strong>A tip-up.</strong> It sits over the hole and pops up a flag when a fish takes the bait, so
            kids can play until something happens. The{' '}
            <Source href="https://dnr.wisconsin.gov/topic/Fishing/icefishing/IcefishKids.html">
              Wisconsin DNR
            </Source>{' '}
            finds this usually works better than asking them to sit and watch a hole. Check how many lines each
            person may use in your state.
          </li>
          <li>
            <strong>Small live bait.</strong> Waxworms for sunfish and small minnows for crappie are standard
            starters. Buy them at the shop where you ask about the ice.
          </li>
          <li>
            <strong>Buckets and a sled.</strong> A five-gallon bucket carries the gear and becomes a seat. The
            sled hauls everything, including a tired child.
          </li>
        </ul>

        <h2>How to catch the first fish</h2>
        <ol>
          <li>
            <strong>Pick panfish.</strong> Iowa calls bluegill the easiest and most often caught fish of the
            winter. Small fish that bite beat big fish that do not.
          </li>
          <li>
            <strong>Go early or late in the day.</strong> Fish are most active from dawn to mid-morning and from
            late afternoon to sundown. With kids, choose the morning, so you are off the ice well before dark.
          </li>
          <li>
            <strong>Start near the bottom.</strong>{' '}
            <Source href="https://www.takemefishing.org/ice-fishing/ice-fishing-basics/get-started-ice-fishing/">
              Take Me Fishing
            </Source>{' '}
            suggests letting the bait reach the bottom, then reeling up a foot or two.
          </li>
          <li>
            <strong>Watch closely.</strong> Winter bites are very light. A small twitch of the rod tip counts.
          </li>
          <li>
            <strong>Settle turns before the first flag.</strong> Flip a coin, and let the next child go once the
            first has caught something.
          </li>
        </ol>
        <p>
          The knot, the hook safety, and the release steps are the same as in summer. Our{' '}
          <Link href="/guides/fishing-with-kids-at-camp">guide to fishing with kids at camp</Link> covers them.
        </p>

        <h2>Keep them warm, then leave early</h2>
        <p>
          Kids on the ice kneel in slush and put their hands in the water. Plan for wet clothes from the start.
        </p>
        <ul>
          <li>
            <strong>Dress in layers with no cotton.</strong> Start with a{' '}
            <AmazonLink productId="vicherub-kids-thermal-set">wicking base layer</AmazonLink>, add fleece, and
            finish with a windproof shell and waterproof pants. The{' '}
            <Link href="/guides/how-to-dress-kids-for-cold-weather-camping">cold-weather clothing guide</Link> has
            the full system.
          </li>
          <li>
            <strong>Bring spare mittens.</strong>{' '}
            <AmazonLink productId="wildbreakers-kids-mittens">Waterproof mittens</AmazonLink> are warmer than
            gloves, and the first pair will get soaked.
          </li>
          <li>
            <strong>Pack heat.</strong> A{' '}
            <AmazonLink productId="thermos-stainless-king-40oz">thermos of hot chocolate</AmazonLink>, more snacks
            than seems reasonable, and{' '}
            <AmazonLink productId="hothands-hand-warmers-bulk">hand warmers</AmazonLink> kept inside mittens or
            pockets, never against bare skin.
          </li>
          <li>
            <strong>Do not forget sun protection.</strong> Snow and ice reflect sunlight, so bring sunscreen and
            sunglasses.
          </li>
          <li>
            <strong>Check fingers and toes.</strong> Ask kids to wiggle them every so often. Numbness or heavy
            shivering means the trip is over.
          </li>
        </ul>
        <p>
          The Wisconsin family behind that state&apos;s advice says about two hours is enough for younger kids,
          even when the fish are still biting. Warm up in the car or a lodge. Fuel-burning heaters in a closed
          shelter have caused{' '}
          <Source href="https://dnr.state.mn.us/safety/ice/carbon-monoxide-poisoning-ice-shelters.html">
            carbon monoxide poisoning
          </Source>
          , so leave that setup for people who know it well.
        </p>
        <p>
          Mark every hole you drill, remind kids to walk instead of run, and take all your line, bait
          containers, and trash home. If the ice turns out to be wrong for it, our{' '}
          <Link href="/guides/winter-camping-activities-for-kids">winter activities for kids</Link> all work from
          shore.
        </p>
        <p>
          Want to see it first? MassWildlife has a free{' '}
          <Source href="https://www.mass.gov/info-details/ice-fishing-tutorial-video">
            ice fishing tutorial video
          </Source>{' '}
          that covers safe ice, clothing, jigging, and tip-ups.
        </p>

        <h2>Frequently asked</h2>
        {FAQ.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </GuidePage>
      <GuidePrintablesBlock guideSlug="ice-fishing-with-kids" />
      <GuideGearShelf guideSlug="ice-fishing-with-kids" heading="What to bring on the ice" />
      <GuideArticleCTA />
      <RelatedGuides currentSlug="ice-fishing-with-kids" />
    </>
  )
}
