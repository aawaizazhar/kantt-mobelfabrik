'use client';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { ProductId, PRODUCT_LIST } from '@/lib/data';
import { Button } from '@/components/Button';
import { WishlistButton } from '@/components/WishlistButton';

export function IndexTable() {
  const { addCart } = useStore();

  const handleAdd = (e: React.MouseEvent, id: ProductId) => {
    e.stopPropagation();
    addCart(id);
    const row = e.currentTarget.closest('.row') as HTMLElement;
    if (row) {
      row.classList.remove('flash');
      void row.offsetWidth;
      row.classList.add('flash');
    }
  };

  const fmt = (n: number) => '€ ' + n.toLocaleString('en-US');

  return (
    <section className="wrap index" id="index">
      <h2 className="sr-only">The Seasonal Index</h2>
      <div className="sec-top" data-reveal>
        <span className="mono">01: The seasonal index</span>
        <Link href="/catalogue" className="mono hover:text-[var(--acc)] transition-colors">
          Open full catalogue →
        </Link>
      </div>
      <div className="thead hidden sm:grid" data-reveal>
        <span>Nº</span>
        <span>Piece</span>
        <span className="h-mat">Material</span>
        <span className="h-lead">Lead time</span>
        <span>Price</span>
        <span></span>
      </div>
      <ul>
        {PRODUCT_LIST.map(p => (
          <li className="row group" data-peek={p.id} data-reveal key={p.id}>
            <div className="hidden sm:contents">
              <span className="r-no tabular-nums">{p.no}</span>
              <Link href={`/pieces/${p.slug}`} className="r-name hover:text-[var(--acc)] transition-colors">
                {p.name}
              </Link>
              <span className="r-mat">{p.material}</span>
              <span className="r-lead">{p.lead}</span>
              <span className="r-price tabular-nums">{fmt(p.price)}</span>
              <div className="r-acts">
                <WishlistButton id={p.id} name={p.name} variant="icon" />
                <Button
                  variant="icon"
                  onClick={e => handleAdd(e, p.id)}
                  aria-label={`Add ${p.name} to order`}
                >
                  +
                </Button>
              </div>
            </div>

            <div className="flex flex-col sm:hidden w-full gap-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="r-no block mb-1 tabular-nums">{p.no}</span>
                  <Link href={`/pieces/${p.slug}`} className="r-name block underline underline-offset-4">
                    {p.name}
                  </Link>
                </div>
                <span className="r-price font-medium tabular-nums">{fmt(p.price)}</span>
              </div>
              <div className="flex justify-between items-end">
                <div className="flex flex-col gap-0.5">
                  <span className="r-mat">{p.material}</span>
                  <span className="r-lead">Lead time: {p.lead}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <WishlistButton id={p.id} name={p.name} variant="icon" />
                  <Button
                    variant="primary"
                    onClick={e => handleAdd(e, p.id)}
                    aria-label={`Add ${p.name} to order`}
                  >
                    + Add to Order
                  </Button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-4 mt-5">
        <p className="index-note m-0" data-reveal>
          <b>■</b> Hover a line to preview or select any piece name to open full dimensions and finishes.
        </p>
        <Link href="/catalogue" className="btn-sq whitespace-nowrap">
          Browse &amp; filter catalogue →
        </Link>
      </div>
    </section>
  );
}
