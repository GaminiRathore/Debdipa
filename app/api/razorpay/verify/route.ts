import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { z } from 'zod';
import { computeOrder } from '@/lib/order';
import { sendOrderEmails } from '@/lib/order-email';
import { rateLimit } from '@/lib/rate-limit';

const VerifySchema = z.object({
  razorpay_order_id: z.string().trim().min(1).max(100),
  razorpay_payment_id: z.string().trim().min(1).max(100),
  razorpay_signature: z.string().trim().min(1).max(256),
  customerDetails: z.object({
    fullName: z.string().trim().min(1).max(100),
    email: z.string().trim().email().max(254),
    phone: z.string().trim().min(5).max(20),
    addressLine1: z.string().trim().min(1).max(200),
    addressLine2: z.string().trim().max(200).optional().default(''),
    city: z.string().trim().min(1).max(100),
    state: z.string().trim().min(1).max(100),
    pinCode: z.string().trim().min(3).max(12),
  }),
  items: z
    .array(
      z.object({
        id: z.string().trim().min(1).max(20),
        quantity: z.number().int().positive().max(1000),
      })
    )
    .min(1)
    .max(100),
});

function getClientIp(req: NextRequest): string {
  const xff = req.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  return req.headers.get('x-real-ip') || 'unknown';
}

function signatureIsValid(orderId: string, paymentId: string, signature: string, secret: string): boolean {
  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(signature, 'utf8');
  // Length check guards timingSafeEqual, which throws on length mismatch.
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function POST(req: NextRequest) {
  // Rate limit: 10 verifications per 5 min per IP.
  const ip = getClientIp(req);
  const limit = rateLimit(`rzp-verify:${ip}`, 10, 5 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again shortly.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    );
  }

  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) {
    console.error('Razorpay secret is not configured.');
    return NextResponse.json({ error: 'Payment is not available right now.' }, { status: 500 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const parsed = VerifySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid payment details.' }, { status: 400 });
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, customerDetails, items } =
    parsed.data;

  // --- Verify the Razorpay signature (proves the payment is genuine) ---
  if (!signatureIsValid(razorpay_order_id, razorpay_payment_id, razorpay_signature, keySecret)) {
    console.warn('Razorpay signature verification failed for order', razorpay_order_id);
    return NextResponse.json({ error: 'Payment verification failed.' }, { status: 400 });
  }

  // Recompute the order server-side for the confirmation emails.
  let lineItems, total;
  try {
    ({ lineItems, total } = computeOrder(items));
  } catch {
    // Payment is verified but the cart is somehow invalid — succeed for the
    // customer (they paid) and log for manual follow-up.
    console.error('Verified payment but cart recompute failed for order', razorpay_order_id);
    return NextResponse.json({ success: true });
  }

  // Payment is verified — send confirmation emails. An email failure must not
  // fail the request (the customer has already paid); log it instead.
  try {
    await sendOrderEmails({
      customerDetails,
      lineItems,
      total,
      paymentId: razorpay_payment_id,
    });
  } catch (error) {
    console.error('Order email failed after verified payment', razorpay_order_id, error);
  }

  return NextResponse.json({ success: true });
}
