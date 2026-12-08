'use client';
import { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { PRODUCT_LIST, ProductId, PRODUCT_CATALOGUE } from '@/lib/data';
import { useStore } from '@/lib/store';

const INQUIRY_TYPES = [
  'General & Showroom Visit',
  'Bespoke Dimensions',
  'Trade & Architectural Spec',
  'Repair & Re-oiling',
  'Swatch Sample Request',
] as const;

interface InquiryReceipt {
  reference: string;
  responseWindow: string;
  summary: {
    name: string;
    email: string;
    inquiryType: string;
    piece: string;
    dimensions: string;
  };
}

function InquiryQuerySync({
  onSync,
}: {
  onSync: (inquiry: string | null, piece: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const inquiry = searchParams.get('inquiry');
  const piece = searchParams.get('piece');

  useEffect(() => {
    if (inquiry || piece) {
      onSync(inquiry, piece);
    }
  }, [inquiry, piece, onSync]);

  return null;
}

export function ContactForm({
  initialInquiry,
  initialPiece,
}: {
  initialInquiry?: string;
  initialPiece?: string;
}) {
  const { addToast } = useStore();
  const validInitialInquiry = INQUIRY_TYPES.includes(initialInquiry as (typeof INQUIRY_TYPES)[number])
    ? initialInquiry!
    : INQUIRY_TYPES[0];
  const validInitialPiece = initialPiece && initialPiece in PRODUCT_CATALOGUE ? initialPiece : '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState(validInitialInquiry);
  const [pieceSlug, setPieceSlug] = useState(validInitialPiece);
  const handleQuerySync = useCallback((inquiry: string | null, piece: string | null) => {
    if (inquiry && INQUIRY_TYPES.includes(inquiry as (typeof INQUIRY_TYPES)[number])) {
      setInquiryType(inquiry);
    }
    if (piece && piece in PRODUCT_CATALOGUE) {
      setPieceSlug(piece);
    }
  }, []);
  const [dimensions, setDimensions] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<InquiryReceipt | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setFormError('');

    const clientErrs: Record<string, string> = {};
    if (name.trim().length < 2) {
      clientErrs.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      clientErrs.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      clientErrs.message = 'Please share a brief note (at least 10 characters).';
    }

    if (Object.keys(clientErrs).length > 0) {
      setFieldErrors(clientErrs);
      addToast('Please check the highlighted fields.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          inquiryType,
          pieceSlug: pieceSlug as ProductId | '',
          dimensions: dimensions.trim(),
          message: message.trim(),
        }),
      });
      const json = await res.json();

      if (!res.ok) {
        if (json.fieldErrors && typeof json.fieldErrors === 'object') {
          setFieldErrors(json.fieldErrors);
        }
        setFormError(json.error || 'Unable to send inquiry.');
        addToast(json.error || 'Unable to send inquiry.');
        return;
      }

      setReceipt({
        reference: json.reference,
        responseWindow: json.responseWindow,
        summary: json.summary,
      });
      addToast(`Inquiry ${json.reference} received.`);
    } catch {
      setFormError('Network error while sending your note. Please try again.');
      addToast('Network error sending inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div className="form-confirm" role="status">
        <span className="mono" style={{ color: 'var(--acc)' }}>
          Inquiry logged · {receipt.reference}
        </span>
        <h3>Thank you, {receipt.summary.name}</h3>
        <p>
          Your note regarding <strong>{receipt.summary.inquiryType}</strong> ({receipt.summary.piece})
          has been logged for Freja and Henrik at our Copenhagen order desk.
        </p>
        <dl className="spec">
          <div>
            <dt>Reply target</dt>
            <span className="dots"></span>
            <dd>{receipt.summary.email}</dd>
          </div>
          <div>
            <dt>Specification</dt>
            <span className="dots"></span>
            <dd>{receipt.summary.dimensions}</dd>
          </div>
          <div>
            <dt>Expected reply</dt>
            <span className="dots"></span>
            <dd>{receipt.responseWindow}</dd>
          </div>
        </dl>
        <button
          type="button"
          className="btn-sq"
          onClick={() => {
            setReceipt(null);
            setMessage('');
            setDimensions('');
          }}
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <>
      <Suspense fallback={null}>
        <InquiryQuerySync onSync={handleQuerySync} />
      </Suspense>
      <form className="inquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row-2">
        <div className="field">
          <label htmlFor="inqName">Your name *</label>
          <input
            id="inqName"
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Astrid Lindqvist"
            required
            aria-invalid={Boolean(fieldErrors.name)}
          />
          {fieldErrors.name && <span className="field-err">{fieldErrors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="inqEmail">Email address *</label>
          <input
            id="inqEmail"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="astrid@studio.dk"
            required
            aria-invalid={Boolean(fieldErrors.email)}
          />
          {fieldErrors.email && <span className="field-err">{fieldErrors.email}</span>}
        </div>
      </div>

      <div className="form-row-2">
        <div className="field">
          <label htmlFor="inqType">Inquiry topic *</label>
          <select
            id="inqType"
            value={inquiryType}
            onChange={e => setInquiryType(e.target.value)}
          >
            {INQUIRY_TYPES.map(t => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {fieldErrors.inquiryType && <span className="field-err">{fieldErrors.inquiryType}</span>}
        </div>
        <div className="field">
          <label htmlFor="inqPiece">Piece of interest (optional)</label>
          <select
            id="inqPiece"
            value={pieceSlug}
            onChange={e => setPieceSlug(e.target.value)}
          >
            <option value="">General studio / multiple pieces</option>
            {PRODUCT_LIST.map(p => (
              <option key={p.id} value={p.slug}>
                {p.no}: {p.name} (€ {p.price.toLocaleString('en-US')})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="inqDims">Room notes, bespoke dimensions, or delivery floor (optional)</label>
        <input
          id="inqDims"
          type="text"
          value={dimensions}
          onChange={e => setDimensions(e.target.value)}
          placeholder="e.g. 240 × 95 cm Tavola, 3rd floor stairwell in Frederiksberg"
        />
        {fieldErrors.dimensions && <span className="field-err">{fieldErrors.dimensions}</span>}
      </div>

      <div className="field">
        <label htmlFor="inqMsg">Message *</label>
        <textarea
          id="inqMsg"
          rows={5}
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="Tell us about your space, preferred timber/textile finish, or appointment dates..."
          required
          aria-invalid={Boolean(fieldErrors.message)}
        ></textarea>
        {fieldErrors.message && <span className="field-err">{fieldErrors.message}</span>}
      </div>

      {formError && (
        <p className="field-err" role="alert">
          {formError}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <span className="mono">Replies within 1 workshop day (Tue–Sat)</span>
        <button type="submit" className="btn-sq solid" disabled={submitting}>
          {submitting ? 'Sending note...' : 'Send to order desk →'}
        </button>
      </div>
      </form>
    </>
  );
}
