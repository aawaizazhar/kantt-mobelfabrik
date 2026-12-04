import { NextRequest, NextResponse } from 'next/server';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const email = typeof data.email === 'string' ? data.email.trim() : '';

  if (!EMAIL_RE.test(email) || email.length > 160) {
    return NextResponse.json({ error: "That address won't survive the post." }, { status: 400 });
  }

  const reference = `KANT-CAT-${Date.now().toString(36).toUpperCase().slice(-5)}`;

  return NextResponse.json({
    ok: true,
    reference,
    edition: 'Catalogue Nº 07',
    email,
  });
}
