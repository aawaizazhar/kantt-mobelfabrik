import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CatalogueGrid } from '@/components/CatalogueGrid';
import { IMAGES, PRODUCT_LIST, STUDIO_INFO } from '@/lib/data';
import {
  buildBreadcrumbJsonLd,
  buildCatalogueCollectionJsonLd,
  buildMetadata,
} from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Catalogue Nº 07 — Full Collection',
  description:
    'Browse all six seasonal KANT Møbelfabrik furniture pieces crafted in Jutland oak, Porto wool, Normandy linen, and Tivoli travertine.',
  path: '/catalogue',
  image: {
    url: IMAGES.tavola,
    width: 1024,
    height: 1024,
    alt: 'Tavola solid Jutland oak dining table by KANT Møbelfabrik',
  },
  keywords: [
    'KANT Møbelfabrik catalogue',
    'Danish oak dining tables',
    'steam-bent oak chairs',
    'Scandinavian modular shelving',
    'travertine coffee tables',
  ],
});

export default function CataloguePage() {
  const collectionJsonLd = buildCatalogueCollectionJsonLd();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Catalogue', path: '/catalogue' },
  ]);

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <header className="wrap page-head">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Catalogue' }]} />
        <div className="page-head-grid">
          <div>
            <span className="mono page-kicker">
              {STUDIO_INFO.issue} · {STUDIO_INFO.season}
            </span>
            <h1 className="page-title">The Seasonal Catalogue</h1>
          </div>
          <div>
            <p className="page-lead">
              Six pieces from our permanent eleven-piece workshop archive, built to order in
              Copenhagen or stocked in small runs. Select any piece for full joinery notes, finish
              options, and exact measurements.
            </p>
            <div className="page-meta-line">
              <span>25% VAT included</span>
              <span>·</span>
              <span>15-year structural warranty</span>
              <span>·</span>
              <span>Custom table spans available</span>
            </div>
          </div>
        </div>
      </header>

      <CatalogueGrid />

      <section className="band-paper2 sec-pad">
        <div className="wrap">
          <h2 className="sr-only">Quick Specification Ledger</h2>
          <div className="sec-top flex-wrap">
            <span className="mono">Quick Specification Ledger</span>
            <Link href="/contact?inquiry=Swatch+Sample+Request" className="mono hover:text-[var(--acc)]">
              Request timber &amp; textile swatches →
            </Link>
          </div>

          <div className="md:hidden border-t border-[var(--ink)]">
            {PRODUCT_LIST.map(piece => (
              <article key={piece.id} className="py-4 border-b border-[var(--line)]">
                <div className="flex items-baseline justify-between gap-3 mb-2.5">
                  <div className="flex items-baseline gap-2.5 min-w-0">
                    <span className="mono tabular-nums shrink-0" style={{ color: 'var(--acc)' }}>
                      {piece.no}
                    </span>
                    <Link
                      href={`/pieces/${piece.slug}`}
                      className="font-semibold text-[16px] underline underline-offset-4 hover:text-[var(--acc)] truncate"
                    >
                      {piece.name}
                    </Link>
                  </div>
                  <strong className="mono tabular-nums font-medium whitespace-nowrap shrink-0" style={{ color: 'var(--ink)' }}>
                    € {piece.price.toLocaleString('en-US')}
                  </strong>
                </div>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                  <div className="flex items-baseline justify-between gap-2 border-b border-dotted border-[var(--line)] pb-1">
                    <dt className="mono">SKU</dt>
                    <dd className="mono tabular-nums" style={{ color: 'var(--ink)' }}>
                      {piece.sku}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 border-b border-dotted border-[var(--line)] pb-1">
                    <dt className="mono">Lead</dt>
                    <dd className="mono tabular-nums whitespace-nowrap" style={{ color: 'var(--ink)' }}>
                      {piece.lead}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <dt className="mono">H·W·D</dt>
                    <dd className="mono tabular-nums whitespace-nowrap" style={{ color: 'var(--ink)' }}>
                      {piece.dimensions}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <dt className="mono">Weight</dt>
                    <dd className="mono tabular-nums whitespace-nowrap" style={{ color: 'var(--ink)' }}>
                      {piece.weight}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--ink)] mono">
                  <th className="py-3 pr-4 whitespace-nowrap">Nº</th>
                  <th className="py-3 pr-4 whitespace-nowrap">Piece</th>
                  <th className="py-3 pr-4 whitespace-nowrap">SKU</th>
                  <th className="py-3 pr-4 whitespace-nowrap">Dimensions (H·W·D)</th>
                  <th className="py-3 pr-4 whitespace-nowrap">Weight</th>
                  <th className="py-3 pr-4 whitespace-nowrap">Lead time</th>
                  <th className="py-3 text-right whitespace-nowrap">Price</th>
                </tr>
              </thead>
              <tbody>
                {PRODUCT_LIST.map(piece => (
                  <tr key={piece.id} className="border-b border-[var(--line)]">
                    <td className="py-4 pr-4 mono tabular-nums whitespace-nowrap">{piece.no}</td>
                    <td className="py-4 pr-4 font-semibold whitespace-nowrap">
                      <Link href={`/pieces/${piece.slug}`} className="hover:text-[var(--acc)] underline underline-offset-4">
                        {piece.name}
                      </Link>
                    </td>
                    <td className="py-4 pr-4 mono whitespace-nowrap">{piece.sku}</td>
                    <td className="py-4 pr-4 mono tabular-nums whitespace-nowrap">{piece.dimensions}</td>
                    <td className="py-4 pr-4 mono tabular-nums whitespace-nowrap">{piece.weight}</td>
                    <td className="py-4 pr-4 mono whitespace-nowrap">{piece.lead}</td>
                    <td className="py-4 text-right mono tabular-nums font-medium whitespace-nowrap">
                      € {piece.price.toLocaleString('en-US')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
