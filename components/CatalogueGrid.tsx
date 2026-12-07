'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  PRODUCT_LIST,
  ProductCategory,
  ProductId,
  resolveProductFinish,
} from '@/lib/data';
import { useStore } from '@/lib/store';
import { Button } from '@/components/Button';
import { WishlistButton } from '@/components/WishlistButton';

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Seating',
  'Tables',
  'Storage & Lighting',
];

export function CatalogueGrid() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>('All');
  const [selectedFinishes, setSelectedFinishes] = useState<Partial<Record<ProductId, string>>>({});
  const { addCart } = useStore();

  const filtered =
    activeCategory === 'All'
      ? PRODUCT_LIST
      : PRODUCT_LIST.filter(p => p.category === activeCategory);

  const fmt = (n: number) => '€ ' + n.toLocaleString('en-US');

  return (
    <section className="wrap sec-pad">
      <div className="filter-bar">
        <div className="filter-tabs" role="tablist" aria-label="Filter furniture pieces by category">
          {CATEGORIES.map(category => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-tab ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category === 'All' ? `All pieces (${PRODUCT_LIST.length})` : category}
            </button>
          ))}
        </div>
        <span className="mono">
          Showing {filtered.length} of {PRODUCT_LIST.length} pieces · Prices incl. 25% VAT
        </span>
      </div>

      <div className="cat-grid">
        {filtered.map((piece, idx) => {
          const activeVariant = resolveProductFinish(piece.id, selectedFinishes[piece.id]);
          const pieceHref = `/pieces/${piece.slug}?finish=${encodeURIComponent(activeVariant.id)}`;

          return (
            <article className="cat-card" key={piece.id} data-peek={piece.id}>
              <Link href={pieceHref} className="cat-card-media">
                <Image
                  key={`${piece.id}-${activeVariant.id}`}
                  src={activeVariant.image}
                  alt={activeVariant.imageAlt}
                  width={800}
                  height={800}
                  priority={idx < 3}
                  loading={idx >= 3 ? 'lazy' : undefined}
                  sizes="(max-width: 640px) 100vw, (max-width: 1060px) 48vw, 32vw"
                  referrerPolicy="no-referrer"
                />
              </Link>
              <div className="cat-card-meta">
                <span>
                  {piece.no} · {activeVariant.materialShort}
                </span>
                <span>{activeVariant.lead}</span>
              </div>
              <h2 className="cat-card-title">
                <Link href={pieceHref} className="hover:text-[var(--acc)] transition-colors">
                  {piece.name}
                </Link>
              </h2>
              <p className="cat-card-summary">{piece.summary}</p>

              <div className="cat-card-finishes">
                <div
                  className="cat-swatch-row"
                  role="radiogroup"
                  aria-label={`${piece.name} finish specification`}
                >
                  {piece.variants.map(variant => {
                    const isActive = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        aria-label={`${piece.name} — ${variant.label}`}
                        title={variant.label}
                        className={`cat-swatch-btn ${isActive ? 'active' : ''}`}
                        onClick={() =>
                          setSelectedFinishes(prev => ({ ...prev, [piece.id]: variant.id }))
                        }
                      >
                        <span
                          className="cat-swatch-fill"
                          style={
                            variant.secondaryHex
                              ? {
                                  background: `linear-gradient(135deg, ${variant.swatchHex} 50%, ${variant.secondaryHex} 50%)`,
                                }
                              : { background: variant.swatchHex }
                          }
                        />
                      </button>
                    );
                  })}
                  <span className="cat-swatch-sku tabular-nums">{activeVariant.sku}</span>
                </div>
                <p className="cat-swatch-label truncate">{activeVariant.label}</p>
                <dl className="cat-spec-mini">
                  <div>
                    <dt>Structure</dt>
                    <dd className="truncate" title={activeVariant.frameSpec}>
                      {activeVariant.frameSpec}
                    </dd>
                  </div>
                  <div>
                    <dt>Surface</dt>
                    <dd className="truncate" title={activeVariant.surfaceSpec}>
                      {activeVariant.surfaceSpec}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="cat-card-foot">
                <strong className="price tabular-nums">{fmt(activeVariant.price)}</strong>
                <div className="cat-card-actions">
                  <Link
                    href={pieceHref}
                    className="mono hover:text-[var(--acc)] transition-colors underline underline-offset-4"
                  >
                    Inspect
                  </Link>
                  <WishlistButton
                    id={piece.id}
                    finish={activeVariant.id}
                    name={piece.name}
                    variant="icon"
                  />
                  <Button
                    variant="icon"
                    onClick={() => addCart(piece.id, activeVariant.id)}
                    aria-label={`Add ${piece.name} (${activeVariant.label}) to order slip`}
                  >
                    +
                  </Button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
