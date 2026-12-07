'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { Button } from '@/components/Button';
import { Lightbox } from '@/components/Lightbox';
import { WishlistButton } from '@/components/WishlistButton';

export function ProductDetail() {
  const { addCart } = useStore();
  const [dimsOn, setDimsOn] = useState(false);

  return (
    <section className="detail" id="detail">
      <div className="wrap">
        <div className="sec-top" data-reveal>
          <span className="mono">02: Item in detail</span><span className="mono">p. 03</span>
        </div>
        <div className="detail-grid">
          <div className="detail-left">
            <span className="item-no" data-reveal>Item 002 · SKU K-002-B</span>
            <h2 data-reveal style={{ '--d': '0.08s' } as React.CSSProperties}>Nord lounge chair</h2>
            <p data-reveal style={{ '--d': '0.16s' } as React.CSSProperties}>
              Bent, not cut. The frame is steamed for four hours and persuaded
              into shape by hand, which is why no two chairs creak in quite
              the same key.
            </p>
            <dl className="spec" data-reveal style={{ '--d': '0.22s' } as React.CSSProperties}>
              <div>
                <dt>Frame</dt>
                <span className="dots"></span>
                <dd>Steam-bent oak, oiled</dd>
              </div>
              <div>
                <dt>Upholstery</dt>
                <span className="dots"></span>
                <dd>Undyed wool bouclé</dd>
              </div>
              <div>
                <dt>H · W · D</dt>
                <span className="dots"></span>
                <dd>84 · 72 · 78 cm</dd>
              </div>
              <div>
                <dt>Seat height</dt>
                <span className="dots"></span>
                <dd>41 cm</dd>
              </div>
              <div>
                <dt>Weight</dt>
                <span className="dots"></span>
                <dd>14 kg</dd>
              </div>
              <div>
                <dt>Warranty</dt>
                <span className="dots"></span>
                <dd>15 years, then we still answer</dd>
              </div>
            </dl>
            <div className="detail-buy" data-reveal style={{ '--d': '0.28s' } as React.CSSProperties}>
              <strong className="price">€ 1,240</strong>
              <Button variant="primary" onClick={() => addCart('nord')}>
                Add to order
              </Button>
              <WishlistButton id="nord" name="Nord lounge chair" variant="button" />
              <Button 
                variant="secondary"
                onClick={() => setDimsOn(!dimsOn)} 
                aria-pressed={dimsOn ? "true" : "false"}
              >
                {dimsOn ? 'Hide dimensions' : 'Draw dimensions'}
              </Button>
            </div>
            <p className="dims-hint" data-reveal style={{ '--d': '0.34s' } as React.CSSProperties}>
              Leads open over fig. 02, as drawn in the workshop, 1987.{' '}
              <Link href="/pieces/nord" className="underline hover:text-[var(--acc)]">
                Open full Nord dossier →
              </Link>
            </p>
          </div>

          <div className="detail-right">
            <figure className={`spec-fig ${dimsOn ? 'on' : ''}`} id="specFig" data-reveal>
              <Lightbox aspectRatio="1/1">
                <div className="cover-frame">
                  <span className="dim dim-x"><i className="dim-label">W: 72 cm</i></span>
                  <span className="dim dim-y"><i className="dim-label">H: 84 cm</i></span>
                  <div className="cover-img">
                    <Image
                      src="https://image.qwenlm.ai/public_source/2ce2bf73-1a65-4552-ac93-1e453ac66d67/119a7c919-0bf1-4977-afdf-16aff5910f3a.png"
                      alt="Nord lounge chair, three-quarter view"
                      width={800}
                      height={800}
                      sizes="(max-width: 1060px) 100vw, 50vw"
                      referrerPolicy="no-referrer"
                      style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover' }}
                    />
                    <span className="dim dim-seat"><i className="dim-label">Seat: 41 cm</i></span>
                  </div>
                </div>
              </Lightbox>
              <figcaption className="figcap">
                <b>Fig. 02</b><span>Nord chair, three-quarter view. Dimensions as measured, not as marketed.</span>
              </figcaption>
            </figure>
            <figure data-reveal>
              <Lightbox aspectRatio="1/1">
                <Image
                  src="https://image.qwenlm.ai/public_source/2ce2bf73-1a65-4552-ac93-1e453ac66d67/15da6765e-c2f8-4bfe-a129-e5edb31f7cd1.png"
                  alt="Wedged tenon joint on the Nord armrest"
                  width={800}
                  height={800}
                  sizes="(max-width: 1060px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover' }}
                />
              </Lightbox>
              <figcaption className="figcap">
                <b>Fig. 03</b><span>Wedged tenon, armrest. Glued once, held forever.</span>
              </figcaption>
            </figure>
            <figure data-reveal>
              <Lightbox aspectRatio="1/1">
                <Image
                  src="https://image.qwenlm.ai/public_source/2ce2bf73-1a65-4552-ac93-1e453ac66d67/136ecd71d-561d-42c0-ab8f-1bc5659efc4a.png"
                  alt="Undyed wool bouclé, macro"
                  width={800}
                  height={800}
                  sizes="(max-width: 1060px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover' }}
                />
              </Lightbox>
              <figcaption className="figcap">
                <b>Fig. 04</b><span>Undyed bouclé, loom-fresh from Porto. It pills once, then behaves.</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
