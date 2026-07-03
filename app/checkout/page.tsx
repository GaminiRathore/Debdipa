import type { Metadata } from 'next';
import CheckoutForm from './CheckoutForm';

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Complete your order securely.',
};

export default function CheckoutPage() {
  return (
    <>
      <section className="bg-[#fdf8f3] py-10 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-[#3d1a6e]" style={{ fontFamily: 'Georgia, serif' }}>
            Checkout
          </h1>
        </div>
      </section>
      <CheckoutForm />
    </>
  );
}
