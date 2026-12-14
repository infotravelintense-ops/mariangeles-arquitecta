import { Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { LangProvider } from '@/lib/lang-context';
import { SettingsProvider } from '@/lib/settings-context';
import { getSettings } from '@/lib/settings';
import { Toaster } from '@/components/ui/sonner';
import { ChunkLoadErrorHandler } from '@/components/chunk-load-error-handler';
import { SiteEffects } from '@/components/site-effects';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { CookieBanner } from '@/components/cookie-banner';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'http://localhost:3000'),
  title: {
    default: 'Pérez Cabrera Arquitectos — Estudio de Arquitectura en Palma de Mallorca',
    template: '%s | Pérez Cabrera Arquitectos',
  },
  description: 'Estudio de arquitectura en Palma de Mallorca especializado en obra nueva, reformas integrales e interiorismo. Más de una década proyectando viviendas contemporáneas en Mallorca.',
  keywords: ['arquitecto Mallorca', 'arquitecta Palma de Mallorca', 'estudio de arquitectura Mallorca', 'reformas integrales Mallorca', 'interiorismo Mallorca', 'obra nueva Mallorca', 'vivienda contemporánea Mallorca'],
  authors: [{ name: 'Pérez Cabrera Arquitectos' }],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    alternateLocale: 'en_GB',
    siteName: 'Pérez Cabrera Arquitectos',
    title: 'Pérez Cabrera Arquitectos — Estudio de Arquitectura en Palma de Mallorca',
    description: 'Estudio de arquitectura en Palma de Mallorca especializado en obra nueva, reformas integrales e interiorismo.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Pérez Cabrera Arquitectos' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pérez Cabrera Arquitectos',
    description: 'Estudio de arquitectura en Palma de Mallorca.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  let settings: Record<string, string> = {};
  try { settings = await getSettings(); } catch { settings = {}; }
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ProfessionalService',
          '@id': '#organization',
          name: 'Pérez Cabrera Arquitectos',
          description: 'Estudio de arquitectura en Palma de Mallorca especializado en obra nueva, reformas integrales e interiorismo.',
          url: process.env.NEXTAUTH_URL || 'https://perezcabreraarquitectos.com',
          telephone: ['+34661126073', '+34971967928'],
          email: 'ma@perezcabreraarquitectos.com',
          address: { '@type': 'PostalAddress', streetAddress: 'C/ Joan Crespí, 3, bajo 1', addressLocality: 'Palma de Mallorca', addressRegion: 'Islas Baleares', postalCode: '07014', addressCountry: 'ES' },
          geo: { '@type': 'GeoCoordinates', latitude: 39.5753, longitude: 2.6470 },
          image: '/og-image.png',
          priceRange: '€€€',
          openingHours: 'Mo-Fr 09:00-19:00',
          founder: { '@type': 'Person', name: 'Mª de los Ángeles Pérez Cabrera', jobTitle: 'Arquitecta' },
          areaServed: { '@type': 'Place', name: 'Mallorca, Islas Baleares, España' },
          sameAs: ['https://www.instagram.com/perezcabreraarq/']
        }) }} />
      </head>
      <body className={`${inter.variable} font-sans`}>
        <LangProvider>
          <SettingsProvider value={settings}>
            <SiteEffects />
            {children}
            <WhatsAppButton />
            <CookieBanner />
            <Toaster position="bottom-right" />
            <ChunkLoadErrorHandler />
          </SettingsProvider>
        </LangProvider>
        {process.env.NEXT_PUBLIC_GA_ID && process.env.NEXT_PUBLIC_GA_ID !== 'G-XXXXXXXXXX' && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} strategy="afterInteractive" />
            <Script id="gtag-init" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${process.env.NEXT_PUBLIC_GA_ID}');` }} />
          </>
        )}
      </body>
    </html>
  );
}
