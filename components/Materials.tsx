import React from 'react';

export function Materials() {
  return (
    <section className="wrap materials" id="materials">
      <div className="sec-top" data-reveal>
        <span className="mono">03: Materials</span><span className="mono">p. 04 · Four, and no more</span>
      </div>
      <div className="mat-grid">
        <div className="mat" data-reveal>
          <span className="m-no">M.01</span>
          <h3>Oak</h3>
          <span className="m-org">Jutland, DK</span>
          <p>
            FSC-certified; air-dried twenty-four months before we dare touch
            it.
          </p>
        </div>
        <div className="mat" data-reveal style={{ '--d': '0.08s' } as React.CSSProperties}>
          <span className="m-no">M.02</span>
          <h3>Wool</h3>
          <span className="m-org">Porto, PT</span>
          <p>
            Undyed bouclé from a mill that has woven one fabric since 1968.
          </p>
        </div>
        <div className="mat" data-reveal style={{ '--d': '0.16s' } as React.CSSProperties}>
          <span className="m-no">M.03</span>
          <h3>Linen</h3>
          <span className="m-org">Normandy, FR</span>
          <p>
            Stonewashed, never bleached. Softens with age, like a good
            argument.
          </p>
        </div>
        <div className="mat" data-reveal style={{ '--d': '0.24s' } as React.CSSProperties}>
          <span className="m-no">M.04</span>
          <h3>Travertine</h3>
          <span className="m-org">Tivoli, IT</span>
          <p>
            Honed matte by hand. Every table is a different page of the
            quarry.
          </p>
        </div>
      </div>
    </section>
  );
}
