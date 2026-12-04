import React from 'react';

export function Notes() {
  return (
    <section className="wrap notes" id="notes">
      <div className="sec-top" data-reveal>
        <span className="mono">05: Notes &amp; order desk</span><span className="mono">p. 06 · Fine print, plainly</span>
      </div>
      <div className="note-grid">
        <div className="note" data-reveal>
          <h3><span className="sq"></span>Delivery</h3>
          <p>
            Two of us carry it in, unwrap it, and take the packing away.
            Flat-pack available on request; we will comply, and we will
            remember.
          </p>
        </div>
        <div className="note" data-reveal style={{ '--d': '0.1s' } as React.CSSProperties}>
          <h3><span className="sq"></span>Warranty</h3>
          <p>
            Fifteen years on frames and joints, longer in practice. Repairs
            are free for life; we genuinely like seeing old chairs come home.
          </p>
        </div>
        <div className="note" data-reveal style={{ '--d': '0.2s' } as React.CSSProperties}>
          <h3><span className="sq"></span>Care</h3>
          <p>
            A damp cloth. Occasionally, linseed oil. Never a lifestyle
            product. Oak darkens; that is the point of oak.
          </p>
        </div>
      </div>
    </section>
  );
}
