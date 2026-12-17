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

const SLUG = '/guides/bee-and-wasp-stings-in-kids'
const TITLE = 'Bee and Wasp Stings in Kids at Camp'
// SEO-optimized <title>; H1/headline keep TITLE.
const META_TITLE = 'Bee and Wasp Stings at Camp'
const DESCRIPTION =
  'Bee and wasp stings at camp: first aid for a normal sting, the signs of a severe allergic reaction, and when to use epinephrine and call 911.'

export const metadata = pageMetadata({
  title: META_TITLE,
  description: DESCRIPTION,
  path: SLUG,
  type: 'article',
})

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleGraph({
          slug: SLUG,
          title: TITLE,
          description: DESCRIPTION,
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
            q: 'How do I know if a sting is a normal reaction or something more serious?',
            a: 'A normal sting causes pain, redness, and swelling right at the sting site, and it stays there. It is a problem beyond that site, such as hives spreading to other parts of the body, swelling of the face, lips, or throat, trouble breathing, dizziness, or vomiting, that signals a severe allergic reaction (anaphylaxis) and needs emergency care right away.',
          },
          {
            q: 'What do I do if my child has a severe allergic reaction to a sting?',
            a: 'If your child carries an epinephrine auto-injector for a known allergy, use it right away, following the steps printed on the device, then call 911 immediately, even if symptoms improve. Anaphylaxis can come back after the first dose wears off, so a 911 call and an ER visit are not optional just because epinephrine helped.',
          },
          {
            q: 'How do I remove a stinger safely?',
            a: 'Scrape it out sideways with a fingernail, a credit card edge, or a similarly flat object. Do not pinch or pull it with tweezers, which can squeeze more venom out of the attached venom sac.',
          },
          {
            q: 'How do we avoid stings at camp in the first place?',
            a: 'Keep food covered and trash sealed, since open food and sugary drinks draw bees and wasps into camp. Check under picnic tables, in woodpiles, and around eaves or hollow posts for nests before kids play nearby, and give any nest or swarm a wide, calm berth rather than swatting at it.',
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
        slug="bee-and-wasp-stings-in-kids"
        eyebrow="Sting and allergy safety"
        title={TITLE}
        lede="Most bee and wasp stings at camp are a quick ice-and-ignore. The job that actually matters is spotting, fast, the rare one that is not, and knowing exactly what to do in the few minutes that follow."
        dateModified="2026-12-16"
      >
        <QuickAnswer
          tldr="A normal sting stays local: pain, redness, and swelling at the site only. Scrape the stinger out sideways, ice it, and watch it for a day. Hives beyond the site, facial or throat swelling, trouble breathing, dizziness, or vomiting mean a severe allergic reaction. Use an epinephrine auto-injector if your child has one, then call 911 immediately, even if symptoms improve."
          summary="Bee and wasp stings cause two very different situations, and a camping first aid kit should be ready for both. An ordinary sting is painful but stays contained to the sting site: scrape the stinger out sideways with a fingernail or card edge (never pinch it with tweezers), apply ice, and give an age-appropriate dose of pain reliever or antihistamine if your pediatrician has approved one. A severe allergic reaction (anaphylaxis) is different in kind, not degree: watch for hives or swelling away from the sting site, swelling of the face, lips, tongue, or throat, wheezing or trouble breathing, dizziness or fainting, or vomiting. If your child has a known sting allergy and carries an epinephrine auto-injector, use it immediately, then call 911 regardless of how they look afterward. Without an auto-injector on hand, call 911 the moment any of those signs appear rather than waiting to see if they pass."
        />

        <p>
          <em>
            This guide is general safety information for parents, drawn from pediatric allergy
            guidance published by children&apos;s hospitals and health systems. It is not a
            substitute for a doctor. If your child has a known insect sting allergy, follow the
            action plan their allergist has given you.
          </em>
        </p>

        <h2>A normal sting versus a severe allergic reaction</h2>
        <p>
          Most kids who get stung at camp have what doctors call a normal, local reaction: sharp
          pain at the moment of the sting, followed by redness, swelling, and itching confined to
          that one spot. It is uncomfortable, it usually peaks within an hour or so, and it fades
          over a day or two with basic first aid.
        </p>
        <p>
          A severe allergic reaction (anaphylaxis) looks different from the start, and the
          difference is location, not just intensity. Instead of staying at the sting site, the
          reaction spreads: hives or swelling show up somewhere else on the body, the face or
          throat tightens or swells, breathing becomes difficult or wheezy, or the child becomes
          dizzy, pale, floppy, or starts vomiting. Any of those signs, on their own, is reason to
          treat the sting as an emergency rather than wait and watch.
        </p>

        <h2>First aid for a normal sting</h2>
        <ol>
          <li>
            Scrape the stinger out sideways with a fingernail or the edge of a credit card. Do not
            pinch it out with tweezers or your fingers; squeezing the attached venom sac can push
            more venom into the skin.
          </li>
          <li>
            Wash the area with soap and water, then apply a cold pack or ice wrapped in a cloth for
            10 to 15 minutes to bring the swelling down.
          </li>
          <li>
            Give an age-appropriate dose of a pain reliever for discomfort, and an antihistamine for
            itching and swelling, if your child&apos;s pediatrician has previously approved one for
            this use. A <AmazonLink productId="thriad-first-aid-430" pageSlug="bee-and-wasp-stings-in-kids" /> gives you
            somewhere consistent to keep both.
          </li>
          <li>
            Keep an eye on the sting site for the rest of the day. Redness and swelling that is
            still spreading well past the sting site the next day, or that comes with fever, is
            worth a call to the pediatrician even without any of the severe-reaction signs below.
          </li>
        </ol>

        <h2>If your child has a known sting allergy</h2>
        <p>
          Kids with a diagnosed insect sting allergy need a plan at camp, not just at home.
        </p>
        <ul>
          <li>
            Carry two epinephrine auto-injectors on every trip, in a bag that stays with an adult
            rather than packed at the bottom of the car, since a second dose is sometimes needed if
            symptoms return before help arrives.
          </li>
          <li>
            Know the steps on your specific device before you need them: remove the safety release,
            place the tip against the middle of the outer thigh at a right angle (through clothing
            is fine if needed), push until it clicks, and hold it in place for the full count the
            device&apos;s instructions specify. Practice on a trainer device if your prescription
            came with one.
          </li>
          <li>
            Tell every adult on the trip, and a nearby camp host or neighboring site if you are
            comfortable doing so, where the auto-injectors are and what the plan is.
          </li>
          <li>Have your child wear a medical alert bracelet or carry a card noting the allergy.</li>
        </ul>
        <p>
          If a reaction happens: use the auto-injector right away, then call 911 immediately, even
          if your child seems to improve afterward. Anaphylaxis can return once the epinephrine
          wears off, so a 911 call and an emergency room follow-up are the standard response every
          time an auto-injector is used, not an optional extra step. Without epinephrine on hand,
          call 911 the moment severe-reaction signs appear rather than waiting to see if they
          worsen.
        </p>

        <h2>Preventing stings at camp</h2>
        <ul>
          <li>
            Keep food covered and trash sealed between meals. Open food, sugary drinks, and an
            overflowing trash bag are what actually draw bees and wasps into a campsite, more than
            anything about the woods itself.
          </li>
          <li>
            Check under picnic tables, around fire rings, in woodpiles, and near eaves, hollow
            posts, or ground holes for nests before kids start playing nearby.
          </li>
          <li>
            If you spot a nest or a swarm, back away calmly and keep kids away from the area rather
            than swatting at individual insects, which is more likely to provoke a sting than avoid
            one.
          </li>
          <li>
            Light-colored clothing and unscented sunscreen and soap draw less attention than bright
            colors and strong, sweet fragrances.
          </li>
        </ul>
        <p>
          For the other common camp injuries that come up alongside a sting, see our{' '}
          <Link href="/guides/camping-first-aid-kit-for-families">family first aid kit</Link>{' '}
          guide, or the quick-reference steps in the{' '}
          <Link href="/skills/safety/common-camp-injuries">common camp injuries</Link> skill.
        </p>

        <h2>Frequently asked</h2>
        <h3>How do I know if a sting is a normal reaction or something more serious?</h3>
        <p>
          A normal sting stays at the sting site: pain, redness, and swelling right there and
          nowhere else. Hives or swelling elsewhere on the body, facial or throat swelling, trouble
          breathing, dizziness, or vomiting mean a severe allergic reaction and need emergency care.
        </p>
        <h3>What do I do if my child has a severe allergic reaction to a sting?</h3>
        <p>
          Use an epinephrine auto-injector right away if your child carries one, then call 911
          immediately regardless of how they look afterward. Without one on hand, call 911 the
          moment severe signs appear.
        </p>
        <h3>How do I remove a stinger safely?</h3>
        <p>
          Scrape it out sideways with a fingernail or a flat edge like a credit card. Do not pinch
          or pull it with tweezers.
        </p>
        <h3>How do we avoid stings at camp in the first place?</h3>
        <p>
          Keep food covered and trash sealed, check for nests before kids play nearby, and give any
          nest or swarm a wide, calm berth instead of swatting.
        </p>
      </GuidePage>
      <GuideGearShelf
        guideSlug="bee-and-wasp-stings-in-kids"
        heading="Gear for sting first aid at camp"
      />
      <GuidePrintablesBlock guideSlug="bee-and-wasp-stings-in-kids" />
      <GuideArticleCTA />
      <RelatedGuides currentSlug="bee-and-wasp-stings-in-kids" />
    </>
  )
}
