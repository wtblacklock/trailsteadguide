import Link from 'next/link'
import { GuidePage } from '@/components/guide/GuidePage'
import { QuickAnswer } from '@/components/guide/QuickAnswer'
import GuideArticleCTA from '@/components/guide/GuideArticleCTA'
import RelatedGuides from '@/components/guide/RelatedGuides'
import GuideGearShelf from '@/components/guide/GuideGearShelf'
import JsonLd from '@/components/seo/JsonLd'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { pageMetadata, articleGraph, faqPageGraph, SITE_URL } from '@/lib/seo'

const SLUG = '/guides/mlk-day-weekend-camping'
const TITLE = 'MLK Day Weekend Camping With Kids'
const META_TITLE = 'MLK Day Weekend Camping With Kids'
const DESCRIPTION =
  'MLK Day weekend camping with kids: what is open in January, the cold-weather setup, a plan B cabin, and ways to turn the day off into a service project.'
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1767798426108-215be29507cc?w=1400&auto=format&fit=crop&q=80'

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
            q: 'Can you go camping on MLK Day weekend with kids?',
            a: 'Yes, but it is a January trip, so the plan has to start from the forecast low and from which campgrounds are actually open. Mild regions such as Florida, the Gulf Coast, south Texas, and the desert Southwest are good in mid-January. Up north you need a year-round campground or a heated cabin, a sleeping system rated below the forecast low, and a fallback if the weather turns.',
          },
          {
            q: 'Are campgrounds open on Martin Luther King Jr. Day weekend?',
            a: 'Many are not. Lots of seasonal campgrounds close from fall to spring, and others stay open with the water shut off and only vault toilets. State park cabins and yurts, year-round campgrounds in the South, and some national forest sites stay open. Check the official page and call the office a few days before you go, because winter closures and road conditions change quickly.',
          },
          {
            q: 'Are national parks free on MLK Day?',
            a: 'It has varied by year. The National Park Service has listed Martin Luther King Jr. Day as a fee-free day in some years and left it off in others, so do not plan around it. Check the fee-free days page on nps.gov for the current year before you go, and treat any savings as a bonus rather than the reason for the trip.',
          },
          {
            q: 'Do MLK Day weekend campsites sell out?',
            a: 'In warm regions and at popular state park cabins, often yes, because it is a three-day weekend in the middle of the best season there. Reserve the day your booking window opens. In cold regions availability is usually easy because few sites are open, so the better question is whether the site is safe and serviced, not whether it is free.',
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
        slug="mlk-day-weekend-camping"
        eyebrow="Holiday weekend"
        title="MLK Day Weekend Camping With Kids"
        lede="Martin Luther King Jr. Day makes a three-day weekend in the coldest stretch of the year. Here is how to pick a site that is open, pack for it, and use the day off well."
        heroImage={{
          src: HERO_IMAGE,
          alt: 'Families and children sledding and walking on a snowy hillside beside a bare winter forest',
        }}
      >
        <QuickAnswer
          tldr="MLK Day weekend is the first long weekend after the holidays and it lands in deep winter. Choose by forecast low, confirm what is open, and keep a cabin as plan B."
          summary="Martin Luther King Jr. Day falls on the third Monday of January, so the 2027 holiday weekend runs from Saturday, January 16 through Monday, January 18. That puts the trip in the coldest part of the year, which means the usual holiday-weekend rules change. Many campgrounds are closed or have the water off, daylight ends before 5:30 in most of the country, and overnight lows can drop far below what a three-season setup handles. Start with the forecast low at your exact campground, not the region. Pack a sleeping bag rated below it, an insulated pad for every person, dry layers, and hand warmers. Reserve a year-round site or a heated state park cabin the day booking opens. In warm regions, expect crowds. Always choose a fallback before you leave, and check closures by phone a few days ahead, since winter conditions change fast."
        />

        <h2>A holiday weekend in the coldest month</h2>
        <p>
          Most holiday weekends are the best camping weekends of their season. This one is not.
          Mid-January is the low point of the year for most of the country, and a Monday off does
          not change the weather. What it does change is your window: three days is enough for a
          real trip, including one night to test a setup and one to enjoy it.
        </p>
        <p>
          Decide first whether this is a tent weekend or a cabin weekend. If your family has not
          camped below freezing, start with{' '}
          <Link href="/guides/winter-camping-for-beginners">winter camping for beginners</Link>,
          and if the forecast is below about 20 degrees, a heated cabin is the better first
          winter trip. The same planning applies to the longer break in{' '}
          <Link href="/guides/winter-break-camping-with-kids">winter break camping with kids</Link>
          .
        </p>

        <h2>Check what is actually open</h2>
        <p>
          January is when closures bite. Many campgrounds shut for the season, and others stay open
          with water shut off, vault toilets only, and no plowing past the entrance. Look at the
          official campground page, then call the office two or three days before you leave,
          because conditions change faster than websites do. Our{' '}
          <Link href="/guides/when-do-campgrounds-close">when do campgrounds close</Link> guide
          explains how closures work, and{' '}
          <Link href="/guides/how-to-choose-a-winter-campsite">how to choose a winter campsite</Link>{' '}
          covers picking a spot once you arrive.
        </p>
        <p>
          Warm regions are the opposite problem. Florida, the Gulf Coast, south Texas, and the
          desert Southwest are in season in January, so reserve the day your window opens. The
          Presidents Day plan in{' '}
          <Link href="/guides/presidents-day-weekend-camping">
            Presidents Day weekend camping
          </Link>{' '}
          applies here too, and{' '}
          <Link href="/guides/warm-winter-camping-destinations">
            warm winter camping destinations
          </Link>{' '}
          lists where to look.
        </p>

        <h2>Plan B: the cabin</h2>
        <p>
          A holiday weekend with kids is a bad time to learn that a tent night was a mistake at 2
          a.m. Book or identify a state park cabin or yurt first, and treat the tent as the upgrade.
          Many parks keep cabins open all winter, and heated ones remove the hardest part of the
          trip. See{' '}
          <Link href="/guides/state-park-cabin-camping-with-kids">
            state park cabin camping with kids
          </Link>{' '}
          for how to read a listing and what to bring, and{' '}
          <Link href="/guides/recreation-gov-reservation-strategy">
            recreation.gov reservation strategy
          </Link>{' '}
          for how booking windows work.
        </p>

        <h2>Pack for a short, cold day</h2>
        <p>
          Light is the real constraint in mid-January. Plan to have camp set up and dinner started
          well before dark, and bring a headlamp for every person. Then build the sleep system
          from the ground up: an insulated pad under each person, a bag rated below the forecast
          low, dry base layers, and a hat. Hand warmers are for daytime and the campfire, not for sleeping bags.
          Our{' '}
          <Link href="/guides/how-to-keep-kids-warm-camping">how to keep kids warm camping</Link>{' '}
          covers the full system, and{' '}
          <Link href="/guides/sleeping-bag-temperature-ratings-explained">
            sleeping bag temperature ratings explained
          </Link>{' '}
          covers why the number on the bag is optimistic.
        </p>
        <p>
          Nothing that burns goes in the tent, including a stove in the vestibule. See{' '}
          <Link href="/guides/tent-heater-safety">tent heater safety</Link> for the carbon
          monoxide reasoning.
        </p>

        <h2>Make the day off mean something</h2>
        <p>
          Martin Luther King Jr. Day is a federal holiday that is also a national day of service,
          and a weekend outdoors is a natural fit. Many parks, forests, and land trusts host
          volunteer projects that weekend, such as trail work, invasive plant removal, and
          cleanup days. Search your state park system and local land managers a few weeks ahead,
          because sign-ups fill. A morning of volunteering followed by a hike works well with
          school-age kids, and{' '}
          <Link href="/guides/first-day-hikes-with-kids">first day hikes with kids</Link> covers
          how to keep a winter hike short and fun.
        </p>
        <p>
          For a quieter version, read about the day with your kids at the fire or in the cabin,
          then give them a small job at camp that helps others, like leaving the site cleaner than
          you found it. Check nps.gov for any fee-free days that weekend, since the list has changed
          from year to year.
        </p>

        <h2>Frequently asked</h2>
        <h3>Can you go camping on MLK Day weekend with kids?</h3>
        <p>
          Yes, if you plan from the forecast low and confirm what is open. Mild regions are good
          in January, and up north a year-round site or a heated cabin is the safer choice.
        </p>
        <h3>Are campgrounds open on Martin Luther King Jr. Day weekend?</h3>
        <p>
          Many are not. Seasonal campgrounds close, and others stay open with the water off. Cabins,
          yurts, and year-round southern campgrounds are the best bet, and a phone call a few days
          before you go settles it.
        </p>
        <h3>Are national parks free on MLK Day?</h3>
        <p>
          It has varied by year. Check the fee-free days page on nps.gov for the current year
          before you go, and do not plan the trip around it.
        </p>
        <h3>Do MLK Day weekend campsites sell out?</h3>
        <p>
          In warm regions and at popular cabins, often yes, so reserve the day your window opens.
          In cold regions availability is easy because few sites are open.
        </p>
      </GuidePage>
      <GuideGearShelf guideSlug="mlk-day-weekend-camping" heading="Gear for a January weekend" />
      <GuideArticleCTA />
      <RelatedGuides currentSlug="mlk-day-weekend-camping" />
    </>
  )
}
