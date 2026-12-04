import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CatalogueGrid } from '@/components/CatalogueGrid';
import { PRODUCT_LIST, STUDIO_INFO } from '@/lib/data';
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Catalogue Nº 07 — Full Collection',
  description:
    'Browse all six seasonal KANT Møbelfabrik furniture pieces crafted in Jutland oak, Porto wool, Normandy linen, and Tivoli travertine.',
  path: '/catalogue',
});

export default function CataloguePage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Catalogue', path: '/catalogue' },
  ]);

  return (
    <main id="top">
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
          <div className="sec-top">
            <span className="mono">Quick Specification Ledger</span>
            <Link href="/contact?inquiry=Swatch+Sample+Request" className="mono hover:text-[var(--acc)]">
              Request timber &amp; textile swatches →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--ink)] mono">
                  <th className="py-3 pr-4">Nº</th>
                  <th className="py-3 pr-4">Piece</th>
                  <th className="py-3 pr-4">SKU</th>
                  <th className="py-3 pr-4">Dimensions (H·W·D)</th>
                  <th className="py-3 pr-4">Weight</th>
                  <th className="py-3 pr-4">Lead time</th>
                  <th className="py-3 text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                {PRODUCT_LIST.map(piece => (
                  <tr key={piece.id} className="border-b border-[var(--line)]">
                    <td className="py-4 pr-4 mono tabular-nums">{piece.no}</td>
                    <td className="py-4 pr-4 font-semibold">
                      <Link href={`/pieces/${piece.slug}`} className="hover:text-[var(--acc)] underline underline-offset-4">
                        {piece.name}
                      </Link>
                    </td>
                    <td className="py-4 pr-4 mono">{piece.sku}</td>
                    <td className="py-4 pr-4 mono tabular-nums">{piece.dimensions}</td>
                    <td className="py-4 pr-4 mono tabular-nums">{piece.weight}</td>
                    <td className="py-4 pr-4 mono">{piece.lead}</td>
                    <td className="py-4 text-right mono tabular-nums font-medium">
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
