import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/app/components/Header';
import FloatingWhatsApp from '@/app/components/FloatingWhatsApp';
import Footer from '@/app/components/Footer';
import { CONSTANTS } from '@/lib/seo';
import { GoogleAnalytics } from '@next/third-parties/google';
import Loading from '@/app/components/loading';
import NewYearCelebration from '@/app/components/NewYearCelebration';

const SITE_URL = CONSTANTS.SITE_URL;

// ---------------------------------------------------------------------------
// SEO SAFETY HELPERS
// ---------------------------------------------------------------------------
const clampTitle = (s: string, max = 60): string =>
  s.length <= max ? s : s.slice(0, max - 1).trimEnd() + '…';

const clampDescription = (s: string, max = 160): string =>
  s.length <= max ? s : s.slice(0, max - 3).trimEnd() + '...';

// ---------------------------------------------------------------------------
// SEO STRINGS
// ---------------------------------------------------------------------------
const BRAND = CONSTANTS.BRAND_NAME;

const SEO_TITLE = clampTitle(
  `IPTV Kaufen - 4K, Bundesliga, Filme & 36.000 Sender`
);

const SEO_DESCRIPTION = clampDescription(
  `IPTV kaufen beim besten Anbieter IPTV: 36.000+ Sender, 120.000+ Filme & Serien in 4K. IPTV Smarters Pro, kostenlos testen, per WhatsApp einrichten.`
);

const SEO_OG_TITLE = SEO_TITLE;
const SEO_OG_DESCRIPTION = SEO_DESCRIPTION;
const SEO_TWITTER_TITLE = clampTitle(SEO_TITLE, 70);
const SEO_TWITTER_DESCRIPTION = clampDescription(SEO_DESCRIPTION, 200);

// ---------------------------------------------------------------------------
// VIEWPORT
// ---------------------------------------------------------------------------
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0a0a0c',
};

// ---------------------------------------------------------------------------
// GLOBAL METADATA
// ---------------------------------------------------------------------------
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO_TITLE,
    template: `%s | ${BRAND}`,
  },
  description: SEO_DESCRIPTION,
  authors: [{ name: `${BRAND} Team` }],
  creator: BRAND,
  publisher: BRAND,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: SEO_OG_TITLE,
    description: SEO_OG_DESCRIPTION,
    url: `${SITE_URL}/de/`,
    siteName: BRAND,
    locale: 'de_DE',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}/img/structer.webp`,
        width: 1200,
        height: 630,
        alt: `${BRAND} - 36.000+ Live-Sender in 4K Ultra HD`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_TWITTER_TITLE,
    description: SEO_TWITTER_DESCRIPTION,
    images: [`${SITE_URL}/img/structer.webp`],
  },
  icons: {
    icon: [
      { url: '/img/favicons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/img/favicons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/img/favicons/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/img/favicons/favicon-64x64.png', sizes: '64x64', type: 'image/png' },
      { url: '/img/favicons/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/img/favicons/favicon-128x128.png', sizes: '128x128', type: 'image/png' },
      { url: '/img/favicons/favicon-256x256.png', sizes: '256x256', type: 'image/png' },
      { url: '/img/favicons/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/img/favicons/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/img/favicons/favicon.ico',
    apple: [
      { url: '/img/favicons/apple-touch-icon-57x57.png', sizes: '57x57', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-72x72.png', sizes: '72x72', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-114x114.png', sizes: '114x114', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-120x120.png', sizes: '120x120', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-144x144.png', sizes: '144x144', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-152x152.png', sizes: '152x152', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-180x180.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  appleWebApp: {
    capable: true,
    title: BRAND,
    statusBarStyle: 'black-translucent',
  },
  other: {
    'msapplication-TileColor': '#0a0a0c',
  },
  category: 'entertainment',
  keywords: [
    'iptv kaufen',
    'iptv smarters pro',
    'anbieter iptv',
    'iptv abo kaufen',
    'iptv deutschland kaufen',
    'iptv anbieter vergleich',
    'iptv kaufen 4k',
    'bester iptv anbieter',
    'iptv subscription deutschland',
    'iptv smarters pro deutschland',
    'iptv smarters pro einrichten',
    'iptv smarters pro app',
    'anbieter iptv vergleich',
    'iptv anbieter test',
    'iptv kaufen ohne vertrag',
    'iptv senderliste deutschland',
    'bundesliga iptv stream',
    'champions league iptv live',
    'formel 1 iptv deutschland',
    'iptv firestick kaufen',
    'smart tv iptv anbieter',
    'iptv test 24h',
    'iptv ohne vertragslaufzeit',
    'iptv berlin',
    'iptv hamburg',
    'iptv münchen',
    'iptv wien',
    'iptv zürich',
  ],
};

// ---------------------------------------------------------------------------
// SITE-WIDE SCHEMAS ONLY
// ---------------------------------------------------------------------------
const OrganizationSchema = () => (
  <script
    type="application/ld+json"
    id="organization-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: BRAND,
        alternateName: `${BRAND} Streaming`,
        url: `${SITE_URL}/de/`,
        logo: `${SITE_URL}/img/logo.png`,
        image: `${SITE_URL}/img/structer.webp`,
        description: `IPTV kaufen beim besten Anbieter IPTV: 36.000+ Sender, 120.000+ Filme & Serien in 4K. IPTV Smarters Pro, kostenlos testen, per WhatsApp einrichten.`,
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: CONSTANTS.CONTACT.phone,
          email: CONSTANTS.CONTACT.email,
          contactType: 'customer service',
          availableLanguage: ['German', 'Deutsch'],
          areaServed: ['DE', 'AT', 'CH'],
          contactOption: 'TollFree',
        },
        sameAs: [
          CONSTANTS.SOCIALS.twitter,
          CONSTANTS.SOCIALS.instagram,
          CONSTANTS.SOCIALS.facebook,
        ],
      }),
    }}
  />
);

const WebSiteSchema = () => (
  <script
    type="application/ld+json"
    id="website-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/de/`,
        name: BRAND,
        alternateName: `${BRAND} - Bester Anbieter IPTV Deutschland`,
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'de-DE',
      }),
    }}
  />
);

// ---------------------------------------------------------------------------
// ROOT LAYOUT
// ---------------------------------------------------------------------------
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de-DE" suppressHydrationWarning className="scroll-smooth">
      <body
        className="antialiased min-h-screen bg-[#0a0a0c] text-[#f2ebeb] selection:bg-[#DD0000] selection:text-white"
        suppressHydrationWarning
      >
        <OrganizationSchema />
        <WebSiteSchema />

        <NewYearCelebration />
        <Loading />
        <Header />
        <main className="relative z-10">{children}</main>
        <Footer />

        <GoogleAnalytics gaId="G-1Y4BR27ZLQ" />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}