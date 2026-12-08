'use client';
import { Suspense, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ProductSpec, PRODUCT_CATALOGUE, resolveProductFinish } from '@/lib/data';
import { useStore } from '@/lib/store';
import { Button } from '@/components/Button';
import { Lightbox } from '@/components/Lightbox';
import { WishlistButton } from '@/components/WishlistButton';

function FinishQuerySync({ onSync }: { onSync: (finish: string) => void }) {
  const searchParams = useSearchParams();
  const finish = searchParams.get('finish');

  useEffect(() => {
    if (finish) {
      onSync(finish);
    }
  }, [finish, onSync]);

  return null;
}

export function PieceDetailView({
  piece,
  initialFinishId,
}: {
  piece: ProductSpec;
  initialFinishId?: string;
}) {
  const { addCart } = useStore();
  const [dimsOn, setDimsOn] = useState(true);
  const [selectedFinishId, setSelectedFinishId] = useState(
    () => resolveProductFinish(piece.id, initialFinishId).id
  );

  const activeVariant = resolveProductFinish(piece.id, selectedFinishId);
  const fmt = (n: number) => '€ ' + n.toLocaleString('en-US');
  const related = piece.relatedIds.map(id => PRODUCT_CATALOGUE[id]).filter(Boolean);

  return (
    <>
      <Suspense fallback={null}>
        <FinishQuerySync onSync={setSelectedFinishId} />
      </Suspense>
      <section className="detail">
        <div className="wrap">
          <div className="detail-grid">
            <div className="detail-left">
              <span className="item-no">
                Item {piece.no} · SKU {activeVariant.sku} · {piece.category}
              </span>
              <h1>{piece.name}</h1>
              <p>{piece.description}</p>

              <div className="mb-6">
                <div className="flex items-baseline justify-between gap-4 mb-2.5">
                  <span className="mono">Finish specification</span>
                  <span className="mono" style={{ color: 'var(--ink)' }}>
                    {activeVariant.sku}
                  </span>
                </div>
                <div className="finish-list" role="radiogroup" aria-label="Select finish">
                  {piece.variants.map(variant => {
                    const isActive = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        className={`finish-btn ${isActive ? 'active' : ''}`}
                        onClick={() => setSelectedFinishId(variant.id)}
                      >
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
                        <span>{variant.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <dl className="spec">
                <div>
                  <dt>Structure</dt>
                  <span className="dots"></span>
                  <dd>{activeVariant.frameSpec}</dd>
                </div>
                <div>
                  <dt>Surface</dt>
                  <span className="dots"></span>
                  <dd>{activeVariant.surfaceSpec}</dd>
                </div>
                <div>
                  <dt>H · W · D</dt>
                  <span className="dots"></span>
                  <dd className="tabular-nums">{piece.dimensions}</dd>
                </div>
                <div>
                  <dt>{piece.seatOrClearanceLabel}</dt>
                  <span className="dots"></span>
                  <dd className="tabular-nums">{piece.seatOrClearanceValue}</dd>
                </div>
                <div>
                  <dt>Weight</dt>
                  <span className="dots"></span>
                  <dd className="tabular-nums">{piece.weight}</dd>
                </div>
                <div>
                  <dt>Lead time</dt>
                  <span className="dots"></span>
                  <dd>{activeVariant.lead}</dd>
                </div>
                <div>
                  <dt>Warranty</dt>
                  <span className="dots"></span>
                  <dd>{piece.warranty}</dd>
                </div>
              </dl>

              <div className="detail-buy">
                <strong className="price tabular-nums">{fmt(activeVariant.price)}</strong>
                <Button variant="primary" onClick={() => addCart(piece.id, activeVariant.id)}>
                  Add to order
                </Button>
                <WishlistButton
                  id={piece.id}
                  finish={activeVariant.id}
                  name={piece.name}
                  variant="button"
                />
                <Button
                  variant="secondary"
                  onClick={() => setDimsOn(!dimsOn)}
                  aria-pressed={dimsOn}
                >
                  {dimsOn ? 'Hide dimensions' : 'Draw dimensions'}
                </Button>
              </div>
              <p className="dims-hint mb-4">
                {piece.designerYear} · Selected finish: {activeVariant.label} ({activeVariant.sku})
              </p>
              <Link
                href={`/contact?inquiry=Bespoke+Dimensions&piece=${piece.slug}`}
                className="mono underline underline-offset-4 hover:text-[var(--acc)]"
              >
                Request custom sizing or timber sample →
              </Link>
            </div>

            <div className="detail-right">
              {piece.gallery.map((item, idx) => (
                <figure
                  className={idx === 0 ? `spec-fig ${dimsOn ? 'on' : ''}` : ''}
                  key={`${piece.id}-gal-${idx}`}
                >
                  <Lightbox aspectRatio={item.aspectRatio || '1/1'}>
                    {idx === 0 ? (
                      <div className="cover-frame">
                        <span className="dim dim-x">
                          <i className="dim-label">W: {piece.widthCm} cm</i>
                        </span>
                        <span className="dim dim-y">
                          <i className="dim-label">H: {piece.heightCm} cm</i>
                        </span>
                        <div className="cover-img">
                          <Image
                            key={`${piece.id}-${activeVariant.id}`}
                            src={activeVariant.image}
                            alt={activeVariant.imageAlt}
                            width={900}
                            height={900}
                            priority
                            sizes="(max-width: 1060px) 100vw, 50vw"
                            referrerPolicy="no-referrer"
                            style={{
                              width: '100%',
                              aspectRatio: item.aspectRatio || '1/1',
                              objectFit: 'cover',
                            }}
                          />
                          <span className="dim dim-seat">
                            <i className="dim-label">
                              {piece.seatOrClearanceLabel}: {piece.seatOrClearanceValue}
                            </i>
                          </span>
                        </div>
                      </div>
                    ) : (
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={900}
                        height={900}
                        loading="lazy"
                        sizes="(max-width: 900px) 100vw, 48vw"
                        referrerPolicy="no-referrer"
                        style={{ width: '100%', aspectRatio: item.aspectRatio || '1/1', objectFit: 'cover' }}
                      />
                    )}
                  </Lightbox>
                  <figcaption className="figcap justify-between items-baseline flex-wrap">
                    <span className="flex gap-3 items-baseline">
                      <b>{item.fig}</b>
                      <span>{idx === 0 ? activeVariant.caption : item.caption}</span>
                    </span>
                    {idx === 0 && (
                      <span className="inline-flex items-center gap-2 shrink-0">
                        <span
                          className="swatch-chip"
                          aria-hidden="true"
                          style={
                            activeVariant.secondaryHex
                              ? {
                                  background: `linear-gradient(135deg, ${activeVariant.swatchHex} 50%, ${activeVariant.secondaryHex} 50%)`,
                                }
                              : { background: activeVariant.swatchHex }
                          }
                        />
                        <span>{activeVariant.label}</span>
                      </span>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap sec-pad">
        <h2 className="sr-only">Workshop Joinery &amp; Care Notes</h2>
        <div className="sec-top">
          <span className="mono">Workshop Joinery &amp; Care Notes</span>
          <Link href="/craft" className="mono hover:text-[var(--acc)]">
            Read full craft dossier →
          </Link>
        </div>
        <div className="piece-notes-grid">
          <div className="note">
            <h3>
              <span className="sq" aria-hidden="true"></span>Joinery &amp; Construction
            </h3>
            <p>{piece.joineryNote}</p>
          </div>
          <div className="note">
            <h3>
              <span className="sq" aria-hidden="true"></span>Care for {activeVariant.label}
            </h3>
            <p>{activeVariant.careNote}</p>
          </div>
        </div>
      </section>

      <section className="band-paper2 sec-pad">
        <div className="wrap">
          <h2 className="sr-only">Companion Pieces</h2>
          <div className="sec-top">
            <span className="mono">Companion Pieces</span>
            <Link href="/catalogue" className="mono hover:text-[var(--acc)]">
              All six seasonal pieces →
            </Link>
          </div>
          <div className="cat-grid">
            {related.map(rel => (
              <article className="cat-card" key={rel.id} data-peek={rel.id}>
                <Link href={`/pieces/${rel.slug}`} className="cat-card-media">
                  <Image
                    src={rel.image}
                    alt={rel.imageAlt}
                    width={800}
                    height={800}
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1060px) 48vw, 32vw"
                    referrerPolicy="no-referrer"
                  />
                </Link>
                <div className="cat-card-meta">
                  <span>
                    {rel.no} · {rel.material}
                  </span>
                  <span>{rel.lead}</span>
                </div>
                <h3 className="cat-card-title">
                  <Link href={`/pieces/${rel.slug}`} className="hover:text-[var(--acc)]">
                    {rel.name}
                  </Link>
                </h3>
                <div className="cat-card-foot">
                  <strong className="price tabular-nums">{fmt(rel.price)}</strong>
                  <div className="cat-card-actions">
                    <Link
                      href={`/pieces/${rel.slug}`}
                      className="mono underline underline-offset-4 hover:text-[var(--acc)]"
                    >
                      Inspect
                    </Link>
                    <WishlistButton id={rel.id} name={rel.name} variant="icon" />
                    <Button
                      variant="icon"
                      onClick={() => addCart(rel.id)}
                      aria-label={`Add ${rel.name} to order slip`}
                    >
                      +
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
