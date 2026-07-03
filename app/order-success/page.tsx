import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Order Placed Successfully',
};

export default function OrderSuccessPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-[#3d1a6e] mb-4" style={{ fontFamily: 'Georgia, serif' }}>
          Order Placed!
        </h1>
        <p className="text-gray-600 mb-2">
          Thank you for your order. We&apos;ve sent a confirmation to your email with all the details.
        </p>
        <p className="text-gray-500 text-sm mb-8">
          Your order will be packed with love and dispatched within 2-3 business days.
        </p>
        <div className="bg-[#fdf8f3] rounded-2xl p-6 mb-8 text-left space-y-2">
          <p className="text-sm text-gray-600 flex items-center gap-2">
            <span className="text-[#c9902a]">✓</span> Order confirmation sent to your email
          </p>
          <p className="text-sm text-gray-600 flex items-center gap-2">
            <span className="text-[#c9902a]">✓</span> Expected delivery: 5-7 business days
          </p>
          <p className="text-sm text-gray-600 flex items-center gap-2">
            <span className="text-[#c9902a]">✓</span> You can track your order via email updates
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/shop"
            className="bg-[#3d1a6e] text-white px-8 py-3 rounded-full font-medium hover:bg-[#6b21a8] transition-colors"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="border border-gray-200 text-gray-600 px-8 py-3 rounded-full font-medium hover:border-[#3d1a6e] hover:text-[#3d1a6e] transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
