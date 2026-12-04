import { NextRequest, NextResponse } from 'next/server';
import { PRODUCT_CATALOGUE, ProductId } from '@/lib/data';

const ALLOWED_INQUIRY_TYPES = new Set([
  'General & Showroom Visit',
  'Bespoke Dimensions',
  'Trade & Architectural Spec',
  'Repair & Re-oiling',
  'Swatch Sample Request',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Request payload must be a JSON object.' }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const inquiryType = typeof data.inquiryType === 'string' ? data.inquiryType.trim() : '';
  const pieceSlug = typeof data.pieceSlug === 'string' ? data.pieceSlug.trim() : '';
  const dimensions = typeof data.dimensions === 'string' ? data.dimensions.trim() : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = 'Please enter your name (2–100 characters).';
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    fieldErrors.email = 'Please enter a valid email address.';
  }
  if (!ALLOWED_INQUIRY_TYPES.has(inquiryType)) {
    fieldErrors.inquiryType = 'Please select a valid inquiry category.';
  }
  if (pieceSlug && !(pieceSlug in PRODUCT_CATALOGUE)) {
    fieldErrors.pieceSlug = 'Selected piece is not recognized.';
  }
  if (dimensions.length > 120) {
    fieldErrors.dimensions = 'Dimensions note must be 120 characters or fewer.';
  }
  if (message.length < 10 || message.length > 2000) {
    fieldErrors.message = 'Please include a short note (10–2000 characters).';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: 'Please review the highlighted fields.', fieldErrors },
      { status: 400 }
    );
  }

  const selectedPiece = pieceSlug ? PRODUCT_CATALOGUE[pieceSlug as ProductId] : null;
  const reference = `KANT-INQ-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  return NextResponse.json({
    ok: true,
    reference,
    receivedAt: new Date().toISOString(),
    responseWindow: 'Within 1 workshop day (Tue–Sat, 10:00–18:00 CET)',
    summary: {
      name,
      email,
      inquiryType,
      piece: selectedPiece ? `${selectedPiece.no}: ${selectedPiece.name}` : 'General studio',
      dimensions: dimensions || 'Standard specification',
    },
  });
}
