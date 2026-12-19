import type { Metadata } from 'next'
import { Figtree, Source_Serif_4 } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'
import { ChromeNav, ChromeFooter } from '@/components/landing/Chrome'
import ScrollRevealer from '@/components/landing/ScrollRevealer'
import PageTransition from '@/components/PageTransition'
import JsonLd from '@/components/seo/JsonLd'
import AffiliateClickTracker from '@/components/analytics/AffiliateClickTracker'
import CampaignLandingTracker from '@/components/analytics/CampaignLandingTracker'
import { SITE_URL, SITE_NAME, siteGraph } from '@/lib/seo'

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
  display: 'swap',
})

const sourceSerif4 = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-source-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Trailstead Guide - Your First Family Camping Plan',
    template: '%s | Trailstead Guide',
  },
  description:
    'Answer 6 questions. Get a complete, personalized camping plan for your family. Built for first-timers.',
  applicationName: SITE_NAME,
  // Icons (favicon.ico, icon.tsx, apple-icon.tsx) and the default OG image
  // (opengraph-image.tsx) auto-mount from app/ - no need to declare them.
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    url: SITE_URL,
    title: 'Trailstead Guide - Your First Family Camping Plan',
    description:
      'Answer 6 questions. Get a complete, personalized camping plan for your family. Built for first-timers.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trailstead Guide - Your First Family Camping Plan',
    description:
      'Answer 6 questions. Get a complete, personalized camping plan for your family. Built for first-timers.',
  },
  // Pinterest website claim (Trailstead Guide business profile).
  other: { 'p:domain_verify': 'a74978abaf780afbb7906c63f7b26b1b' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} ${sourceSerif4.variable}`}>
      <body className="font-sans">
        {/* TEMPORARY: AvantLink affiliate application ownership check (application 1702149).
            Remove once AvantLink confirms the site, along with its CSP entry in next.config.ts. */}
        {/* Raw HTML so the tag appears in the page source byte for byte: a JSX
            <script> gets its "&" escaped and is moved into <head>, and
            AvantLink's checker then cannot find it. */}
        <div
          hidden
          dangerouslySetInnerHTML={{
            __html:
              '<script type="text/javascript" src="http://classic.avantlink.com/affiliate_app_confirm.php?mode=js&authResponse=56a8a2f53ae070c80d3c4fffe87daabf93531f5d"></script>',
          }}
        />
        <JsonLd data={siteGraph()} />
        <ScrollRevealer />
        <ChromeNav />
        <PageTransition>{children}</PageTransition>
        <ChromeFooter />
        <Analytics />
        <SpeedInsights />
        <AffiliateClickTracker />
        <CampaignLandingTracker />
      </body>
    </html>
  )
}
