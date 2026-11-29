import { ScrollViewStyleReset } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

const SITE_URL = 'https://kuvka.vercel.app';
const SITE_TITLE = 'Kuvka — Gim Kuis Pasangan & Teman Multiplayer';
const SITE_DESCRIPTION =
  'Mainkan gim kuis multipemain santai untuk pasangan dan teman. 8 mode seru dalam pertandingan singkat 3 sampai 5 menit, gratis lintas perangkat.';
const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

const STRUCTURED_DATA = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'Kuvka',
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      applicationCategory: 'GameApplication',
      operatingSystem: 'Android, iOS, Windows, macOS, Linux',
      inLanguage: 'id',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'IDR',
      },
      image: OG_IMAGE_URL,
    },
    {
      '@type': 'VideoGame',
      name: 'Kuvka',
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      genre: ['Quiz', 'Party', 'Casual', 'Multiplayer'],
      inLanguage: 'id',
      playMode: ['MultiPlayer', 'CoOp'],
      numberOfPlayers: {
        '@type': 'QuantitativeValue',
        minValue: 2,
        maxValue: 4,
      },
      gamePlatform: ['Web', 'Android', 'iOS', 'Windows', 'macOS', 'Linux'],
      image: OG_IMAGE_URL,
    },
  ],
});

// Dokumen HTML akar Expo Router Web dengan metadata SEO, Open Graph, JSON-LD, dan PWA.
export default function RootHtml({ children }: PropsWithChildren) {
  return (
    <html lang="id">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>{SITE_TITLE}</title>
        <meta name="description" content={SITE_DESCRIPTION} />
        <meta
          name="keywords"
          content="Kuvka, kuis pasangan, kuis teman, gim multipemain, party game, know your partner, heart to heart, doodle date, speed battle"
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Kuvka" />
        <meta name="theme-color" content="#FF7FAE" />
        <meta name="application-name" content="Kuvka" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Kuvka" />
        <meta name="msapplication-TileColor" content="#FFD6E5" />

        <link rel="canonical" href={`${SITE_URL}/`} />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icons/icon-192.png" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />

        <meta property="og:type" content="website" />
        <meta property="og:locale" content="id_ID" />
        <meta property="og:site_name" content="Kuvka" />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta property="og:title" content={SITE_TITLE} />
        <meta property="og:description" content={SITE_DESCRIPTION} />
        <meta property="og:image" content={OG_IMAGE_URL} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SITE_TITLE} />
        <meta name="twitter:description" content={SITE_DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE_URL} />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA }} />
        <ScrollViewStyleReset />
      </head>
      <body>{children}</body>
    </html>
  );
}
