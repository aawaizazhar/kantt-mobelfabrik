import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PieceDetailView } from '@/components/PieceDetailView';
import { PRODUCT_CATALOGUE, PRODUCT_LIST, ProductId } from '@/lib/data';
import {
  buildBreadcrumbJsonLd,
  buildMetadata,
  buildProductJsonLd,
  buildWebPageJsonLd,
} from '@/lib/seo';

export function generateStaticParams() {
  return PRODUCT_LIST.map(piece => ({ slug: piece.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const piece = PRODUCT_CATALOGUE[slug as ProductId];
  if (!piece) {
    return buildMetadata({
      title: 'Piece not found',
      description: 'Requested catalogue piece could not be located.',
      path: `/pieces/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${piece.no} ${piece.name} (€ ${piece.price.toLocaleString('en-US')})`,
    description: `${piece.summary} Crafted in Copenhagen (${piece.dimensions}). Lead time: ${piece.lead}.`,
    path: `/pieces/${piece.slug}`,
    image: {
      url: piece.image,
      width: 1024,
      height: 1024,
      alt: piece.imageAlt,
    },
    keywords: [
      piece.name,
      piece.category,
      piece.material,
      'Danish oak furniture',
      'KANT Møbelfabrik',
    ],
  });
}

export default async function PiecePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const piece = PRODUCT_CATALOGUE[slug as ProductId];
  if (!piece) {
    notFound();
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Catalogue', path: '/catalogue' },
    { name: piece.name, path: `/pieces/${piece.slug}` },
  ];

  const webPageJsonLd = buildWebPageJsonLd({
    title: `${piece.no} ${piece.name} — KANT Møbelfabrik`,
    description: `${piece.summary} Crafted in Copenhagen (${piece.dimensions}). Lead time: ${piece.lead}.`,
    path: `/pieces/${piece.slug}`,
    image: piece.image,
    breadcrumbs,
  });
  const productJsonLd = buildProductJsonLd(piece);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(breadcrumbs);

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="wrap pt-7 pb-4">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Catalogue', href: '/catalogue' },
            { label: `${piece.no}: ${piece.name}` },
          ]}
        />
      </div>
      <PieceDetailView piece={piece} />
    </main>
  );
}
