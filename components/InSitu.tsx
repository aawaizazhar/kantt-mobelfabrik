import React from 'react';
import Image from 'next/image';

export function InSitu() {
  return (
    <section className="wrap situ" id="situ">
      <div className="sec-top" data-reveal>
        <span className="mono">04: In situ</span><span className="mono">p. 05 · Photographed on delivery day</span>
      </div>
      <div className="situ-grid">
        <figure className="s-fig s1" data-reveal>
          <Image
            src="https://image.qwenlm.ai/public_source/2ce2bf73-1a65-4552-ac93-1e453ac66d67/1fe6e8279-5290-4187-8fda-a2e63ab49e80.png"
            alt="Nord chair by a window in a Copenhagen flat"
            width={800}
            height={1000}
            sizes="(max-width: 1060px) 100vw, 33vw"
            style={{ width: '100%', height: 'auto', aspectRatio: '4/5', objectFit: 'cover' }}
          />
          <figcaption className="figcap">
            <b>Fig. 05</b><span>Item 002, Nørrebro. First coffee, second owner.</span>
          </figcaption>
        </figure>
        <figure className="s-fig s2" data-reveal style={{ '--d': '0.12s' } as React.CSSProperties}>
          <Image
            src="https://image.qwenlm.ai/public_source/2ce2bf73-1a65-4552-ac93-1e453ac66d67/11c5645b2-6dca-4152-80eb-6e5304848692.png"
            alt="Tavola table set with ceramic cups"
            width={800}
            height={800}
            sizes="(max-width: 1060px) 100vw, 33vw"
            style={{ width: '100%', height: 'auto', aspectRatio: '1/1', objectFit: 'cover' }}
          />
          <figcaption className="figcap">
            <b>Fig. 06</b><span>Item 001, Malmö. Tea for five, chairs for four, someone always stands.</span>
          </figcaption>
        </figure>
        <figure className="s-fig s3" data-reveal style={{ '--d': '0.1s' } as React.CSSProperties}>
          <Image
            src="https://image.qwenlm.ai/public_source/2ce2bf73-1a65-4552-ac93-1e453ac66d67/17fa8f64c-db76-46ef-9643-cac872e517a0.png"
            alt="Finished chairs awaiting delivery in the Refshalevej workshop"
            width={1200}
            height={500}
            sizes="(max-width: 1060px) 100vw, 33vw"
            style={{ width: '100%', height: 'auto', aspectRatio: '21/9', objectFit: 'cover' }}
          />
          <figcaption className="figcap">
            <b>Fig. 07</b><span>Refshalevej workshop, Friday. Chairs in queue for delivery; shavings swept tomorrow.</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
