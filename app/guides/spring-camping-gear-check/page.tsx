import Link from 'next/link'
import { GuidePage } from '@/components/guide/GuidePage'
import { QuickAnswer } from '@/components/guide/QuickAnswer'
import GuideArticleCTA from '@/components/guide/GuideArticleCTA'
import RelatedGuides from '@/components/guide/RelatedGuides'
import GuideGearShelf from '@/components/guide/GuideGearShelf'
import AmazonLink from '@/components/affiliate/AmazonLink'
import JsonLd from '@/components/seo/JsonLd'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { pageMetadata, articleGraph, faqPageGraph, SITE_URL } from '@/lib/seo'

const SLUG = '/guides/spring-camping-gear-check'
const TITLE = 'Spring Camping Gear Check'
const META_TITLE = 'Spring Camping Gear Check for Families'
const DESCRIPTION =
  'Get stored camping gear ready for the first trip of the year: a backyard tent pitch, stove test, sleeping bag and pad checks, and what kids have outgrown.'
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1626077414855-6dfb9286c109?w=1400&auto=format&fit=crop&q=80'

const FAQ = [
  {
    q: 'When should I check my camping gear before spring?',
    a: 'Two to three weeks before your first trip. That leaves time to dry out anything that comes out of storage damp, order a replacement part, and re-test the stove after a fix, without a last-minute scramble the night before you leave.',
  },
  {
    q: 'How do I know if my tent needs replacing?',
    a: 'Most tents do not. A broken pole section, a stuck zipper, peeling seam tape, or a fly that no longer beads water can all be fixed or treated at home. Replace the tent when the floor leaks through the fabric itself, the fly is torn in several places, or the poles are cracked in more than one spot.',
  },
  {
    q: 'Do sleeping bags lose warmth in storage?',
    a: 'They can if they spent the winter compressed in a stuff sack. Pull the bag out, shake it, and let it loft for a day. If it stays flat and thin in spots after that, it has lost some of its rating and kids will feel it first on a cold spring night.',
  },
  {
    q: 'Does propane go bad over the winter?',
    a: 'No. Propane does not expire, but canisters and hoses can. Check the canister for rust and dents, check the stove hose and O-ring for cracks, and light the stove once at home before the trip.',
  },
]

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
      <JsonLd data={faqPageGraph(FAQ)} />
      <Breadcrumbs
        items={[
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Guides', url: `${SITE_URL}/guides` },
          { name: TITLE, url: `${SITE_URL}${SLUG}` },
        ]}
      />
      <GuidePage
        slug="spring-camping-gear-check"
        eyebrow="Season opener"
        title="Spring Camping Gear Check"
        lede="An afternoon in the backyard before the first trip of the year catches the leaky seam, the dead headlamp, and the sleeping bag your kid outgrew, while there is still time to fix them."
        dateModified="2026-12-19"
        heroImage={{
          src: HERO_IMAGE,
          alt: 'A white dome tent pitched on green grass beside a lake on a clear day',
        }}
      >
        <QuickAnswer
          tldr="Two to three weeks before the first trip, pitch the tent in the yard, light the stove, loft the sleeping bags, inflate the pads overnight, and swap batteries. Most gear just needs drying, cleaning, or a small fix."
          summary="Gear that sat in a garage or closet all winter usually comes out fine, but the problems it does have only show up when you use it: a seam that drips, a pad with a slow leak, a stove that will not light, headlamps with dead batteries, and kids who grew out of their sleeping bags. A backyard check two to three weeks before the first spring trip finds all of these while you still have time to dry, patch, re-treat, or replace the one thing that actually needs it. Do not replace gear that works; most of what you find is a fix, not a purchase."
        />

        <h2>Pitch the tent in the yard first</h2>
        <p>
          The tent is the item most likely to have a problem you cannot fix at the campsite. Set it up
          completely, fly and stakes included, on a dry afternoon.
        </p>
        <ul>
          <li>
            <strong>Smell and look inside.</strong> A musty smell or black spots mean it went into storage
            damp. Wipe the spots, leave it pitched in the sun for a day, and it is usually fine.
          </li>
          <li>
            <strong>Run every zipper.</strong> A sticky zipper often just needs a clean with warm water and
            an old toothbrush. One that separates behind the slider needs the slider squeezed or replaced.
          </li>
          <li>
            <strong>Check the poles.</strong> Look for cracks at the ends of each section and make sure the
            shock cord still pulls the sections together.
          </li>
          <li>
            <strong>Hose it down.</strong> Spray the fly for a couple of minutes and look inside for drips
            along the seams. If water soaks into the fly instead of beading, it needs re-treating. Our{' '}
            <Link href="/guides/how-to-waterproof-a-tent">how to waterproof a tent</Link> guide covers
            sealing seams and re-proofing; a spray like{' '}
            <AmazonLink productId="nikwax-tent-gear-solarproof">Nikwax Tent and Gear SolarProof</AmazonLink>{' '}
            handles the fly.
          </li>
          <li>
            <strong>Count the stakes.</strong> Bent and missing stakes are the most common gap. The thin
            ones that came with the tent bend in spring mud; a set of{' '}
            <AmazonLink productId="eurmax-galvanized-tent-stakes">heavier galvanized stakes</AmazonLink>{' '}
            holds better.
          </li>
        </ul>

        <h2>Loft the sleeping bags and test the pads</h2>
        <p>
          Spring nights are colder than most first-time campers expect, so the sleep system matters more
          now than in July.
        </p>
        <ul>
          <li>
            <strong>Shake out each bag and let it loft for a day.</strong> A bag that spent the winter in its
            stuff sack needs time to recover. Thin, flat spots that stay flat mean lost warmth. If a bag
            smells or looks grimy, our{' '}
            <Link href="/guides/how-to-wash-a-sleeping-bag">how to wash a sleeping bag</Link> guide walks
            through it.
          </li>
          <li>
            <strong>Have each kid lie in their bag.</strong> If their feet are pressed against the end, or
            they cannot pull the hood up, they have outgrown it. That is the one sleep purchase that is
            hard to avoid; our{' '}
            <Link href="/guides/best-camping-sleeping-bag-for-kids">kids sleeping bag guide</Link> covers
            sizing and temperature ratings.
          </li>
          <li>
            <strong>Inflate every pad and leave it overnight.</strong> A pad that is soft by morning has a
            slow leak. Find it with soapy water and patch it before the trip, not at 2 a.m. in the tent.
            For cold spring ground, the{' '}
            <Link href="/guides/sleeping-pad-r-value-explained">R-value guide</Link> explains why a pad
            matters more than the bag.
          </li>
        </ul>

        <h2>Light the stove and check the kitchen bin</h2>
        <ul>
          <li>
            <strong>Light the stove at home.</strong> Connect a canister, check the hose and the O-ring for
            cracks, and run each burner for a minute. Propane does not go bad, but rusty or dented
            canisters should be retired at a propane exchange.
          </li>
          <li>
            <strong>Open the cooler.</strong> A cooler stored closed often smells. Wash it with warm water
            and a little baking soda, and leave it open to dry. Check that the drain plug is still there.
          </li>
          <li>
            <strong>Refill the consumables.</strong> Matches, lighter, dish soap, foil, trash bags, paper
            towels. These run out quietly at the end of a season and nobody notices until camp.
          </li>
        </ul>

        <h2>Batteries, lights, and the first aid kit</h2>
        <ul>
          <li>
            <strong>Turn on every headlamp and lantern.</strong> Swap batteries that are weak, and take
            alkaline batteries out of anything you store long term so they cannot leak. If you are short a
            light for each kid, a{' '}
            <AmazonLink productId="everbrite-headlamp-5-pack">multi-pack of simple headlamps</AmazonLink>{' '}
            is cheaper than buying them one at a time.
          </li>
          <li>
            <strong>Charge the power bank and test the cables.</strong>
          </li>
          <li>
            <strong>Go through the first aid kit.</strong> Throw out expired medicine, refill the bandages
            you used last year, and add allergy medicine and tick tweezers now that spring bugs are coming.
            Our <Link href="/guides/ticks-and-lyme-disease-in-kids">ticks and kids guide</Link> covers the
            tick check.
          </li>
        </ul>

        <h2>What not to buy</h2>
        <p>
          A gear check is not a shopping trip. If the tent pitches, stays dry under the hose, and every
          zipper works, it is ready, no matter how old it is. The same goes for a stove that lights and a
          cooler that holds ice. Spend money only on what failed the check or what a growing kid no longer
          fits. Borrowing from a friend for one trip is often the right answer for anything you are unsure
          about.
        </p>
        <p>
          Once everything passes, the{' '}
          <Link href="/guides/spring-camping-for-beginners">spring camping for beginners</Link> guide
          covers what to expect on the trip itself: mud, big temperature swings, and campgrounds that are
          still opening for the season. When it is time to pack, the{' '}
          <Link href="/guides/weekend-camping-packing-list">weekend camping packing list</Link> has the
          full list, and at the end of the season{' '}
          <Link href="/guides/how-to-store-camping-gear">how to store camping gear</Link> keeps it in
          shape for next spring.
        </p>

        <h2>Frequently asked</h2>
        {FAQ.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </GuidePage>
      <GuideGearShelf guideSlug="spring-camping-gear-check" heading="Common replacements after a gear check" />
      <GuideArticleCTA />
      <RelatedGuides currentSlug="spring-camping-gear-check" />
    </>
  )
}
