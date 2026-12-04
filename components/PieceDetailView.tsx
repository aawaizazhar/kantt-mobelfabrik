'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ProductSpec, PRODUCT_CATALOGUE } from '@/lib/data';
import { useStore } from '@/lib/store';
import { Button } from '@/components/Button';
import { Lightbox } from '@/components/Lightbox';

export function PieceDetailView({ piece }: { piece: ProductSpec }) {
  const { addCart } = useStore();
  const [dimsOn, setDimsOn] = useState(true);
  const [selectedFinish, setSelectedFinish] = useState(piece.finishes[0]);

  const fmt = (n: number) => '€ ' + n.toLocaleString('en-US');
  const related = piece.relatedIds.map(id => PRODUCT_CATALOGUE[id]).filter(Boolean);

  return (
    <>
      <section className="detail">
        <div className="wrap">
          <div className="detail-grid">
            <div className="detail-left">
              <span className="item-no">
                Item {piece.no} · SKU {piece.sku} · {piece.category}
              </span>
              <h1>{piece.name}</h1>
              <p>{piece.description}</p>

              <div className="mb-6">
                <span className="mono block mb-2.5">Finish specification</span>
                <div className="finish-list" role="radiogroup" aria-label="Select finish">
                  {piece.finishes.map(finish => (
                    <button
                      key={finish}
                      type="button"
                      role="radio"
                      aria-checked={selectedFinish === finish}
                      className={`finish-btn ${selectedFinish === finish ? 'active' : ''}`}
                      onClick={() => setSelectedFinish(finish)}
                    >
                      {finish}
                    </button>
                  ))}
                </div>
              </div>

              <dl className="spec">
                <div>
                  <dt>Structure</dt>
                  <span className="dots"></span>
                  <dd>{piece.frameSpec}</dd>
                </div>
                <div>
                  <dt>Surface</dt>
                  <span className="dots"></span>
                  <dd>{piece.surfaceSpec}</dd>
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
                  <dd>{piece.lead}</dd>
                </div>
                <div>
                  <dt>Warranty</dt>
                  <span className="dots"></span>
                  <dd>{piece.warranty}</dd>
                </div>
              </dl>

              <div className="detail-buy">
                <strong className="price tabular-nums">{fmt(piece.price)}</strong>
                <Button variant="primary" onClick={() => addCart(piece.id)}>
                  Add to order
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setDimsOn(!dimsOn)}
                  aria-pressed={dimsOn}
                >
                  {dimsOn ? 'Hide dimensions' : 'Draw dimensions'}
                </Button>
              </div>
              <p className="dims-hint mb-4">
                {piece.designerYear} · Selected finish: {selectedFinish}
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
                            src={item.src}
                            alt={item.alt}
                            width={900}
                            height={900}
                            priority
                            sizes="(max-width: 1060px) 100vw, 50vw"
                            referrerPolicy="no-referrer"
                            style={{ width: '100%', aspectRatio: item.aspectRatio || '1/1', objectFit: 'cover' }}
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
                        sizes="(max-width: 1060px) 100vw, 50vw"
                        referrerPolicy="no-referrer"
                        style={{ width: '100%', aspectRatio: item.aspectRatio || '1/1', objectFit: 'cover' }}
                      />
                    )}
                  </Lightbox>
                  <figcaption className="figcap">
                    <b>{item.fig}</b>
                    <span>{item.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap sec-pad">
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
              <span className="sq" aria-hidden="true"></span>Care &amp; Longevity
            </h3>
            <p>{piece.careNote}</p>
          </div>
        </div>
      </section>

      <section className="band-paper2 sec-pad">
        <div className="wrap">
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
                    sizes="(max-width: 640px) 100vw, 33vw"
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
                  <Link
                    href={`/pieces/${rel.slug}`}
                    className="mono underline underline-offset-4 hover:text-[var(--acc)]"
                  >
                    Inspect →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
