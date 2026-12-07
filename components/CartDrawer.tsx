'use client';
import { useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { useStore } from '@/lib/store';
import { PRODUCT_CATALOGUE, parseVariantKey } from '@/lib/data';

export function CartDrawer() {
  const {
    isDrawerOpen,
    setDrawerOpen,
    cart,
    incCart,
    decCart,
    removeCart,
    emptyCart,
    cartTotal,
    addToast,
    cartQty,
    lastReceipt,
    setLastReceipt,
  } = useStore();

  const [customerEmail, setCustomerEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fmt = (n: number) => '€ ' + n.toLocaleString('en-US');

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!cartQty) {
      addToast('The slip is blank, add a piece first.');
      return;
    }

    const items = Object.entries(cart)
      .map(([key, quantity]) => {
        const parsed = parseVariantKey(key);
        return parsed ? { id: parsed.id, finish: parsed.variant.id, quantity } : null;
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    setSubmitting(true);

    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          customerEmail: customerEmail.trim() || undefined,
        }),
      });
      const json = await res.json();

      if (!res.ok) {
        const msg = typeof json.error === 'string' ? json.error : 'Unable to submit order slip.';
        setErrorMsg(msg);
        addToast(msg);
        return;
      }

      setLastReceipt({
        reference: json.reference,
        submittedAt: json.submittedAt,
        total: json.total,
        itemCount: json.itemCount,
      });
      emptyCart();
      setCustomerEmail('');
      addToast(`Order slip ${json.reference} noted.`);
    } catch {
      setErrorMsg('Network error submitting your order slip. Please try again.');
      addToast('Network error submitting order slip.');
    } finally {
      setSubmitting(false);
    }
  };

  const entries = Object.entries(cart)
    .map(([key, qty]) => {
      const parsed = parseVariantKey(key);
      return parsed ? { key, qty, product: PRODUCT_CATALOGUE[parsed.id], variant: parsed.variant } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return (
    <>
      <div
        className={`scrim ${isDrawerOpen ? 'open' : ''}`}
        id="scrim"
        onClick={() => setDrawerOpen(false)}
      ></div>
      <aside
        className={`drawer ${isDrawerOpen ? 'open' : ''}`}
        id="drawer"
        role="dialog"
        aria-modal="true"
        aria-hidden={!isDrawerOpen}
        aria-label="Order slip"
      >
        <div className="d-head">
          <h3>Order slip</h3>
          <span className="mono">Nº 07-0417</span>
          <button
            type="button"
            className="d-close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close order slip"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="d-body" id="dBody">
          {lastReceipt && !entries.length ? (
            <div className="d-receipt" role="status">
              <span className="mono d-rec-kicker">Order slip confirmed</span>
              <h4>Reference {lastReceipt.reference}</h4>
              <p>
                {lastReceipt.itemCount} {lastReceipt.itemCount === 1 ? 'piece' : 'pieces'} reserved
                at {fmt(lastReceipt.total)} (VAT included).
              </p>
              <p className="d-rec-note">
                Freja at our Bredgade order desk reviews every slip within one workshop day to
                confirm timber batching and delivery scheduling.
              </p>
              <div className="d-rec-actions">
                <Link
                  href="/contact"
                  className="btn-sq solid btn-block"
                  onClick={() => setDrawerOpen(false)}
                >
                  Add delivery notes →
                </Link>
                <button
                  type="button"
                  className="btn-sq btn-block"
                  onClick={() => setLastReceipt(null)}
                >
                  Start a new slip
                </button>
              </div>
            </div>
          ) : !entries.length ? (
            <div className="d-empty">
              <span className="sq" aria-hidden="true"></span>
              <p>
                The slip is blank.
                <br />
                Browse our six seasonal pieces in the catalogue.
              </p>
              <Link
                href="/catalogue"
                className="btn-sq inline-block"
                onClick={() => setDrawerOpen(false)}
              >
                Open the catalogue
              </Link>
            </div>
          ) : (
            entries.map(({ key, qty, product: p, variant }) => (
              <div className="o-item" key={key}>
                <div className="o-top">
                  <Link
                    href={`/pieces/${p.slug}?finish=${encodeURIComponent(variant.id)}`}
                    className="hover:underline"
                    onClick={() => setDrawerOpen(false)}
                  >
                    {p.no}: {p.name}
                  </Link>
                  <span className="dots"></span>
                  <span className="o-line tabular-nums">{fmt(variant.price * qty)}</span>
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
                <div className="o-bot">
                  <span className="o-qty">
                    <button
                      type="button"
                      onClick={() => decCart(key)}
                      aria-label={`Decrease quantity of ${p.name} (${variant.label})`}
                    >
                      −
                    </button>
                    <span className="tabular-nums">{qty}</span>
                    <button
                      type="button"
                      onClick={() => incCart(key)}
                      aria-label={`Increase quantity of ${p.name} (${variant.label})`}
                    >
                      +
                    </button>
                  </span>
                  <span className="o-unit tabular-nums">{fmt(variant.price)} / ea</span>
                  <button
                    type="button"
                    className="o-rm"
                    onClick={() => removeCart(key)}
                  >
                    remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <form className="d-foot" onSubmit={handlePlaceOrder}>
          <div className="t-row">
            <span>Subtotal</span>
            <span className="tabular-nums">{fmt(cartTotal)}</span>
          </div>
          <div className="t-row">
            <span>Delivery, DK</span>
            <span>Included</span>
          </div>
          <div className="t-row total">
            <span>Total, VAT incl.</span>
            <span className="tabular-nums">{fmt(cartTotal)}</span>
          </div>

          {entries.length > 0 && (
            <div className="d-email-wrap">
              <label htmlFor="drawerEmail" className="mono">
                Optional email for slip copy
              </label>
              <input
                id="drawerEmail"
                type="email"
                placeholder="your@address.dk"
                value={customerEmail}
                onChange={e => setCustomerEmail(e.target.value)}
                className="d-email-input"
              />
            </div>
          )}

          {errorMsg && (
            <p className="d-error" role="alert">
              {errorMsg}
            </p>
          )}

          <p className="d-note">White-glove delivery in Denmark. Elsewhere, we talk.</p>
          <button
            type="submit"
            className="btn-sq solid btn-block"
            disabled={submitting}
          >
            {submitting ? 'Submitting slip...' : 'Place order →'}
          </button>
        </form>
      </aside>
    </>
  );
}
