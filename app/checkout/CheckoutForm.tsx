'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import { useCart } from '@/lib/CartContext';

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, handler: (resp: unknown) => void) => void;
}

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pinCode: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu & Kashmir', 'Ladakh', 'Puducherry',
];

// Defined at module scope so it stays a stable component type across renders.
// (Defining it inside CheckoutForm would remount the input on every keystroke,
// dropping cursor focus and closing the mobile keyboard.)
function Field({
  label, name, value, error, onChange,
  type = 'text', placeholder, required = true,
}: {
  label: string;
  name: keyof FormData;
  value: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 transition-colors ${
          error
            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
            : 'border-gray-200 focus:border-[#3d1a6e] focus:ring-[#3d1a6e]/20'
        }`}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.fullName.trim()) errors.fullName = 'Full name is required';
  if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Valid email is required';
  }
  if (!data.phone.trim() || !/^[6-9]\d{9}$/.test(data.phone.replace(/\s/g, ''))) {
    errors.phone = 'Valid 10-digit Indian mobile number required';
  }
  if (!data.addressLine1.trim()) errors.addressLine1 = 'Address is required';
  if (!data.city.trim()) errors.city = 'City is required';
  if (!data.state) errors.state = 'State is required';
  if (!data.pinCode.trim() || !/^\d{6}$/.test(data.pinCode)) {
    errors.pinCode = 'Valid 6-digit PIN code required';
  }
  return errors;
}

export default function CheckoutForm() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [form, setForm] = useState<FormData>({
    fullName: '', email: '', phone: '',
    addressLine1: '', addressLine2: '',
    city: '', state: '', pinCode: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const shipping = totalPrice >= 999 ? 0 : 99;
  const total = totalPrice + shipping;

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    if (typeof window === 'undefined' || !window.Razorpay) {
      alert('Payment is still loading. Please try again in a moment.');
      return;
    }

    setLoading(true);
    const cartItems = items.map((i) => ({ id: i.product.id, quantity: i.quantity }));

    try {
      // 1. Create a Razorpay order — the server computes the authoritative amount.
      const orderRes = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cartItems }),
      });

      if (!orderRes.ok) {
        alert(
          orderRes.status === 429
            ? 'Too many attempts. Please wait a moment and try again.'
            : 'We could not start the payment. Please try again.'
        );
        setLoading(false);
        return;
      }

      const order = await orderRes.json();

      // 2. Open the Razorpay checkout modal.
      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "Debdipa's Healing Mantra",
        description: 'Order Payment',
        order_id: order.orderId,
        prefill: {
          name: form.fullName,
          email: form.email,
          contact: form.phone,
        },
        notes: {
          address: `${form.addressLine1}, ${form.city}, ${form.state} ${form.pinCode}`,
        },
        theme: { color: '#3d1a6e' },
        handler: async (response: RazorpayResponse) => {
          // 3. Verify the payment signature server-side before confirming.
          try {
            const verifyRes = await fetch('/api/razorpay/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                customerDetails: form,
                items: cartItems,
              }),
            });

            if (verifyRes.ok) {
              clearCart();
              router.push('/order-success');
            } else {
              alert('Your payment could not be verified. If money was deducted, please contact us.');
              setLoading(false);
            }
          } catch {
            alert('Your payment could not be verified. If money was deducted, please contact us.');
            setLoading(false);
          }
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      });

      rzp.on('payment.failed', () => {
        alert('Payment failed. Please try again.');
        setLoading(false);
      });

      rzp.open();
    } catch (err) {
      console.error(err);
      alert('Something went wrong. Please try again.');
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-400 text-lg mb-6">Your cart is empty.</p>
        <Link href="/shop" className="bg-[#3d1a6e] text-white px-8 py-3 rounded-full font-medium hover:bg-[#6b21a8] transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <form onSubmit={handlePlaceOrder} className="grid lg:grid-cols-5 gap-12">
        {/* Form */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold text-[#3d1a6e] mb-6">Shipping Information</h2>
            <div className="space-y-5">
              <Field label="Full Name" name="fullName" value={form.fullName} error={errors.fullName} onChange={handleChange} placeholder="Priya Sharma" />
              <div className="grid grid-cols-2 gap-4">
                <Field label="Email" name="email" type="email" value={form.email} error={errors.email} onChange={handleChange} placeholder="priya@example.com" />
                <Field label="Phone" name="phone" type="tel" value={form.phone} error={errors.phone} onChange={handleChange} placeholder="80179 22539" />
              </div>
              <Field label="Address Line 1" name="addressLine1" value={form.addressLine1} error={errors.addressLine1} onChange={handleChange} placeholder="House no., Street, Area" />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address Line 2 <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  type="text"
                  name="addressLine2"
                  value={form.addressLine2}
                  onChange={handleChange}
                  placeholder="Landmark, Colony (optional)"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#3d1a6e] focus:ring-1 focus:ring-[#3d1a6e]/20"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <Field label="City" name="city" value={form.city} error={errors.city} onChange={handleChange} placeholder="Kolkata" />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    State <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 bg-white transition-colors ${
                      errors.state
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                        : 'border-gray-200 focus:border-[#3d1a6e] focus:ring-[#3d1a6e]/20'
                    }`}
                  >
                    <option value="">Select State</option>
                    {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state}</p>}
                </div>
                <Field label="PIN Code" name="pinCode" value={form.pinCode} error={errors.pinCode} onChange={handleChange} placeholder="700001" />
              </div>
            </div>
          </div>

          <div className="bg-[#fdf8f3] rounded-2xl p-6 border border-[#c9902a]/20">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#c9902a] rounded-full flex items-center justify-center text-white text-sm font-bold">₹</div>
              <div>
                <p className="font-semibold text-gray-900">Secure Online Payment</p>
                <p className="text-xs text-gray-500">Pay securely via UPI, cards, netbanking &amp; wallets — powered by Razorpay.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-24">
            <h2 className="text-xl font-bold text-[#3d1a6e] mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-3">
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                    <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 line-clamp-2">{item.product.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900 flex-shrink-0">
                    ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-4 space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>₹{totalPrice.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-green-600' : ''}>
                  {shipping === 0 ? 'FREE' : `₹${shipping}`}
                </span>
              </div>
              <div className="flex justify-between font-bold text-base text-gray-900 pt-2 border-t border-gray-100">
                <span>Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full bg-[#3d1a6e] text-white py-4 rounded-full font-semibold hover:bg-[#6b21a8] transition-colors disabled:opacity-60 disabled:cursor-not-allowed text-base"
            >
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
            <p className="mt-3 text-xs text-gray-400 text-center">
              🔒 Your information is secure and private
            </p>
          </div>
        </div>
      </form>
    </div>
    </>
  );
}
