import type { Metadata } from 'next';
import { Masthead } from '@/components/Masthead';
import { Cover } from '@/components/Cover';
import { IndexTable } from '@/components/IndexTable';
import { ProductDetail } from '@/components/ProductDetail';
import { StudioGateways } from '@/components/StudioGateways';
import { IMAGES } from '@/lib/data';
import { buildMetadata, buildWebPageJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'KANT Møbelfabrik — Catalogue Nº 07',
  absoluteTitle: true,
  description:
    'Copenhagen furniture factory founded in 1987. Explore six seasonal oak, wool, linen, and travertine pieces, material craft, projects, and order slips.',
  path: '/',
  image: {
    url: IMAGES.nord,
    width: 1024,
    height: 1024,
    alt: 'Nord steam-bent oak lounge chair in Copenhagen daylight — KANT Møbelfabrik',
  },
  keywords: [
    'KANT Møbelfabrik',
    'Copenhagen furniture factory',
    'Danish oak furniture',
    'Nord lounge chair',
    'Tavola dining table',
    'Catalogue Nº 07',
  ],
});

export default function Home() {
  const webPageJsonLd = buildWebPageJsonLd({
    title: 'KANT Møbelfabrik — Catalogue Nº 07',
    description:
      'Copenhagen furniture factory founded in 1987. Explore six seasonal oak, wool, linen, and travertine pieces, material craft, projects, and order slips.',
    path: '/',
    image: IMAGES.nord,
  });

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <Masthead />
      <Cover />
      <IndexTable />
      <ProductDetail />
      <StudioGateways />
    </main>
  );
}
