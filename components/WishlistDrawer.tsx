'use client';
import Image from 'next/image';
import Link from 'next/link';
import { X } from 'lucide-react';
import { useStore } from '@/lib/store';
import { PRODUCT_CATALOGUE, parseVariantKey } from '@/lib/data';

export function WishlistDrawer() {
  const {
    isWishlistOpen,
    setWishlistOpen,
    setDrawerOpen,
    wishlist,
    wishlistCount,
    wishlistTotal,
    cartQty,
    removeWishlist,
    clearWishlist,
    moveWishlistToCart,
  } = useStore();

  const fmt = (n: number) => '€ ' + n.toLocaleString('en-US');

  const entries = wishlist
    .map(key => {
      const parsed = parseVariantKey(key);
      return parsed ? { key, product: PRODUCT_CATALOGUE[parsed.id], variant: parsed.variant } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return (
    <>
      <div
        className={`scrim ${isWishlistOpen ? 'open' : ''}`}
        id="wishlistScrim"
        onClick={() => setWishlistOpen(false)}
      ></div>
      <aside
        className={`drawer ${isWishlistOpen ? 'open' : ''}`}
        id="wishlistDrawer"
        role="dialog"
        aria-modal="true"
        aria-hidden={!isWishlistOpen}
        aria-label="Saved pieces"
      >
        <div className="d-head">
          <h3>Saved pieces</h3>
          <span className="mono tabular-nums">
            {wishlistCount} {wishlistCount === 1 ? 'piece' : 'pieces'}
          </span>
          <button
            type="button"
            className="d-close"
            onClick={() => setWishlistOpen(false)}
            aria-label="Close saved pieces"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="d-body" id="wishlistBody">
          {!entries.length ? (
            <div className="d-empty">
              <span className="sq" aria-hidden="true"></span>
              <p>
                No saved pieces yet.
                <br />
                Bookmark any piece across the index or catalogue to hold it here.
              </p>
              <Link
                href="/catalogue"
                className="btn-sq inline-block whitespace-nowrap"
                onClick={() => setWishlistOpen(false)}
              >
                Open the catalogue
              </Link>
            </div>
          ) : (
            entries.map(({ key, product: p, variant }) => {
              const pieceHref = `/pieces/${p.slug}?finish=${encodeURIComponent(variant.id)}`;
              return (
                <div className="w-item" key={key}>
                  <Link
                    href={pieceHref}
                    className="w-thumb"
                    onClick={() => setWishlistOpen(false)}
                    aria-label={`Inspect ${p.name} in ${variant.label}`}
                  >
                    <Image
                      src={p.image}
                      alt={`${p.imageAlt} — ${variant.label}`}
                      width={76}
                      height={76}
                      sizes="76px"
                      referrerPolicy="no-referrer"
                      style={{ filter: variant.photoFilter }}
                    />
                  </Link>
                  <div className="w-main">
                    <div className="o-top">
                      <Link
                        href={pieceHref}
                        className="hover:underline"
                        onClick={() => setWishlistOpen(false)}
                      >
                        {p.no}: {p.name}
                      </Link>
                      <span className="dots"></span>
                      <span className="o-line tabular-nums whitespace-nowrap">
                        {fmt(variant.price)}
                      </span>
                    </div>
                    <div className="o-finish">
                      <span
                        className="swatch-chip"
                        aria-hidden="true"
                        style={
                          variant.secondaryHex
                            ? {
                                background: `linear-gradient(135deg, ${variant.swatchHex} 50%, ${variant.secondaryHex} 50%)`,
                              }
                            : { background: variant.swatchHex }
                        }
                      />
                      <span>
                        {variant.label} · {variant.sku}
                      </span>
                    </div>
                    <p className="w-meta">
                      {variant.materialShort} · {variant.lead}
                    </p>
                    <div className="w-actions">
                      <button
                        type="button"
                        className="btn-sq w-move whitespace-nowrap"
                        onClick={() => moveWishlistToCart(key)}
                      >
                        Move to slip →
                      </button>
                      <button
                        type="button"
                        className="o-rm whitespace-nowrap"
                        onClick={() => removeWishlist(key)}
                      >
                        remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="d-foot">
          <div className="t-row">
            <span>Saved items</span>
            <span className="tabular-nums">{wishlistCount}</span>
          </div>
          <div className="t-row total">
            <span>Reference value</span>
            <span className="tabular-nums">{fmt(wishlistTotal)}</span>
          </div>
          <p className="d-note">Saved locally in your browser across visits.</p>

          {entries.length > 0 ? (
            <div className="w-foot-actions">
              <button
                type="button"
                className="btn-sq solid flex-1 whitespace-nowrap"
                onClick={() => setDrawerOpen(true)}
              >
                Order slip ({cartQty}) →
              </button>
              <button
                type="button"
                className="btn-sq whitespace-nowrap shrink-0"
                onClick={clearWishlist}
              >
                Clear all
              </button>
            </div>
          ) : (
            <Link
              href="/catalogue"
              className="btn-sq btn-block block whitespace-nowrap"
              onClick={() => setWishlistOpen(false)}
            >
              Browse seasonal index →
            </Link>
          )}
        </div>
      </aside>
    </>
  );
}
