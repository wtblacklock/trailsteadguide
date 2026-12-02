import Link from 'next/link'
import { GuidePage } from '@/components/guide/GuidePage'
import { QuickAnswer } from '@/components/guide/QuickAnswer'
import GuideArticleCTA from '@/components/guide/GuideArticleCTA'
import RelatedGuides from '@/components/guide/RelatedGuides'
import GuideGearShelf from '@/components/guide/GuideGearShelf'
import GuidePrintablesBlock from '@/components/guide/GuidePrintablesBlock'
import JsonLd from '@/components/seo/JsonLd'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { pageMetadata, articleGraph, faqPageGraph, SITE_URL } from '@/lib/seo'
import AmazonLink from '@/components/affiliate/AmazonLink'

const SLUG = '/guides/mosquito-safety-at-camp-with-kids'
const TITLE = 'Mosquito Safety at Camp With Kids'
// SEO-optimized <title>; H1/headline keep TITLE.
const META_TITLE = 'Mosquito Safety at Camp With Kids'
const DESCRIPTION =
  'Mosquito safety at camp: the right repellent for each kid’s age, what keeps mosquitoes off a campsite, and how to treat an itchy bite.'
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1400&auto=format&fit=crop&q=80'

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
            q: 'What is the best mosquito repellent for kids at camp?',
            a: 'An EPA-registered repellent on exposed skin is the proven option. The AAP says DEET at 30% or less is fine for kids over 2 months old; picaridin is a scent-light alternative with no specific age cutoff from the AAP. Oil of lemon eucalyptus (OLE) works too, but should not be used on children under 3. Pair whichever one you pick with permethrin-treated clothing, since the two work differently and stack.',
          },
          {
            q: 'Is it safe to use bug spray on a baby?',
            a: 'Not under 2 months old. The AAP advises against any skin repellent, DEET, picaridin, or OLE included, on infants that young. Dress the baby in lightweight long sleeves and pants instead, and use netting over the stroller, carrier, or playpen, especially at dawn and dusk when mosquitoes are most active.',
          },
          {
            q: 'Do citronella candles or mosquito bracelets actually work?',
            a: 'Not reliably. The small amount of testing available found candles and wearables like bracelets, clips, and stickers gave little to no measurable protection compared with an EPA-registered repellent applied to skin, and citronella’s EPA registration is based on low health risk, not proven effectiveness. They are not a substitute for repellent on skin and clothing treated with permethrin.',
          },
          {
            q: 'How do I treat a mosquito bite that’s really itchy?',
            a: 'Calamine lotion or hydrocortisone cream and a cool compress calm most bites. An oral antihistamine can help if itching is keeping a kid up at night; check the dose for younger kids with a pharmacist or your child’s doctor. Keep fingernails short so scratching does not break the skin and invite an infection.',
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
        slug="mosquito-safety-at-camp-with-kids"
        eyebrow="Bug safety"
        title={TITLE}
        lede="Mosquitoes find a family campsite fast, and dusk, right when everyone's outside for dinner, is their busiest hour. The right repellent for each kid's age, a campsite that isn't sitting next to standing water, and a few clothing habits handle most of it."
        heroImage={{
          src: HERO_IMAGE,
          alt: 'A parent and child walking a grassy trail through tall brush near a campsite at dusk',
        }}
        dateModified="2026-12-02"
      >
        <QuickAnswer
          tldr="Camp away from standing water, dress kids in light long sleeves and pants at dawn and dusk, and use an EPA-registered skin repellent sized to each kid's age: DEET at 30% or less, or picaridin, for kids over 2 months, nothing on skin under 2 months. Treat clothes and gear with permethrin separately. Most bites are just itchy; calamine or hydrocortisone and a cool compress handle it."
          summary="Mosquitoes are most active from dusk to dawn and breed in any standing water nearby, so a site with a dry, breezy spot set back from puddles, slow water, or anything collecting rain already cuts down on bites before you do anything else. Layer two kinds of protection: permethrin treats clothes, socks, and gear (not skin) and disables mosquitoes on contact, while an EPA-registered repellent goes on exposed skin, sized to each kid's age. The AAP allows DEET at 30% or less and treats picaridin as a reasonable alternative for kids over 2 months old, but recommends no skin repellent at all, of any kind, for infants under 2 months; use netting and clothing for them instead. Skip citronella candles and wearable bracelets, which the limited testing available says do little. For a bite that happens anyway, calamine or hydrocortisone cream, a cool compress, and an antihistamine if needed handle the itch; call a doctor if a bite looks infected or your child has a reaction beyond the bite site."
        />

        <p>
          <em>
            This guide is general safety information for parents, based on guidance from the CDC
            and the American Academy of Pediatrics on mosquito bite prevention and repellent use
            in children. It is not a substitute for a doctor. If your child has a severe allergic
            reaction, call 911.
          </em>
        </p>

        <h2>Why dusk at a campsite is prime mosquito time</h2>
        <p>
          Mosquitoes are most active from dusk to dawn, though some species bite during the day too,
          and they breed in any water that sits still for about a week or more: a filled bucket, a
          tarp that pooled rain, a clogged gutter on a cabin, or the slow edge of a pond or marsh.
          A family campsite often sits right next to the kind of still water that makes a trip more
          fun, so it helps to know what you are dealing with rather than be surprised by it at
          dinner. When picking a site, a dry, breezy spot set back from standing water is worth
          choosing over one tucked into low, damp ground; see our{' '}
          <Link href="/guides/how-to-choose-a-family-campsite">
            how to choose a family campsite
          </Link>{' '}
          guide for the rest of what to look for.
        </p>

        <h2>Before the trip: treat the gear, not just the skin</h2>
        <p>The two defenses work differently, and the strongest setup uses both.</p>
        <ul>
          <li>
            <strong>Permethrin on clothes and gear, not skin.</strong> A factory-treated item or a
            DIY spray like{' '}
            <AmazonLink
              productId="sawyer-permethrin-clothing-spray"
              pageSlug="mosquito-safety-at-camp-with-kids"
            />{' '}
            disables mosquitoes and ticks on contact rather than just repelling them. Treat shoes,
            socks, pants, and tent doors outdoors, let everything dry fully before wearing it, and
            see <Link href="/glossary#permethrin">Permethrin</Link> in the glossary for how long
            each kind of treatment lasts.
          </li>
          <li>
            <strong>An EPA-registered repellent on exposed skin, sized to age.</strong> The AAP
            recommends <Link href="/glossary#deet">DEET</Link> at 30% or less for kids, and treats{' '}
            <Link href="/glossary#picaridin">picaridin</Link> as a reasonable alternative with no
            specific age cutoff of its own. Oil of lemon eucalyptus works too, but should not be
            used on children under 3. No skin repellent of any kind goes on an infant under 2
            months; use lightweight long clothing and netting over the stroller or carrier instead.
          </li>
          <li>
            <strong>Apply it the way the AAP recommends.</strong> Spray a little on your own hands
            first and rub it onto a child&apos;s face, rather than spraying their face directly,
            and skip their hands altogether since kids put hands in their mouth and eyes. If you are
            also using sunscreen, apply that first and the repellent second. Wash it off with soap
            and water once everyone is back in the tent for the night.
          </li>
          <li>
            <strong>Skip the citronella candle and the bracelet.</strong> The limited testing
            available found that candles, clip-ons, and wearables gave little to no measurable
            protection next to an EPA-registered repellent on skin. Citronella being registered
            with the EPA reflects a low health-risk finding, not a tested effectiveness claim.
          </li>
        </ul>

        <h2>At the campsite</h2>
        <ul>
          <li>
            <strong>Light-colored, long sleeves and pants at dawn and dusk.</strong> Loose, light
            fabric covers more skin without adding heat, which matters on a warm evening when
            everyone wants to be outside anyway.
          </li>
          <li>
            <strong>Walk the site for standing water after rain.</strong> Tip out anything that
            collected overnight, a cooler lid, a toy, a tarp fold, so it does not turn into a
            breeding spot for the rest of the trip.
          </li>
          <li>
            <strong>Zip the tent fully, every time,</strong> even for a quick trip back for
            a water bottle. A few unzipped seconds at dusk is enough for several mosquitoes to get
            inside before bedtime.
          </li>
          <li>
            A <AmazonLink productId="black-diamond-spot-400" pageSlug="mosquito-safety-at-camp-with-kids" />{' '}
            for the evening walk to the bathhouse also means everyone can actually see where the
            standing water and the mosquitoes are.
          </li>
        </ul>

        <h2>Treating a mosquito bite</h2>
        <p>
          Most bites are just an itchy nuisance, and respond to the same supplies worth keeping in
          a <Link href="/guides/camping-first-aid-kit-for-families">family first aid kit</Link>.
        </p>
        <ul>
          <li>
            <strong>Calamine lotion or hydrocortisone cream</strong> to cut the itch, applied a few
            times a day.
          </li>
          <li>
            <strong>A cool compress</strong> for a bite that is swollen or especially bothersome.
          </li>
          <li>
            <strong>An oral antihistamine</strong> at the dose on the label if itching is keeping a
            kid up at night. Check with a pharmacist or your child&apos;s doctor on dosing for
            younger kids.
          </li>
          <li>
            <strong>Short fingernails and a distraction.</strong> Scratching will not spread a bite
            reaction, but it can break the skin and invite a real infection on top of the itch.
          </li>
        </ul>

        <h2>When to call a doctor</h2>
        <p>
          Call your child&apos;s pediatrician if a bite looks infected, with spreading redness,
          warmth, swelling, or pus days after the bite rather than fading. Call immediately, or 911,
          for hives beyond the bite site, swelling of the face or lips, or any trouble breathing,
          which point to a serious allergic reaction rather than a normal bite. Mosquito-borne
          illness is uncommon for most family trips in the U.S., but your pediatrician is the right
          person to ask about anything specific to the region you are camping in.
        </p>

        <h2>Frequently asked</h2>
        <h3>What is the best mosquito repellent for kids at camp?</h3>
        <p>
          An EPA-registered repellent on skin: DEET at 30% or less, or picaridin, for kids over 2
          months old. Pair it with permethrin on clothes and gear.
        </p>
        <h3>Is it safe to use bug spray on a baby?</h3>
        <p>
          Not under 2 months. Use lightweight long clothing and netting over the stroller or
          carrier instead of any skin repellent.
        </p>
        <h3>Do citronella candles or mosquito bracelets actually work?</h3>
        <p>
          Not reliably. The limited testing available found little protection compared with an
          EPA-registered repellent on skin and clothing treated with permethrin.
        </p>
        <h3>How do I treat a mosquito bite that&apos;s really itchy?</h3>
        <p>
          Calamine or hydrocortisone cream and a cool compress handle most bites. An oral
          antihistamine can help with itching that disrupts sleep.
        </p>
      </GuidePage>
      <GuideGearShelf
        guideSlug="mosquito-safety-at-camp-with-kids"
        heading="Gear for keeping mosquitoes off your family"
      />
      <GuidePrintablesBlock guideSlug="mosquito-safety-at-camp-with-kids" />
      <GuideArticleCTA />
      <RelatedGuides currentSlug="mosquito-safety-at-camp-with-kids" />
    </>
  )
}
