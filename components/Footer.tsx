'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { STUDIO_INFO } from '@/lib/data';

export function Footer() {
  const { addToast } = useStore();
  const [email, setEmail] = useState('');
  const [doneRef, setDoneRef] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      addToast("That address won't survive the post.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/catalogue-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: v }),
      });
      const json = await res.json();
      if (!res.ok) {
        addToast(json.error || "That address won't survive the post.");
        return;
      }
      setDoneRef(json.reference);
      addToast('Catalogue Nº 07 requested by post.');
    } catch {
      addToast('Unable to send request right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer id="desk">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <h2>Order desk</h2>
            <address className="not-italic">
              <p>
                {STUDIO_INFO.showroomAddress}
                <br />
                <a href="tel:+4531128707" className="foot-inline-link">
                  {STUDIO_INFO.phone}
                </a>
                <br />
                <a href={`mailto:${STUDIO_INFO.email}`} className="foot-inline-link">
                  {STUDIO_INFO.email}
                </a>
                <br />
                {STUDIO_INFO.hours}
              </p>
            </address>
          </div>
          <div>
            <h2>Catalogue &amp; Craft</h2>
            <Link href="/catalogue">All seasonal pieces</Link>
            <Link href="/pieces/nord">Item 002: Nord chair</Link>
            <Link href="/craft">Materials &amp; joinery</Link>
            <Link href="/projects">Architectural projects</Link>
          </div>
          <div>
            <h2>Workshop</h2>
            <Link href="/about">Refshalevej 167, Est. 1987</Link>
            <Link href="/contact">Visits by appointment</Link>
            <Link href="/contact#faq">Shipping &amp; assembly FAQ</Link>
            <Link href="/contact">Repairs &amp; re-oiling</Link>
          </div>
          <div>
            <h2>Catalogue by post</h2>
            <p style={{ marginBottom: '10px' }}>
              Nº 07, printed on paper, posted monthly.
            </p>
            {!doneRef ? (
              <form className="cat-form" id="catForm" noValidate onSubmit={handleSubmit}>
                <input
                  type="email"
                  id="catEmail"
                  placeholder="your@address.dk"
                  aria-label="Email address"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
                <button type="submit" disabled={submitting}>
                  {submitting ? '...' : 'Request →'}
                </button>
              </form>
            ) : (
              <p className="cat-done" id="catDone">
                ■ Noted ({doneRef}). Nº 07 is on its way.
              </p>
            )}
          </div>
        </div>
        <div className="giant" aria-hidden="true">
          KANT
        </div>
        <div className="colophon">
          <span>
            © 1987–2025 {STUDIO_INFO.brand} · CVR {STUDIO_INFO.cvr}
          </span>
          <span>Set in Archivo &amp; IBM Plex Mono · Cat. Nº 07, printed Jan 2025</span>
        </div>
      </div>
    </footer>
  );
}
