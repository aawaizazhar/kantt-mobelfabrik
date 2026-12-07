import { NextRequest, NextResponse } from 'next/server';
import { PRODUCT_CATALOGUE, ProductId, resolveProductFinish } from '@/lib/data';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Invalid order slip payload.' }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const rawItems = data.items;
  const customerName = typeof data.customerName === 'string' ? data.customerName.trim() : '';
  const customerEmail = typeof data.customerEmail === 'string' ? data.customerEmail.trim() : '';

  if (!Array.isArray(rawItems) || rawItems.length === 0 || rawItems.length > 20) {
    return NextResponse.json({ error: 'Add at least one catalogue piece before submitting.' }, { status: 400 });
  }

  if (customerName && (customerName.length < 2 || customerName.length > 100)) {
    return NextResponse.json({ error: 'Please enter a valid contact name (2–100 characters).' }, { status: 400 });
  }

  if (customerEmail && (!EMAIL_RE.test(customerEmail) || customerEmail.length > 160)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  const verifiedItems: {
    id: ProductId;
    no: string;
    name: string;
    finish: string;
    sku: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }[] = [];
  let authoritativeTotal = 0;
  let itemCount = 0;

  for (const entry of rawItems) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
      return NextResponse.json({ error: 'Malformed order slip line item.' }, { status: 400 });
    }
    const itemObj = entry as Record<string, unknown>;
    const id = typeof itemObj.id === 'string' ? itemObj.id : '';
    const finishRaw = typeof itemObj.finish === 'string' ? itemObj.finish : undefined;
    const quantity = itemObj.quantity;

    if (!(id in PRODUCT_CATALOGUE)) {
      return NextResponse.json({ error: 'Unknown catalogue piece in order slip.' }, { status: 400 });
    }
    if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      return NextResponse.json({ error: 'Item quantities must be whole numbers between 1 and 99.' }, { status: 400 });
    }

    const product = PRODUCT_CATALOGUE[id as ProductId];
    const variant = resolveProductFinish(product.id, finishRaw);
    const lineTotal = variant.price * quantity;
    authoritativeTotal += lineTotal;
    itemCount += quantity;
    verifiedItems.push({
      id: product.id,
      no: product.no,
      name: product.name,
      finish: variant.label,
      sku: variant.sku,
      quantity,
      unitPrice: variant.price,
      lineTotal,
    });
  }

  const reference = `KANT-ORD-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  return NextResponse.json({
    ok: true,
    reference,
    submittedAt: new Date().toISOString(),
    itemCount,
    total: authoritativeTotal,
    items: verifiedItems,
    nextStep: customerEmail
      ? `Confirmation summary noted for ${customerEmail}. Our order desk calls within one workshop day to arrange delivery.`
      : 'Order slip noted. Call +45 31 12 87 07 or use the Contact page if you would like to specify delivery dates immediately.',
  });
}
