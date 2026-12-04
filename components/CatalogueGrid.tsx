'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PRODUCT_LIST, ProductCategory } from '@/lib/data';
import { useStore } from '@/lib/store';
import { Button } from '@/components/Button';

const CATEGORIES: ('All' | ProductCategory)[] = [
  'All',
  'Seating',
  'Tables',
  'Storage & Lighting',
];

export function CatalogueGrid() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>('All');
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
        {filtered.map(piece => (
          <article className="cat-card" key={piece.id} data-peek={piece.id}>
            <Link href={`/pieces/${piece.slug}`} className="cat-card-media">
              <Image
                src={piece.image}
                alt={piece.imageAlt}
                width={800}
                height={800}
                sizes="(max-width: 640px) 100vw, (max-width: 1060px) 50vw, 33vw"
                referrerPolicy="no-referrer"
              />
            </Link>
            <div className="cat-card-meta">
              <span>
                {piece.no} · {piece.category}
              </span>
              <span>{piece.lead}</span>
            </div>
            <h2 className="cat-card-title">
              <Link href={`/pieces/${piece.slug}`} className="hover:text-[var(--acc)] transition-colors">
                {piece.name}
              </Link>
            </h2>
            <p className="cat-card-summary">{piece.summary}</p>
            <div className="cat-card-foot">
              <strong className="price tabular-nums">{fmt(piece.price)}</strong>
              <div className="cat-card-actions">
                <Link
                  href={`/pieces/${piece.slug}`}
                  className="mono hover:text-[var(--acc)] transition-colors underline underline-offset-4"
                >
                  Inspect
                </Link>
                <Button
                  variant="icon"
                  onClick={() => addCart(piece.id)}
                  aria-label={`Add ${piece.name} to order slip`}
                >
                  +
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
