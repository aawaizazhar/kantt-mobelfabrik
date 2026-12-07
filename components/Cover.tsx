'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { IMAGES, PRODUCTS, POLICY } from '@/lib/data';
import { Button } from '@/components/Button';
import { Lightbox } from '@/components/Lightbox';
import { WishlistButton } from '@/components/WishlistButton';

export function Cover() {
  const { addCart } = useStore();

  return (
    <section className="wrap cover">
      <aside className="cover-side">
        <p className="intro" data-reveal>
          KANT makes eleven pieces of furniture and revises them the way
          dictionaries are revised, <b>slowly, and only when wrong.</b> Oak
          from Jutland, wool from Porto, stone from Tivoli. Nothing seasonal;
          everything repaired.
        </p>
        <nav className="toc" data-reveal style={{ '--d': '0.1s' } as React.CSSProperties} aria-label="Catalogue contents">
          <Link className="toc-row" href="/catalogue">
            <span>01: Full Catalogue</span>
            <span className="dots"></span>
            <span>06 pcs</span>
          </Link>
          <Link className="toc-row" href="/pieces/nord">
            <span>02: Item 002 · Nord</span>
            <span className="dots"></span>
            <span>Detail</span>
          </Link>
          <Link className="toc-row" href="/craft">
            <span>03: Craft &amp; Materials</span>
            <span className="dots"></span>
            <span>04 mat</span>
          </Link>
          <Link className="toc-row" href="/projects">
            <span>04: Case Studies</span>
            <span className="dots"></span>
            <span>04 proj</span>
          </Link>
          <Link className="toc-row" href="/about">
            <span>05: Workshop, Est. 1987</span>
            <span className="dots"></span>
            <span>Story</span>
          </Link>
          <Link className="toc-row" href="/contact">
            <span>06: Order Desk &amp; FAQ</span>
            <span className="dots"></span>
            <span>Inquire</span>
          </Link>
        </nav>
        <p className="mono cover-order" data-reveal style={{ '--d': '0.2s' } as React.CSSProperties}>
          Order desk: +45 31 12 87 07
          <br />
          Tue–Sat, 10–18 · hej@kant.moebel
        </p>
      </aside>

      <figure>
        <Lightbox aspectRatio="5/4">
          <div className="cover-frame" data-reveal>
            <span className="dim dim-x">
              <i className="dim-label">W: 72 cm</i>
            </span>
            <span className="dim dim-y">
              <i className="dim-label">H: 84 cm</i>
            </span>
            <div className="cover-img">
              <Image
                src={IMAGES.nord}
                alt="Nord lounge chair, steam-bent oak with undyed wool bouclé"
                width={1000}
                height={800}
                priority
                sizes="(max-width: 1060px) 100vw, 60vw"
                referrerPolicy="no-referrer"
                style={{ width: '100%', aspectRatio: '5/4', objectFit: 'cover' }}
              />
              <span className="dim dim-seat">
                <i className="dim-label">Seat: 41 cm</i>
              </span>
            </div>
          </div>
        </Lightbox>
        <figcaption className="cover-cap" data-reveal style={{ '--d': '0.15s' } as React.CSSProperties}>
          <span className="mono fig">
            Fig. 01: Nord lounge chair, three-quarter view.{' '}
            <Link href="/pieces/nord" className="underline hover:text-[var(--acc)]">
              Inspect specifications →
            </Link>
          </span>
          <div className="flex flex-col items-end gap-2.5">
            <span className="cap-right">
              <strong className="price tabular-nums">€ 1,240</strong>
              <WishlistButton id="nord" name="Nord lounge chair" variant="button" />
              <Button variant="primary" onClick={() => addCart('nord')}>
                Add to order
              </Button>
            </span>
            <span className="dims-hint text-right" style={{ fontSize: '10px' }}>
              {POLICY.warrantyShort} · {PRODUCTS.nord.lead} lead · {POLICY.deliveryShort}
            </span>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}
