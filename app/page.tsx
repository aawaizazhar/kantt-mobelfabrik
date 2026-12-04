import type { Metadata } from 'next';
import { Masthead } from '@/components/Masthead';
import { Cover } from '@/components/Cover';
import { IndexTable } from '@/components/IndexTable';
import { ProductDetail } from '@/components/ProductDetail';
import { StudioGateways } from '@/components/StudioGateways';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'KANT Møbelfabrik — Catalogue Nº 07',
  description:
    'KANT Møbelfabrik in Copenhagen. Explore six seasonal oak, linen, wool, and travertine pieces, material craft, architectural projects, and direct order slips.',
  path: '/',
});

export default function Home() {
  return (
    <main id="top">
      <Masthead />
      <Cover />
      <IndexTable />
      <ProductDetail />
      <StudioGateways />
    </main>
  );
}
