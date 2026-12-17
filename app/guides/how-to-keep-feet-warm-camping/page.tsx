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

const SLUG = '/guides/how-to-keep-feet-warm-camping'
const TITLE = 'How to Keep Feet Warm Camping'
// SEO-optimized <title>; H1/headline keep TITLE.
const META_TITLE = 'How to Keep Feet Warm Camping'
const DESCRIPTION =
  'How to keep feet warm camping: dry wool socks, loose boots, a sleep-only pair, a hot bottle, and evening habits that stop cold feet for adults and kids.'
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1687308115876-bbe40bb95ee6?w=1400&auto=format&fit=crop&q=80'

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
            q: 'Why are my feet always cold when camping?',
            a: 'Feet are far from the core, have little muscle to make heat, and sit on the coldest surface. The usual causes are damp socks, boots laced so tight they cut circulation, standing on frozen ground in thin soles, and a sleeping pad with too little insulation. Fix moisture and ground contact first, then add warmth.',
          },
          {
            q: 'What socks are best for cold-weather camping?',
            a: 'Mid-weight merino wool or a wool and synthetic blend. Wool keeps insulating when damp, and cotton does the opposite. Pack at least two pairs per person for each day, plus a separate clean pair kept dry just for sleeping. One medium pair fits better than two thick pairs, which can squeeze the foot and make it colder.',
          },
          {
            q: 'Should I sleep with socks on in a tent?',
            a: 'Yes, but only dry ones that you did not wear all day, and not so tight they leave marks. Tight socks restrict blood flow. A loose, clean wool pair plus a hot water bottle near the feet is the reliable combination. If your feet are already cold when you get in, warm them with movement before zipping up.',
          },
          {
            q: 'How do I warm up a child\'s cold feet at camp?',
            a: 'Get them out of wet shoes and socks, put on dry wool socks, and wrap the feet in a blanket or sleeping bag near a safe fire or in the car with the heat on. Warm them gradually, never with direct heat. Numb, pale, or waxy feet, or a child who cannot stop shivering, need a medical check.',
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
        slug="how-to-keep-feet-warm-camping"
        eyebrow="Cold feet"
        title={TITLE}
        lede="Cold feet end more winter camping trips than cold air does. The fix is rarely thicker socks. It is dry feet, loose footwear, insulation from the ground, and a few habits you can start tonight."
        heroImage={{
          src: HERO_IMAGE,
          alt: 'A campfire glowing orange among spruce trees under a starry night sky above snow',
        }}
        dateModified="2026-12-10"
      >
        <QuickAnswer
          tldr="Keep feet dry, wear one pair of mid-weight wool socks in loose boots, insulate from the ground, and keep a separate dry pair just for sleeping."
          summary="Warm feet come from keeping them dry and uncompressed, not from piling on layers. Wear mid-weight merino wool or a wool blend, never cotton, and change into a fresh pair the moment socks feel damp. Choose boots with room to wiggle your toes, because tight footwear cuts circulation and makes feet colder. Stand on a foam pad or a log instead of bare frozen ground around camp. For sleeping, keep one clean, loose wool pair that you never wear during the day, tuck a hot water bottle by your feet, and use a sleeping pad rated R 4 or higher so the ground does not drain heat. Before bed, move around to warm up. For kids, check their toes every couple of hours, and treat numb, pale, or waxy skin as a warning sign that needs warming up indoors."
        />

        <h2>Why feet get cold first</h2>
        <p>
          Your body protects its core by narrowing the blood vessels to your hands and feet when it
          is cold. Feet also have little muscle to generate heat and spend the day pressed against
          frozen ground. Moisture makes it worse, because damp socks pull heat away much faster
          than dry ones. Fix the moisture and the ground contact first. Extra warmth only helps
          once those two are under control.
        </p>

        <h2>Pick the right socks</h2>
        <p>
          Choose mid-weight merino wool or a wool and synthetic blend. Wool keeps insulating when
          it gets damp, while cotton soaks up sweat and holds it against the skin. A single medium
          pair that fits well beats two thick pairs squeezed into one boot, since compressed
          insulation stops working and tight boots slow blood flow.
        </p>
        <ul>
          <li>Pack at least two day pairs per person for every day of the trip.</li>
          <li>Pack one extra clean pair that stays dry in a zip bag, used only for sleeping.</li>
          <li>Change socks the moment they feel damp, even at midday. Do not wait for bedtime.</li>
          <li>Hang wet pairs inside your jacket or on a line near, but not in, the fire.</li>
        </ul>

        <h2>Give your feet room</h2>
        <p>
          Boots that fit snugly in the store can be too tight once you add winter socks. You
          should be able to wiggle your toes freely. Loosen the laces at the toes, and size up
          for kids rather than doubling their socks. Skip foot-hugging rubber boots for long stays
          unless they are insulated, since they trap sweat. For deeper snow, our guide to{' '}
          <Link href="/guides/how-to-dress-kids-for-cold-weather-camping">
            how to dress kids for cold-weather camping
          </Link>{' '}
          covers boots, layers, and how often to swap socks.
        </p>

        <h2>Stay off the cold ground at camp</h2>
        <p>
          Standing still on frozen ground drains heat through the soles. Set a closed-cell foam
          pad like the{' '}
          <AmazonLink productId="therm-a-rest-z-lite-sol">Therm-a-Rest Z Lite Sol</AmazonLink> by
          the fire or the kitchen to stand and sit on, and take your boots off the ground at
          night. A tent with a vestibule such as the{' '}
          <AmazonLink productId="kelty-wireless-6">Kelty Wireless 6</AmazonLink> gives you a
          sheltered place to keep boots from filling with snow. Put boots in a plastic bag
          overnight or inside the tent so the liners do not freeze solid.
        </p>

        <h2>Use warmers and a hot bottle the right way</h2>
        <p>
          Air-activated warmers such as{' '}
          <AmazonLink productId="hothands-hand-warmers-bulk">HotHands</AmazonLink> work well in
          the outside of your sock layer or on top of your toes, never directly against bare skin.
          They need some oxygen, so do not cram them into a tight boot. For the night, fill a
          leakproof bottle like the{' '}
          <AmazonLink productId="thermos-stainless-king-40oz">THERMOS Stainless King</AmazonLink>{' '}
          with hot (not boiling) water and tuck it in a sock by your feet inside the bag.
        </p>

        <h2>The routine before bed</h2>
        <ol>
          <li>Warm your feet while it is still easy: do a minute of jumping jacks or a brisk walk.</li>
          <li>Change into the clean, dry sleep socks. Leave the day socks outside the bag.</li>
          <li>Drink water and use the bathroom so you do not have to get up and chill.</li>
          <li>Get in, zip up, and put the hot bottle at your feet.</li>
          <li>Slide tomorrow&apos;s socks into the bag so they are warm in the morning.</li>
        </ol>
        <p>
          The pad matters as much as the socks. If your feet are cold only at night, read{' '}
          <Link href="/guides/sleeping-pad-r-value-explained">sleeping pad R-values explained</Link>{' '}
          and our full guide to{' '}
          <Link href="/guides/how-to-stay-warm-in-a-tent-at-night">staying warm in a tent at night</Link>.
        </p>

        <h2>Warning signs to take seriously</h2>
        <p>
          Cold, tingling feet that warm up with movement are normal. Feet that go numb, look
          pale or waxy, or feel hard are a different story, and may be early frostbite. Kids
          often do not say anything, so check their toes at snack time and at bedtime. Get them
          indoors or into a warm car, warm them gradually, and read{' '}
          <Link href="/guides/hypothermia-and-frostbite-in-kids">hypothermia and frostbite in kids</Link>.
          Never use a heater inside the tent; see{' '}
          <Link href="/guides/tent-heater-safety">tent heater safety</Link>.
        </p>

        <h2>Frequently asked</h2>
        <h3>Why are my feet always cold when camping?</h3>
        <p>
          Feet are far from the core and sit on the coldest surface. Damp socks, tight boots, thin
          soles on frozen ground, and a low-R pad are the usual causes. Fix moisture and ground
          contact first.
        </p>
        <h3>What socks are best for cold-weather camping?</h3>
        <p>
          Mid-weight merino wool or a wool blend. Pack two day pairs per day plus a clean pair for
          sleeping. One medium pair fits better than two thick pairs.
        </p>
        <h3>Should I sleep with socks on in a tent?</h3>
        <p>
          Yes, if they are dry, clean, and loose. Tight socks cut circulation. Pair them with a hot
          water bottle by your feet.
        </p>
        <h3>How do I warm up a child&apos;s cold feet at camp?</h3>
        <p>
          Swap wet socks for dry wool ones, wrap the feet, and warm them gradually in a car or near
          a safe fire. Numb, pale, or waxy feet need a medical check.
        </p>
      </GuidePage>
      <GuideGearShelf
        guideSlug="how-to-keep-feet-warm-camping"
        heading="Gear for warm feet while camping"
      />
      <GuideArticleCTA />
      <RelatedGuides currentSlug="how-to-keep-feet-warm-camping" />
    </>
  )
}
