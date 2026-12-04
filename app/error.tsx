'use client';
import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="wrap sec-pad" style={{ minHeight: '65vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="sec-top">
        <span className="mono">Workshop Notice · Error 500</span>
        <span className="mono">KANT Møbelfabrik</span>
      </div>
      <h1 className="text-4xl font-bold mb-4">An unexpected fault occurred in the workshop.</h1>
      <p className="text-[var(--ink2)] max-w-xl mb-8">
        We have logged the event. You may attempt to re-examine the bench or return to the cover spread.
      </p>
      <div className="flex flex-wrap gap-4">
        <button type="button" onClick={() => reset()} className="btn-sq solid">
          Retry bench action →
        </button>
        <Link href="/" className="btn-sq">
          Return to cover
        </Link>
      </div>
    </main>
  );
}
