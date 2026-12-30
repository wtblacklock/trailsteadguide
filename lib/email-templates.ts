// Plan email templates. One per plan slug.
// Keep emails short and warm - the site is the source of truth.

import { getPrintableBySlug } from './printables'
import { getNextPicks, printablePdfHref } from './printables/next-picks'

type PlanEmail = {
  subject: string
  html: string
  text: string
}

const SITE_URL = 'https://www.trailsteadguide.com'

const PLAN_META: Record<string, { label: string; pitch: string }> = {
  'backyard-test': {
    label: 'Backyard Test Run',
    pitch: 'Before you drive anywhere, pitch your tent in the backyard. Here&rsquo;s your step-by-step plan to practice without pressure.',
  },
  'first-night-camp': {
    label: 'First Night Camping',
    pitch: 'One night, close to home, with everything you need. Here&rsquo;s your full plan.',
  },
  'first-weekend-camp': {
    label: 'First Weekend Camping',
    pitch: 'A two-night trip built for first-timers. Here&rsquo;s your complete plan - timeline, gear, meals, kid activities.',
  },
  'easy-family-basecamp': {
    label: 'Easy Family Basecamp',
    pitch: 'A comfortable basecamp trip where you settle in once and explore from there. Your full plan is ready.',
  },
}

export function getPlanEmail(planSlug: string): PlanEmail | null {
  const meta = PLAN_META[planSlug]
  if (!meta) return null

  const planUrl = `${SITE_URL}/plans/${planSlug}`

  const subject = `Your ${meta.label.toLowerCase()} plan is ready`

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${subject}</title>
</head>
<body style="margin:0; padding:0; background:#F5F3EE; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif; color:#1c1917;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F5F3EE;">
    <tr>
      <td align="center" style="padding:40px 20px;">
        <table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="max-width:560px; background:#ffffff; border-radius:16px; overflow:hidden;">
          <tr>
            <td style="padding:40px 40px 24px 40px;">
              <img src="${SITE_URL}/images/logo_masthead.png" alt="Trailstead Guide" width="160" style="display:block; height:auto; margin:0 0 28px 0; max-width:160px;">
              <h1 style="margin:0 0 20px 0; font-family:Georgia,serif; font-size:28px; line-height:1.25; font-weight:600; color:#0c0a09;">
                Your ${meta.label.toLowerCase()} plan is ready.
              </h1>
              <p style="margin:0 0 28px 0; font-size:16px; line-height:1.6; color:#44403c;">
                ${meta.pitch}
              </p>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="background:#1c1917; border-radius:8px;">
                    <a href="${planUrl}" style="display:inline-block; padding:14px 28px; font-size:15px; font-weight:500; color:#ffffff; text-decoration:none;">
                      View your full plan &rarr;
                    </a>
                  </td>
                </tr>
              </table>
              <p style="margin:32px 0 0 0; font-size:14px; line-height:1.6; color:#78716c;">
                Inside you&rsquo;ll find the timeline, gear list, meals, kid activities, and safety notes: everything you need to walk out the door confident.
              </p>
              <p style="margin:20px 0 0 0; font-size:14px; line-height:1.6; color:#78716c;">
                Bookmark the link. We&rsquo;ll keep improving the plan as more first-time families try it.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 40px 32px 40px; border-top:1px solid #e7e5e4;">
              <p style="margin:0; font-size:13px; line-height:1.6; color:#a8a29e;">
                Happy camping,<br>
                Trailstead Guide
              </p>
            </td>
          </tr>
        </table>
        <p style="margin:20px 0 0 0; font-size:12px; line-height:1.6; color:#a8a29e;">
          You&rsquo;re getting this because you requested your plan at trailsteadguide.com.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`

  const text = `Your ${meta.label.toLowerCase()} plan is ready.

${meta.pitch.replace(/&rsquo;/g, "'")}

View your full plan: ${planUrl}

Inside you'll find the timeline, gear list, meals, kid activities, and safety notes - everything you need to walk out the door confident.

Happy camping,
Trailstead Guide`

  return { subject, html, text }
}

/**
 * Auto-reply sent to a visitor who fills out the /contact form. Mirrors
 * the cream-wrap layout used by the plan + printable emails so the brand
 * stays consistent across every transactional touchpoint.
 */
export function getContactAutoReplyEmail(args: { name: string }): PlanEmail {
  const firstName = args.name.trim().split(/\s+/)[0] || 'there'

  const subject = 'We got your message - Trailstead Guide'

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${subject}</title>
</head>
<body style="margin:0; padding:0; background:#F5F3EE; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif; color:#1c1917;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F5F3EE;">
    <tr>
      <td align="center" style="padding:40px 20px;">
        <table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="max-width:560px; background:#ffffff; border-radius:16px; overflow:hidden;">
          <tr>
            <td style="padding:40px 40px 24px 40px;">
              <img src="${SITE_URL}/images/logo_masthead.png" alt="Trailstead Guide" width="160" style="display:block; height:auto; margin:0 0 28px 0; max-width:160px;">
              <h1 style="margin:0 0 20px 0; font-family:Georgia,serif; font-size:28px; line-height:1.25; font-weight:600; color:#0c0a09;">
                Hey ${firstName}, thanks for reaching out.
              </h1>
              <p style="margin:0 0 20px 0; font-size:16px; line-height:1.6; color:#44403c;">
                Your message landed in our inbox. William will reply within 48 hours, usually sooner.
              </p>
              <p style="margin:0 0 28px 0; font-size:16px; line-height:1.6; color:#44403c;">
                In the meantime, if you haven&rsquo;t built your camping plan yet, the quiz is the best place to start.
              </p>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="background:#1c1917; border-radius:8px;">
                    <a href="${SITE_URL}/quiz" style="display:inline-block; padding:14px 28px; font-size:15px; font-weight:500; color:#ffffff; text-decoration:none;">
                      Build your plan &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 40px 32px 40px; border-top:1px solid #e7e5e4;">
              <p style="margin:0; font-size:13px; line-height:1.6; color:#a8a29e;">
                Talk soon,<br>
                William, Trailstead Guide
              </p>
            </td>
          </tr>
        </table>
        <p style="margin:20px 0 0 0; font-size:12px; line-height:1.6; color:#a8a29e;">
          You&rsquo;re getting this because you wrote to us via trailsteadguide.com/contact.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`

  const text = `Hey ${firstName}, thanks for reaching out.

Your message landed in our inbox. William will reply within 48 hours - usually sooner.

In the meantime, if you haven't built your camping plan yet, the quiz is the best place to start: ${SITE_URL}/quiz

Talk soon,
William - Trailstead Guide`

  return { subject, html, text }
}

/**
 * Email template for a free printable download. Sent immediately by
 * /api/subscribe when the visitor asks for a copy by email.
 * Links straight to the PDF, then suggests what goes well with it.
 */
export function getPrintableEmail(printableSlug: string): PlanEmail | null {
  const printable = getPrintableBySlug(printableSlug)
  if (!printable) return null

  const printUrl = `${SITE_URL}/printables/${printable.slug}/print`
  const pdfUrl = `${SITE_URL}${printablePdfHref(printable.slug)}`
  const picks = getNextPicks(printable.slug)
  const landingUrl = `${SITE_URL}/printables/${printable.slug}`

  const subject = `Your ${printable.title} PDF`

  // Printables and a guide only. Amazon doesn't allow affiliate links in email.
  const nextLinks = [
    ...(picks?.printables ?? []).map((p) => ({ title: `${p.title} (PDF)`, why: p.why, url: `${SITE_URL}${p.pdfHref}` })),
    ...(picks?.guide ? [{ title: picks.guide.title, why: picks.guide.why, url: `${SITE_URL}${picks.guide.href}` }] : []),
  ]
  const nextHtml =
    nextLinks.length === 0
      ? ''
      : `<h2 style="margin:36px 0 12px 0; font-family:Georgia,serif; font-size:20px; line-height:1.3; font-weight:600; color:#0c0a09;">You&rsquo;ll probably want these too</h2>
${nextLinks
  .map(
    (l) => `              <p style="margin:0 0 14px 0; font-size:15px; line-height:1.5; color:#44403c;">
                <a href="${l.url}" style="color:#1c1917; font-weight:600; text-decoration:underline;">${l.title}</a><br>${l.why}
              </p>`,
  )
  .join('\n')}`

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${subject}</title>
</head>
<body style="margin:0; padding:0; background:#F5F3EE; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif; color:#1c1917;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F5F3EE;">
    <tr>
      <td align="center" style="padding:40px 20px;">
        <table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="max-width:560px; background:#ffffff; border-radius:16px; overflow:hidden;">
          <tr>
            <td style="padding:40px 40px 24px 40px;">
              <img src="${SITE_URL}/images/logo_masthead.png" alt="Trailstead Guide" width="160" style="display:block; height:auto; margin:0 0 28px 0; max-width:160px;">
              <h1 style="margin:0 0 20px 0; font-family:Georgia,serif; font-size:28px; line-height:1.25; font-weight:600; color:#0c0a09;">
                ${printable.title}
              </h1>
              <p style="margin:0 0 28px 0; font-size:16px; line-height:1.6; color:#44403c;">
                ${printable.tagline}
              </p>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="background:#1c1917; border-radius:8px;">
                    <a href="${pdfUrl}" style="display:inline-block; padding:14px 28px; font-size:15px; font-weight:500; color:#ffffff; text-decoration:none;">
                      Download the PDF
                    </a>
                  </td>
                </tr>
              </table>
              <p style="margin:32px 0 0 0; font-size:14px; line-height:1.6; color:#78716c;">
                Rather print it straight away? <a href="${printUrl}" style="color:#1c1917; text-decoration:underline;">Open the print view</a>. Letter or A4 both work.
              </p>
              <p style="margin:20px 0 0 0; font-size:14px; line-height:1.6; color:#78716c;">
                Bookmark the <a href="${landingUrl}" style="color:#1c1917; text-decoration:underline;">printable page</a> if you want to come back later.
              </p>
              ${nextHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:24px 40px 32px 40px; border-top:1px solid #e7e5e4;">
              <p style="margin:0; font-size:13px; line-height:1.6; color:#a8a29e;">
                Happy camping,<br>
                Trailstead Guide
              </p>
            </td>
          </tr>
        </table>
        <p style="margin:20px 0 0 0; font-size:12px; line-height:1.6; color:#a8a29e;">
          You&rsquo;re getting this because you requested a printable at trailsteadguide.com.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`

  const text = `${printable.title}

${printable.tagline}

Download the PDF: ${pdfUrl}

Rather print it straight away? ${printUrl}

Landing page (bookmark if you want to come back): ${landingUrl}
${nextLinks.length ? `\nYou'll probably want these too:\n\n${nextLinks.map((l) => `${l.title}: ${l.url}\n${l.why}`).join('\n\n')}\n` : ''}
Happy camping,
Trailstead Guide`

  return { subject, html, text }
}
