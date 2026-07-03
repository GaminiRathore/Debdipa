import { Resend } from 'resend';
import type { OrderLineItem } from './order';

const resend = new Resend(process.env.RESEND_API_KEY);

const STORE_EMAIL = process.env.STORE_EMAIL || 'store@debdipashealingmantra.com';

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pinCode: string;
}

// Escape user-supplied values before embedding them in email HTML.
function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Flow (called only AFTER a payment signature is verified):
 *   Payment success → email the client (store owner) → email the customer.
 * Each email is sent independently so a failure in one does not block the other.
 */
export async function sendOrderEmails(params: {
  customerDetails: CustomerDetails;
  lineItems: OrderLineItem[];
  total: number;
  paymentId: string;
}) {
  const { customerDetails, lineItems, total, paymentId } = params;

  const name = esc(customerDetails.fullName);
  const email = esc(customerDetails.email);
  const phone = esc(customerDetails.phone);
  const payId = esc(paymentId);
  const amount = `₹${total.toLocaleString('en-IN')}`;

  const shippingAddress = [
    customerDetails.addressLine1,
    customerDetails.addressLine2,
    customerDetails.city,
    customerDetails.state,
    customerDetails.pinCode,
  ]
    .filter(Boolean)
    .map((v) => esc(v as string))
    .join(', ');

  // "Product A × 2" lines for the store owner email.
  const productLines = lineItems
    .map((item) => `${esc(item.name)} &times; ${item.quantity}`)
    .join('<br>');

  // Product rows (with amounts) for the customer confirmation table.
  const itemRows = lineItems
    .map(
      (item) =>
        `<tr>
            <td style="padding:8px;border-bottom:1px solid #f0e8ff">${esc(item.name)}</td>
            <td style="padding:8px;border-bottom:1px solid #f0e8ff;text-align:center">${item.quantity}</td>
            <td style="padding:8px;border-bottom:1px solid #f0e8ff;text-align:right">₹${(item.price * item.quantity).toLocaleString('en-IN')}</td>
          </tr>`
    )
    .join('');

  // --- 1. Email the client (store owner): "New Order Received" ---
  try {
    await resend.emails.send({
      from: "Debdipa's Healing Mantra <orders@debdipashealingmantra.com>",
      to: STORE_EMAIL,
      subject: `New Order Received — ${amount} from ${customerDetails.fullName}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#1a1a2e">
          <div style="background:#3d1a6e;padding:24px">
            <h1 style="color:white;margin:0;font-size:22px">New Order Received</h1>
          </div>
          <div style="padding:24px;background:#f9f9f9">
            <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.6">
              <tr><td style="padding:6px 0;color:#888;width:120px;vertical-align:top">Name</td><td style="padding:6px 0;font-weight:bold">${name}</td></tr>
              <tr><td style="padding:6px 0;color:#888;vertical-align:top">Phone</td><td style="padding:6px 0">${phone}</td></tr>
              <tr><td style="padding:6px 0;color:#888;vertical-align:top">Email</td><td style="padding:6px 0">${email}</td></tr>
              <tr><td style="padding:6px 0;color:#888;vertical-align:top">Address</td><td style="padding:6px 0">${shippingAddress}</td></tr>
              <tr><td style="padding:6px 0;color:#888;vertical-align:top">Products</td><td style="padding:6px 0">${productLines}</td></tr>
              <tr><td style="padding:6px 0;color:#888;vertical-align:top">Amount</td><td style="padding:6px 0;font-weight:bold;color:#3d1a6e">${amount}</td></tr>
              <tr><td style="padding:6px 0;color:#888;vertical-align:top">Payment ID</td><td style="padding:6px 0;font-family:monospace">${payId}</td></tr>
            </table>
          </div>
        </div>
      `,
    });
  } catch (error) {
    console.error('Store-owner order email failed', paymentId, error);
  }

  // --- 2. Email the customer: order confirmation ---
  try {
    await resend.emails.send({
      from: "Debdipa's Healing Mantra <orders@debdipashealingmantra.com>",
      to: customerDetails.email,
      subject: "Your order is confirmed! 🌿 Debdipa's Healing Mantra",
      html: `
        <div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;color:#1a1a2e">
          <div style="background:#3d1a6e;padding:32px;text-align:center">
            <h1 style="color:white;margin:0;font-size:28px">Debdipa's Healing Mantra</h1>
            <p style="color:#c9902a;margin:8px 0 0;font-style:italic">Your order is confirmed!</p>
          </div>
          <div style="padding:32px;background:#fdf8f3">
            <p style="margin:0 0 16px">Dear ${name},</p>
            <p style="color:#555;line-height:1.6;margin:0 0 24px">
              Thank you so much for your order! We're thrilled to have you as a part of the Debdipa's family.
              Your products will be packed with love and dispatched within 2-3 business days.
            </p>
            <h2 style="color:#3d1a6e;font-size:18px;margin:0 0 16px">Order Details</h2>
            <table style="width:100%;border-collapse:collapse;margin-bottom:24px">
              <thead>
                <tr style="background:#3d1a6e;color:white">
                  <th style="padding:10px;text-align:left">Product</th>
                  <th style="padding:10px;text-align:center">Qty</th>
                  <th style="padding:10px;text-align:right">Amount</th>
                </tr>
              </thead>
              <tbody>${itemRows}</tbody>
              <tfoot>
                <tr>
                  <td colspan="2" style="padding:10px;font-weight:bold;text-align:right">Total Paid:</td>
                  <td style="padding:10px;font-weight:bold;text-align:right;color:#3d1a6e">${amount}</td>
                </tr>
              </tfoot>
            </table>
            <div style="background:white;border-radius:12px;padding:20px;margin-bottom:24px">
              <h3 style="color:#3d1a6e;margin:0 0 12px;font-size:16px">Shipping to:</h3>
              <p style="margin:0;color:#555;line-height:1.6">${shippingAddress}</p>
              <p style="margin:8px 0 0;color:#555">📞 ${phone}</p>
            </div>
            <p style="color:#555;line-height:1.6;font-size:14px">
              If you have any questions, reply to this email or WhatsApp us at +91 8017922539.
            </p>
          </div>
          <div style="background:#1a0a2e;padding:20px;text-align:center">
            <p style="color:#888;font-size:12px;margin:0">© ${new Date().getFullYear()} Debdipa's Healing Mantra · Kolkata, India</p>
          </div>
        </div>
      `,
    });
  } catch (error) {
    console.error('Customer order email failed', paymentId, error);
  }
}
