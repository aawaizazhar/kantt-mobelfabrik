'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ background: '#f1efe9', color: '#161614', padding: '40px', fontFamily: 'sans-serif' }}>
        <main style={{ maxWidth: '600px', margin: '80px auto' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '16px' }}>
            Application Error
          </h1>
          <p style={{ marginBottom: '20px', color: '#4f4c47' }}>
            An unexpected workshop error occurred. Please retry or return to the cover page.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              background: '#161614',
              color: '#f1efe9',
              padding: '10px 20px',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'monospace',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}
          >
            Retry application
          </button>
        </main>
      </body>
    </html>
  );
}
