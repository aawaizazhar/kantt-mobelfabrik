import type { Metadata } from 'next';
import { Archivo, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/lib/store';
import { CartDrawer } from '@/components/CartDrawer';
import { WishlistDrawer } from '@/components/WishlistDrawer';
import { Toasts } from '@/components/Toasts';
import { CursorPeek } from '@/components/CursorPeek';
import { ClientEffects } from '@/components/ClientEffects';
import { TopStrip } from '@/components/TopStrip';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Analytics } from '@/components/Analytics';
import { buildRootGraphJsonLd, getBaseUrl } from '@/lib/seo';

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--sans',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--mono',
  display: 'swap',
});

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: 'KANT Møbelfabrik — Copenhagen Oak & Linen Furniture',
    template: '%s — KANT Møbelfabrik',
  },
  description:
    'KANT Møbelfabrik is a Copenhagen furniture factory founded in 1987. Eleven pieces crafted in Jutland oak, Porto wool, Normandy linen, and Tivoli travertine.',
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
  openGraph: {
    siteName: 'KANT Møbelfabrik',
    locale: 'en_DK',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const rootGraphJsonLd = buildRootGraphJsonLd();

  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable}`}>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootGraphJsonLd) }}
        />
        <StoreProvider>
          <a
            href="#top"
            className="sr-only focus:not-sr-only focus:absolute focus:z-[2500] focus:top-3 focus:left-3 focus:bg-[var(--ink)] focus:text-[var(--paper)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs"
          >
            Skip to content
          </a>
          <div className="grain" aria-hidden="true"></div>
          <TopStrip />
          <Header />
          {children}
          <Footer />
          <CartDrawer />
          <WishlistDrawer />
          <Toasts />
          <CursorPeek />
          <ClientEffects />
        </StoreProvider>
        <Analytics />
      </body>
    </html>
  );
}
